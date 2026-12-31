// Gemeinsamer Start für die Browserprüfungen. Software-Darstellung, kein Beleg für echte Geräte.
//   NEON_DATEI=andere Spieldatei
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { WURZEL } from '../tools/pruefen.mjs';

export const DATEI = process.env.NEON_DATEI ? resolve(process.env.NEON_DATEI)
  : join(WURZEL, readdirSync(WURZEL).find(n => /^DEJA_VU_.*\.html$/.test(n)) ?? 'Spieldatei fehlt');
const playwright = createRequire(import.meta.url)('playwright');

export const starte = () => playwright.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

/** Bilder laufen nur auf Anforderung mit bild(). So hängt kein Test vom Tempo des Rechners ab. */
export async function oeffne(browser, { breite = 640, hoehe = 360, touch = false, ziel = '' } = {}) {
  const kontext = await browser.newContext({ viewport: { width: breite, height: hoehe }, hasTouch: touch, isMobile: touch, offline: true });
  const seite = await kontext.newPage(), probleme = [];
  seite.setDefaultTimeout(60_000);
  seite.on('pageerror', e => probleme.push('Fehler: ' + e.message));
  seite.on('console', m => { if (m.type() === 'error') probleme.push('Konsole: ' + m.text().slice(0, 300)); });
  seite.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) probleme.push('Netz: ' + r.url()); });
  await seite.addInitScript(() => {
    let jetzt = 0, naechstes = null;
    const echt = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = f => (f.name === 'frameAR' ? (naechstes = f, 1) : echt(f));
    window.bild = (n = 1, ms = 100) => { while (n-- > 0) naechstes(jetzt += ms); };
    window.bereit = () => naechstes !== null;
  });
  await seite.goto(pathToFileURL(DATEI).href + ziel);
  if (ziel !== '#classic') await seite.waitForFunction(() => window.bereit() && !document.getElementById('launchAR').hidden);
  return { seite, probleme, schliesse: () => kontext.close() };
}
