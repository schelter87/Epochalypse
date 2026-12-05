#!/usr/bin/env node
/*
 * Gleicht den Block der Anzeige-Einstellungen ab: Er steht byte-gleich in index.html und about.html,
 * zwischen <!-- EP-DISPLAY BEGIN --> und <!-- EP-DISPLAY END -->. Vorlage ist index.html.
 * (Der Code steht inline in beiden Seiten, weil die Content-Security-Policy keine Skriptdateien erlaubt.)
 *
 * Nur Node.js, keine Bibliotheken, keine Netzwerkzugriffe.
 *
 * Aufruf (im Hauptordner des Repos):
 *   node tools/sync-display.mjs           kopiert den Block aus index.html nach about.html
 *   node tools/sync-display.mjs --check   prüft nur (SHA-256); Rückgabewert 1, wenn die Blöcke verschieden sind
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BEGIN = '<!-- EP-DISPLAY BEGIN -->', END = '<!-- EP-DISPLAY END -->';
const check = process.argv.includes('--check');

function block(file) {
  const s = fs.readFileSync(file, 'utf8');
  const a = s.indexOf(BEGIN), b = s.indexOf(END);
  if (a < 0 || b < a || s.indexOf(BEGIN, a + 1) >= 0 || s.indexOf(END, b + 1) >= 0) return { s, a: -1, b: -1, text: null };
  return { s, a, b: b + END.length, text: s.slice(a, b + END.length) };
}
const sha = t => crypto.createHash('sha256').update(t, 'utf8').digest('hex');

const idxFile = path.join(ROOT, 'index.html'), aboutFile = path.join(ROOT, 'about.html');
const idx = block(idxFile), about = block(aboutFile);
if (!idx.text) { console.error('index.html: Markierungen fehlen oder sind doppelt.'); process.exit(1); }

if (check) {
  const ok = about.text !== null && sha(idx.text) === sha(about.text);
  console.log('index.html ' + sha(idx.text));
  console.log('about.html ' + (about.text ? sha(about.text) : '(kein Block)'));
  console.log(ok ? 'Gleich.' : 'VERSCHIEDEN – bitte „node tools/sync-display.mjs“ ausführen.');
  process.exit(ok ? 0 : 1);
}

if (!about.text) { console.error('about.html: Markierungen fehlen oder sind doppelt.'); process.exit(1); }
fs.writeFileSync(aboutFile, about.s.slice(0, about.a) + idx.text + about.s.slice(about.b));
console.log('about.html abgeglichen, SHA-256 ' + sha(idx.text));
