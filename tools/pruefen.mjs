// Prüft Spieldatei, Startseite, Begleittexte und das ganze Repo ohne Abhängigkeiten. Exit 1 bei Abweichung.
//   node tools/pruefen.mjs [ordner]
// Die Fassung folgt aus app/app.json, hier steht keine Nummer.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const WURZEL = fileURLToPath(new URL('..', import.meta.url));
export const PROJEKT = 'https://github.com/marcohost33-maker/dejavu-aarau-neon';
// Adressen, die in der Spieldatei nur als Text vorkommen: Projekt, zwei aus den Lizenzen, XML-Namensräume in three.js und in den Symbolen des Klettermenüs.
const TEXTADRESSEN = [PROJEKT, 'http://scripts.sil.org/OFL', 'https://github.com/jpt/barlow', 'http://www.w3.org/1999/xhtml', 'http://www.w3.org/2000/svg'];
// Ohne diese Dateien ist der Stand unvollständig. Die ersten drei nennen die Fassung.
const BEGLEITER = ['README.md', 'CHANGELOG.md', 'index.html', 'LICENSE.md', 'NOTICE.md', 'SECURITY.md', 'CONTRIBUTING.md', 'THIRD_PARTY_LICENSES.md'];
const hash = (roh, form) => createHash('sha256').update(roh).digest(form);
const lies = (ordner, name) => (existsSync(join(ordner, name)) ? readFileSync(join(ordner, name), 'utf8') : null);
const spiele = ordner => (existsSync(ordner) ? readdirSync(ordner) : []).filter(n => /^DEJA_VU_.*\.html$/.test(n)).sort();
const geruest = html => html.replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/g, '$1');

/** 41.1.0 ergibt R41.1, 41.1.2 ergibt R41.1.2 und 59.0.0 ergibt R59. */
export function fassung(ordner = WURZEL) {
  let version;
  try { version = JSON.parse(lies(ordner, 'app/app.json')).version; } catch { return null; }
  const t = /^([1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(version ?? '');
  return t && `R${t.slice(1).join('.').replace(/(\.0){1,2}$/, '')}`;
}

export function richtlinie(html) {
  const metas = [...html.matchAll(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*>/gi)];
  if (metas.length !== 1) throw Error(`${metas.length} statt 1 Content-Security-Policy`);
  const erstes = html.search(/<(script|style)\b/i);
  if (erstes >= 0 && metas[0].index > erstes) throw Error('Content-Security-Policy steht hinter dem ersten Inhalt');
  const aus = {};
  for (const teil of metas[0][0].match(/content="([^"]*)"/)[1].split(';')) {
    const [name, ...werte] = teil.trim().split(/\s+/);
    // Bei doppelten Direktiven gilt im Browser die erste. Ein zweiter Eintrag wäre eine Täuschung.
    if (name in aus) throw Error(`${name} steht doppelt in der Richtlinie`);
    if (name) aus[name] = werte;
  }
  return aus;
}

const HASH = /^'sha256-[A-Za-z0-9+/=]+'$/;
const ERLAUBT = {
  'script-src': w => HASH.test(w), 'style-src': w => HASH.test(w),
  'font-src': w => w === 'data:', 'img-src': w => w === 'data:', 'media-src': w => w === 'blob:',
};

/** ohneSkript: die Startseite darf gar kein Skript enthalten. */
export function cspFehler(html, ohneSkript = false) {
  let p;
  try { p = richtlinie(html); } catch (e) { return [e.message]; }
  const schlecht = [], wert = n => (p[n] ?? []).join(' ');
  for (const n of ['default-src', 'connect-src', 'base-uri', 'form-action']) if (wert(n) !== "'none'") schlecht.push(`${n} ist nicht 'none'`);
  const skripte = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${hash(m[1], 'base64')}'`);
  if (ohneSkript && skripte.length) schlecht.push('Skript auf der Startseite');
  if (!ohneSkript && !skripte.length || wert('script-src') !== skripte.join(' ')) schlecht.push('script-src passt nicht zum Skript');
  const stile = [...html.replace(/<script\b[\s\S]*?<\/script>/g, '').matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(m => `'sha256-${hash(m[1], 'base64')}'`);
  if (wert('style-src') !== stile.join(' ')) schlecht.push('style-src passt nicht zum Stil');
  for (const [n, werte] of Object.entries(p)) for (const w of werte) {
    if (w !== "'none'" && !ERLAUBT[n]?.(w)) schlecht.push(`${n} erlaubt ${w}`);
  }
  const g = geruest(html);
  if (/<script\b[^>]*\ssrc|<link\b|<(iframe|object|embed|base)\b/i.test(g)) schlecht.push('nachgeladene Datei');
  if (/<[^>]*\son[a-z]+\s*=/i.test(g)) schlecht.push('Ereignis-Attribut im HTML');
  if (/<[^>]*\sstyle\s*=/i.test(g)) schlecht.push('style-Attribut im HTML, die Richtlinie blockiert es');
  return schlecht;
}

export function adressFehler(html) {
  const funde = html.match(/\b(?:https?|wss?|ftp):\/\/[^\s"'<>)`]*/gi) ?? [];
  return [...new Set(funde.map(a => a.replace(/[.,;]+$/, '')))].filter(a => !TEXTADRESSEN.includes(a)).map(a => 'Netzadresse ' + a);
}

export function vorbehaltFehler(html) {
  return /<meta name="tdm-reservation" content="1">/.test(geruest(html)) ? [] : ['Vorbehalt gegen Text- und Data-Mining (tdm-reservation) fehlt'];
}

export function fassungsFehler(html, datei, f) {
  if (!f) return ['app/app.json: version fehlt oder ist ungültig'];
  const schlecht = [], titel = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  if (datei !== `DEJA_VU_Aarau_Neon_${f.replaceAll('.', '_')}.html`) schlecht.push(`Dateiname passt nicht zu ${f}`);
  if (!titel.split(' ').includes(f)) schlecht.push(`Titel nennt ${f} nicht`);
  if (html.match(/URBAN NEON[^<]*<b>([^<]*)<\/b>/)?.[1] !== f) schlecht.push(`Startmenü nennt ${f} nicht`);
  return schlecht;
}

/** Der Prüfzugang gehört nie in die Spieldatei. */
export function zugangFehler(html) {
  return ['window.qa', 'window.classic37'].filter(n => html.includes(n)).map(n => `Prüfzugang ${n} in der Spieldatei`);
}

export function begleitFehler(ordner, f) {
  const schlecht = [];
  for (const [i, n] of BEGLEITER.entries()) {
    const text = lies(ordner, n);
    if (text === null) schlecht.push(n + ' fehlt');
    else if (!text.trim()) schlecht.push(n + ' ist leer');
    else if (i < 3 && !new RegExp(`\\b${f?.replaceAll('.', '[._]')}(?![\\d.]*\\d)`).test(text)) schlecht.push(`${n} nennt ${f} nicht`);
  }
  return schlecht;
}

export function startseitenFehler(ordner) {
  const html = lies(ordner, 'index.html');
  if (html === null) return ['index.html fehlt'];
  const schlecht = [...cspFehler(html, true), ...adressFehler(html), ...vorbehaltFehler(html)];
  for (const [, ziel] of html.matchAll(/\b(?:href|src)="([^"]*)"/g)) {
    if (ziel.startsWith('//')) schlecht.push('Netzadresse ' + ziel);
    else if (!/^(https?:|#)/.test(ziel) && !existsSync(join(ordner, ziel))) schlecht.push(`Verweis auf fehlende Datei ${ziel}`);
  }
  return schlecht;
}

export function summenFehler(ordner) {
  const liste = lies(ordner, 'SHA256SUMS.txt');
  if (liste === null) return ['SHA256SUMS.txt fehlt'];
  const soll = spiele(ordner).map(n => `${hash(readFileSync(join(ordner, n)), 'hex')}  ${n}\n`).join('');
  return liste === soll ? [] : ['SHA256SUMS.txt passt nicht zu den Dateien'];
}

function* dateien(ordner, ab = ordner) {
  for (const e of readdirSync(ab, { withFileTypes: true })) {
    if (['.git', 'node_modules', '__pycache__'].includes(e.name) || e.name === 'qa.html') continue;
    const pfad = join(ab, e.name);
    if (e.isDirectory()) yield* dateien(ordner, pfad); else yield [relative(ordner, pfad).replaceAll('\\', '/'), pfad];
  }
}

// Muster sind zusammengesetzt, damit diese Datei sich nicht selbst meldet.
const PRIVAT = [
  ['E-Mail-Adresse', /@(?<=[\w.+-]@)[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.(?:ch|com|net|org|de|at|li|io|dev|info|eu|me)\b/i],
  ['Benutzerpfad', /(?:[A-Za-z]:[\\/]{1,2}Users[\\/]{1,2}|\/(?:home|Users)\/)(?!runner\b)[\w.-]+/],
  ['Laufwerk G:', /\bG:[\\/]{1,2}[A-ZÄÖÜ]/],
  ['privater Drive-Link', new RegExp('(?:drive|docs)\\.goo' + 'gle', 'i')],
  ['interne Ablage', new RegExp('007' + 'acc2', 'i')],
  ['Zugangsschlüssel', new RegExp('\\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\\w{20,}|sk-ant-[\\w-]{10,}|AKIA[0-9A-Z]{16})\\b|-----BEGIN [A-Z ]*PRIVATE ' + 'KEY-----')],
];
/** Durchsucht alle Dateien, auch Bilder und Musik (Metadaten), als Latin-1. */
export function privatFehler(ordner) {
  const schlecht = [];
  for (const [name, pfad] of dateien(ordner)) {
    const text = readFileSync(pfad, 'latin1');
    for (const [was, muster] of PRIVAT) {
      if (muster.test(name)) schlecht.push(`${was} im Dateinamen ${name}`);
      const fund = muster.exec(text);
      if (fund) schlecht.push(`${was} in ${name}, Zeile ${text.slice(0, fund.index).split('\n').length}`);
    }
  }
  return schlecht;
}

/** Verweise in Markdown auf Dateien im Repo müssen ein Ziel haben. */
export function verweisFehler(ordner) {
  const schlecht = [];
  for (const [name, pfad] of dateien(ordner)) {
    if (!name.endsWith('.md') || name.startsWith('pruefung/r41/')) continue;
    for (const [, a, b] of readFileSync(pfad, 'utf8').matchAll(/\]\(([^)\s]+)\)|\b(?:src|href)="([^"]+)"/g)) {
      const ziel = decodeURIComponent((a ?? b).split('#')[0]);
      if (ziel && !/^[a-z]+:/i.test(ziel) && !existsSync(join(dirname(pfad), ziel))) schlecht.push(`${name} verweist auf fehlende Datei ${ziel}`);
    }
  }
  return schlecht;
}

export function pruefe(ordner = WURZEL) {
  const namen = spiele(ordner);
  if (namen.length !== 1) return [['Spieldatei', [`${namen.length} statt 1 Spieldatei im Hauptordner`]]];
  const html = readFileSync(join(ordner, namen[0]), 'utf8'), f = fassung(ordner);
  return [
    ['Sicherheitsrichtlinie', cspFehler(html)],
    ['Netzadressen', adressFehler(html)],
    ['Vorbehalt Text- und Data-Mining', vorbehaltFehler(html)],
    ['Fassung ' + f, fassungsFehler(html, namen[0], f)],
    ['Prüfzugang', zugangFehler(html)],
    ['Startseite', startseitenFehler(ordner)],
    ['Begleittexte', begleitFehler(ordner, f)],
    ['Verweise', verweisFehler(ordner)],
    ['Prüfsummen', summenFehler(ordner)],
    ['Private Daten', privatFehler(ordner)],
  ];
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [name, fehler] of pruefe(process.argv[2] ? resolve(process.argv[2]) : WURZEL)) {
    console.log(fehler.length ? `FEHLER  ${name}: ${fehler.join('; ')}` : `ok      ${name}`);
    if (fehler.length) process.exitCode = 1;
  }
}
