// Rauchtest der ausgelieferten Datei im echten Chromium, ohne Netz und mit Software-WebGL.
//   npm ci --ignore-scripts && npx playwright install --only-shell chromium
//   node --test --test-concurrency=1 tests/browser.test.mjs
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { PROJEKT, fassung } from '../tools/pruefen.mjs';
import { oeffne, starte } from './spiel.mjs';

let browser;
before(async () => { browser = await starte(); });
after(() => browser?.close());
async function mit(optionen, pruefung) {
  const spiel = await oeffne(browser, optionen);
  try { await pruefung(spiel.seite); assert.deepEqual(spiel.probleme, [], 'Fehler, Konsole oder Netz'); } finally { await spiel.schliesse(); }
}
const zustand = seite => seite.evaluate(() => mode);
const taste = (seite, name) => seite.locator('#sheet .choices button', { hasText: name }).first();

test('Start: WebGL 2, Startmenü mit Fassung, sichtbares Bild, kein Fehler, kein Netzabruf', async () => {
  await mit({}, async seite => {
    assert.equal(await seite.isVisible('#goAR'), true); assert.equal(await seite.isVisible('#roof37'), true); assert.equal(await seite.isVisible('#loadAR'), false);
    assert.equal((await seite.textContent('#coverAR .eyebrow b')).trim(), fassung());
    const bild = await seite.evaluate(() => {
      window.bild(2);
      const flaeche = [...document.querySelectorAll('canvas')].find(c => c.offsetWidth >= innerWidth * .9), k = document.createElement('canvas');
      k.width = 64; k.height = 36; const g = k.getContext('2d'); g.drawImage(flaeche, 0, 0, 64, 36);
      const d = g.getImageData(0, 0, 64, 36).data, farben = new Set();
      for (let i = 0; i < d.length; i += 4) farben.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4));
      return { webgl2: flaeche.getContext('webgl2') instanceof WebGL2RenderingContext, farben: farben.size };
    });
    assert.equal(bild.webgl2, true, 'WebGL 2');
    assert.ok(bild.farben >= 20, `nur ${bild.farben} Farben im Bild`);
  });
});

test('Dachlauf: Menü, sechs Linien frei und mit Hilfe, Start und Aufstieg an der Fassade', async () => {
  await mit({}, async seite => {
    await seite.click('#roof37'); assert.equal(await zustand(seite), 'roofMenu37');
    await seite.click('#lines39'); assert.equal(await seite.locator('#sheet [data-route]').count(), 12);
    await seite.click('#sheet [data-route][data-mode="0"]'); assert.equal(await zustand(seite), 'game');
    await seite.evaluate(() => bild(3)); assert.equal(await seite.isVisible('#navAR'), true);
    const meter = async () => Number.parseInt(await seite.textContent('#subAR'), 10), vorher = await meter();
    // Nach 12 Bildern wäre die Figur schon an der Dachkante. Dort steht keine Meterzahl mehr.
    await seite.keyboard.down('v'); await seite.evaluate(() => bild(8)); await seite.keyboard.up('v');
    const nachher = await meter();
    assert.ok(vorher > 2 && nachher < vorher, `Aufstieg: vorher ${vorher} m, nachher ${nachher} m bis zum Dach`);
  });
});

test('Parcours: starten, laufen, Escape hält an, Weiter setzt fort', async () => {
  await mit({}, async seite => {
    await seite.click('#goAR'); assert.equal(await zustand(seite), 'game');
    await seite.evaluate(() => bild(3)); const vorher = await seite.textContent('#subAR');
    await seite.keyboard.down('w'); await seite.evaluate(() => bild(15)); await seite.keyboard.up('w');
    assert.notEqual(await seite.textContent('#subAR'), vorher, 'die Figur bewegt sich');
    await seite.keyboard.press('Escape'); assert.equal(await zustand(seite), 'pause');
    await taste(seite, 'Weiter').click(); assert.equal(await zustand(seite), 'game');
  });
});

// 24 Pixel sind das Mindestmass aus WCAG 2.2 (2.5.8, Stufe AA). Die zwei Starttasten sollen 44 erreichen.
test('Telefon 320 × 568: Startmenü ohne Überlauf, alle Tasten im Bild und gross genug', async t => {
  await mit({ breite: 320, hoehe: 568, touch: true }, async seite => {
    const m = await seite.evaluate(() => ({ breite: document.documentElement.scrollWidth, tasten: [...document.querySelectorAll('#launchAR button')].filter(b => b.offsetParent).map(b => { const r = b.getBoundingClientRect(); return [b.id, Math.round(r.height), Math.round(r.width), r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight]; }) }));
    t.diagnostic(JSON.stringify(m));
    assert.ok(m.breite <= 320, `Seite ${m.breite} Pixel breit`); assert.ok(m.tasten.length >= 10, `nur ${m.tasten.length} Tasten`);
    for (const [id, hoehe, breite, drin] of m.tasten) {
      const soll = ['goAR', 'roof37'].includes(id) ? 44 : 24;
      assert.ok(hoehe >= soll && breite >= soll, `${id} misst ${breite} × ${hoehe} Pixel`); assert.equal(drin, true, `${id} liegt ausserhalb`);
    }
  });
});

test('Aareplay R25 im selben Spiel: startet, Info nennt Lizenz und dieses Projekt', async () => {
  await mit({ ziel: '#classic' }, async seite => {
    await seite.waitForFunction(() => typeof world === 'object' && !!world);
    await seite.click('#info'); const text = await seite.textContent('#sheet');
    for (const t of [PROJEKT, 'Alle Rechte vorbehalten', 'swisstopo', 'three.js authors', 'SIL OPEN FONT LICENSE Version 1.1']) assert.ok(text.includes(t), t);
  });
});
