// Dieselbe Spieldatei in Firefox und in WebKit, dem Motor von Safari. Gesteuert wird über W3C-WebDriver, ohne weitere Pakete.
//   xvfb-run -a node --test --test-concurrency=1 tests/andere.test.mjs
//   Firefox: geckodriver und firefox im Pfad, sonst GECKODRIVER und FIREFOX setzen.
//   WebKit:  apt-get install webkit2gtk-driver libwebkit2gtk-4.1-0, sonst WEBKITDRIVER und MINIBROWSER setzen.
//   NEON_BROWSER=firefox oder webkit prüft nur einen. Fehlt ein verlangter Browser, ist das ein Fehler und kein Überspringen.
// WebKitGTK ist nicht Safari auf dem iPhone: Motor und JavaScript sind verwandt, Grafik, Ton und Fingerbedienung sind andere.
import test, { after, before, describe } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { WURZEL, fassung } from '../tools/pruefen.mjs';
import { LAEUFER } from './spiel/laeufer.mjs';

const BROWSER = {
  firefox: port => ({
    befehl: process.env.GECKODRIVER || 'geckodriver', args: ['--port', String(port), ...(process.env.FIREFOX ? ['--binary', process.env.FIREFOX] : [])],
    // Software-WebGL, und keine Abrufe von Einstellungen im Hintergrund.
    wunsch: { 'moz:firefoxOptions': { prefs: { 'webgl.force-enabled': true, 'services.settings.server': 'data:,#remote-settings-dummy/v1', 'media.volume_scale': '0' } } },
  }),
  webkit: port => ({
    befehl: process.env.WEBKITDRIVER || 'WebKitWebDriver', args: ['--port=' + port],
    wunsch: { 'webkitgtk:browserOptions': { binary: process.env.MINIBROWSER || '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } },
  }),
};
const warte = ms => new Promise(ok => setTimeout(ok, ms));

async function treiber(name, port) {
  const { befehl, args, wunsch } = BROWSER[name](port);
  let log = '';
  const p = spawn(befehl, args, { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, LIBGL_ALWAYS_SOFTWARE: '1' } });
  p.on('error', e => { log += e.message; });
  for (const s of [p.stdout, p.stderr]) s.on('data', d => { log = (log + d).slice(-4000); });
  const ruf = async (m, pfad, body) => {
    const a = await fetch(`http://127.0.0.1:${port}${pfad}`, { method: m, headers: { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    const j = await a.json();
    if (j.value?.error) throw Error(`${name}: ${j.value.error}: ${j.value.message}`);
    return j.value;
  };
  for (let i = 0; ; i++) { try { await ruf('GET', '/status'); break; } catch { if (i > 60) { p.kill(); throw Error(`${name}: Treiber antwortet nicht. ${log}`); } await warte(150); } }
  let s;
  try { s = await ruf('POST', '/session', { capabilities: { alwaysMatch: wunsch } }); } catch (e) { p.kill(); throw Error(`${e.message} ${log}`); }
  const w = '/session/' + s.sessionId;
  const element = async css => Object.values(await ruf('POST', w + '/element', { using: 'css selector', value: css }))[0];
  const tasten = actions => ruf('POST', w + '/actions', { actions: [{ type: 'key', id: 'tastatur', actions }] });
  return {
    fassung: `${s.capabilities.browserName} ${s.capabilities.browserVersion}`,
    js: (script, ...args) => ruf('POST', w + '/execute/sync', { script, args }),
    geh: url => ruf('POST', w + '/url', { url }), fenster: (width, height) => ruf('POST', w + '/window/rect', { width, height }),
    klick: async css => ruf('POST', `${w}/element/${await element(css)}/click`, {}),
    halte: (value, ms) => tasten([{ type: 'keyDown', value }, { type: 'pause', duration: ms }, { type: 'keyUp', value }]),
    bild: async () => farben(Buffer.from(await ruf('GET', w + '/screenshot'), 'base64')),
    async bis(script, was, ms = 90000) { for (const ende = Date.now() + ms; ;) { const r = await this.js(script); if (r) return r; if (Date.now() > ende) throw Error(`${name}: ${was} kommt nicht`); await warte(200); } },
    async ende() { try { await ruf('DELETE', w); } catch { /* schon zu */ } p.kill(); },
  };
}

/** Zahl deutlich verschiedener Farben in einem PNG mit 8 Bit je Kanal. */
function farben(png) {
  const breite = png.readUInt32BE(16), hoehe = png.readUInt32BE(20), k = { 2: 3, 6: 4 }[png[25]], teile = [];
  assert.ok(k && png[24] === 8, 'unerwartetes PNG');
  for (let i = 8; i < png.length; i += 12 + png.readUInt32BE(i)) if (png.toString('latin1', i + 4, i + 8) === 'IDAT') teile.push(png.subarray(i + 8, i + 8 + png.readUInt32BE(i)));
  const d = inflateSync(Buffer.concat(teile)), z = breite * k, b = Buffer.alloc(z * hoehe), menge = new Set();
  for (let y = 0; y < hoehe; y++) for (let x = 0; x < z; x++) {
    const i = y * z + x, l = x >= k ? b[i - k] : 0, o = y ? b[i - z] : 0, lo = y && x >= k ? b[i - z - k] : 0, p = l + o - lo, a = Math.abs(p - l), c = Math.abs(p - o), e = Math.abs(p - lo);
    b[i] = d[y * (z + 1) + 1 + x] + [0, l, o, (l + o) >> 1, a <= c && a <= e ? l : c <= e ? o : lo][d[y * (z + 1)]];
  }
  for (let i = 0; i < b.length; i += k * 7) menge.add((b[i] >> 4) * 256 + (b[i + 1] >> 4) * 16 + (b[i + 2] >> 4));
  return menge.size;
}

const wahl = process.env.NEON_BROWSER ? [process.env.NEON_BROWSER] : Object.keys(BROWSER);
for (const name of wahl) assert.ok(BROWSER[name], `Unbekannter Browser ${name}`);
const html = readFileSync(process.env.NEON_HTML || join(WURZEL, readdirSync(WURZEL).find(n => /^DEJA_VU_.*\.html$/.test(n)) || 'Spieldatei fehlt'));
// Zweite Adresse für Messungen im Spielbereich: dieselbe Datei mit einer Zeile an der Marke TEST_HOOK und ohne Sicherheitsrichtlinie.
const teile = html.toString('utf8').replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '').split('// TEST_HOOK');
assert.equal(teile.length, 2, 'Marke TEST_HOOK');
const messung = Buffer.from(teile.join('window.pruef=code=>eval(code);'));

for (const [nr, name] of wahl.entries()) describe(name, { concurrency: false }, () => {
  let t, server, url;
  const meter = async () => Number(/(\d+) m/.exec(await t.js('return document.querySelector("#subAR").textContent'))?.[1]);
  const drehung = async () => Number(/rotate\((.*)rad\)/.exec(await t.js('return document.querySelector("#arrowAR").style.transform'))?.[1]);
  const offen = 'const s=document.querySelector("#overlay");return !!s&&!s.hidden';
  before(async () => {
    server = createServer((q, a) => { const d = { '/': html, '/messung': messung }[q.url]; a.writeHead(d ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' }); a.end(d); });
    await new Promise(ok => server.listen(0, '127.0.0.1', ok));
    url = `http://127.0.0.1:${server.address().port}/`;
    t = await treiber(name, Number(process.env.NEON_TREIBERPORT || 4820) + nr);
    await t.fenster(960, 600);
    await t.geh(url);
  });
  after(async () => { await t?.ende(); server?.closeAllConnections(); server?.close(); });

  test('Startmenü mit Fassung, WebGL 2, volles Bild', async c => {
    await t.bis('const e=document.querySelector("#launchAR");return !!e&&!e.hidden', 'das Startmenü');
    c.diagnostic(t.fassung);
    assert.equal(await t.js('return document.querySelector("#coverAR .eyebrow b").textContent.trim()'), fassung());
    assert.equal(await t.js('return [...document.querySelectorAll("canvas")].some(c=>c.offsetWidth>=innerWidth*.9&&c.getContext("webgl2")instanceof WebGL2RenderingContext)'), true, 'WebGL 2');
    const n = await t.bild(); assert.ok(n >= 60, `nur ${n} Farben im Bild`);
  });

  test('Start, laufen und umsehen mit Tasten', async () => {
    await t.klick('#goAR');
    await t.bis('return /\\d+ m/.test(document.querySelector("#subAR").textContent)', 'die Entfernung');
    const n = await t.bild(); assert.ok(n >= 60, `nur ${n} Farben im Spiel`);
    await warte(1200);
    const weit = await meter();
    for (let i = 0; i < 8 && await meter() <= weit; i++) await t.halte('s', 700);
    assert.ok(await meter() > weit, `S führt vom Ziel weg: ${weit} m, danach ${await meter()} m`);
    // Mit den Kameratasten ist die automatische Folge aus, der Zielpfeil dreht sich gegen den Blick.
    const vor = await drehung(); let nach = vor;
    for (let i = 0; i < 5 && Math.abs(nach - vor) < .1; i++) { await t.halte('.', 400); await warte(200); nach = await drehung(); }
    assert.ok(Math.abs(nach - vor) >= .1, `Punkt dreht den Blick: ${vor} zu ${nach}`);
  });

  test('Pause mit Escape, Einstellung bleibt nach dem Neuladen', async () => {
    await t.halte('\uE00C', 30); await t.bis(offen, 'die Pause', 15000);
    await t.js('[...document.querySelectorAll("#sheet button")].find(b=>b.textContent.includes("Steuerung und Grafik")).click()');
    await t.bis('return !!document.querySelector("#fpsAR")', 'die Einstellungen', 15000);
    const vorher = await t.js('return document.querySelector("#calmAR").checked');
    await t.js('document.querySelector("#calmAR").click()');
    await t.geh(url);
    await t.bis('const e=document.querySelector("#launchAR");return !!e&&!e.hidden', 'das Startmenü');
    await t.klick('#helpAR');
    await t.bis('return !!document.querySelector("#calmAR")', 'die Einstellungen', 15000);
    assert.equal(await t.js('return document.querySelector("#calmAR").checked'), !vorher);
  });

  // Sinus und Kosinus dürfen sich zwischen Motoren in der letzten Stelle unterscheiden. Deshalb muss jede Tageslinie auch hier zu schaffen sein.
  test('Alle 364 Tageslinien sind zu schaffen', async c => {
    await t.geh(url + 'messung');
    await t.bis('return !!window.pruef', 'die Messseite');
    await t.js('pruef(arguments[0]+";record36=false;0")', LAEUFER);
    const soll = JSON.parse(readFileSync(new URL('./spiel/tageslinien.json', import.meta.url))), schlecht = []; let gleich = 0, weit = 0;
    for (let k = 0; k < 364; k += 13) {
      const r = JSON.parse(await t.js(`return pruef(arguments[0])`, `JSON.stringify(Array.from({length:13},(_,i)=>{const d=20819+${k}+i,o=[];for(const q of [{},{w:-.08,d:.4}]){const a=renne(d,q);book61=null;best60.clear();o.push([a.ok,a.sturz,a.ms,goal60(d,0)])}return o}))`));
      r.forEach((o, i) => {
        if (!o.some(a => a[0] && !a[1] && a[2] <= a[3])) schlecht.push([k + i, o]);
        o.forEach((a, j) => { const ab = Math.abs(a[2] - soll[k + i][j]); gleich += !ab; weit = Math.max(weit, ab); });
      });
    }
    c.diagnostic(`${gleich} von 728 Läufen auf die Millisekunde wie in Chromium, grösste Abweichung ${weit} ms`);
    assert.deepEqual(schlecht, [], 'Linien ohne sauberen Goldlauf');
  });
});
