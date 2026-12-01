#!/usr/bin/env node
/*
 * Baut die Ortsdaten für die Weltuhr-Suche aus GeoNames-Dateien und schreibt sie in index.html –
 * ausschließlich in den Bereich zwischen <!-- CITYDATA:BEGIN --> und <!-- CITYDATA:END -->.
 *
 * Nur Node.js (ab Version 18, mit vollem ICU – Standard bei den offiziellen Downloads), keine Bibliotheken,
 * keine Netzwerkzugriffe. Die GeoNames-Dateien vorher selbst herunterladen und entpacken:
 *   https://download.geonames.org/export/dump/cities15000.zip     → cities15000.txt
 *   https://download.geonames.org/export/dump/alternateNamesV2.zip → alternateNamesV2.txt (ca. 800 MB entpackt)
 *   https://download.geonames.org/export/dump/admin1CodesASCII.txt
 *
 * Aufruf:
 *   node tools/build-cities.mjs <ordner-mit-den-geonames-dateien> [pfad/zu/index.html] [--stand=JJJJ-MM-TT]
 * Ohne --stand wird das Änderungsdatum von cities15000.txt verwendet (beim Entpacken bleibt der GeoNames-Stand erhalten).
 *
 * Lizenz der Daten: GeoNames, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) – Quellenangabe steht im
 * erzeugten Block, im Footer der Seite und in der README.
 */
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const [srcDir, htmlArg] = args.filter(a => !a.startsWith('--'));
if (!srcDir) {
  console.error('Aufruf: node tools/build-cities.mjs <ordner-mit-geonames-dateien> [index.html] [--stand=JJJJ-MM-TT]');
  process.exit(1);
}
const here = path.dirname(fileURLToPath(import.meta.url));
const htmlFile = htmlArg || path.join(here, '..', 'index.html');
const citiesFile = path.join(srcDir, 'cities15000.txt');
const altFile = path.join(srcDir, 'alternateNamesV2.txt');
const admFile = path.join(srcDir, 'admin1CodesASCII.txt');
for (const f of [citiesFile, altFile, admFile, htmlFile]) {
  if (!fs.existsSync(f)) { console.error('Datei fehlt: ' + f); process.exit(1); }
}
const stand = opt.stand || fs.statSync(citiesFile).mtime.toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(stand)) { console.error('--stand muss JJJJ-MM-TT sein'); process.exit(1); }

// Weggelassen: Stadtteile (PPLX), historische (PPLH), verlassene (PPLQ) und zerstörte Orte (PPLW)
const SKIP_CODES = new Set(['PPLX', 'PPLH', 'PPLQ', 'PPLW']);
// Auswahlliste „Große Städte“: alle ab BIG_MIN Einwohnern, ohne die Einträge in BIG_SKIP, plus BIG_EXTRA
const BIG_MIN = 2000000;
// Stadtbezirke (in GeoNames als eigene Orte geführt) – über die Suche weiter auffindbar
const BIG_SKIP = [['Brooklyn', 'US'], ['Queens', 'US'], ['Pudong', 'CN'], ['Minhang', 'CN'], ['Baoshan', 'CN'], ["Bao'an", 'CN']];
const BIG_EXTRA = [
  ['San Francisco', 'US'], ['Washington', 'US'], ['Seattle', 'US'], ['Boston', 'US'], ['Miami', 'US'], ['Las Vegas', 'US'],
  ['Denver', 'US'], ['Phoenix', 'US'], ['Honolulu', 'US'], ['Anchorage', 'US'], ['Vancouver', 'CA'], ['Montréal', 'CA'],
  ['Calgary', 'CA'], ['Amsterdam', 'NL'], ['Vienna', 'AT'], ['Munich', 'DE'], ['Hamburg', 'DE'], ['Frankfurt am Main', 'DE'],
  ['Köln', 'DE'], ['Zürich', 'CH'], ['Geneva', 'CH'], ['Prague', 'CZ'], ['Stockholm', 'SE'], ['Copenhagen', 'DK'],
  ['Oslo', 'NO'], ['Helsinki', 'FI'], ['Dublin', 'IE'], ['Edinburgh', 'GB'], ['Lisbon', 'PT'], ['Brussels', 'BE'],
  ['Warsaw', 'PL'], ['Budapest', 'HU'], ['Barcelona', 'ES'], ['Milan', 'IT'], ['Athens', 'GR'], ['Reykjavík', 'IS'],
  ['Tel Aviv', 'IL'], ['Jerusalem', 'IL'], ['Doha', 'QA'], ['Kathmandu', 'NP'], ['Colombo', 'LK'],
  ['Adelaide', 'AU'], ['Darwin', 'AU'], ['Auckland', 'NZ'], ['Wellington', 'NZ']
];

const validZone = z => { try { new Intl.DateTimeFormat('en', { timeZone: z }); return true; } catch { return false; } };
const clean = s => s.replace(/[|\t\r\n]/g, ' ').replace(/\s+/g, ' ').trim();

// 1) Orte einlesen
const rows = [];
for (const line of fs.readFileSync(citiesFile, 'utf8').split('\n')) {
  if (!line) continue;
  const c = line.split('\t');
  if (SKIP_CODES.has(c[7])) continue;
  rows.push({ id: c[0], name: clean(c[1]), cc: c[8], adm: c[8] + '.' + c[10], pop: +c[14] || 0, tz: c[17] });
}
const badZones = [...new Set(rows.map(r => r.tz))].filter(z => !validZone(z));
if (badZones.length) { console.error('Unbekannte Zeitzonen (Node/ICU zu alt?): ' + badZones.join(', ')); process.exit(1); }

// 2) Regionen (admin1): englische Namen aus admin1CodesASCII.txt
const usedAdm = new Set(rows.map(r => r.adm));
const adm = {}, admById = {};
for (const line of fs.readFileSync(admFile, 'utf8').split('\n')) {
  const c = line.split('\t');
  if (c.length < 4 || !usedAdm.has(c[0])) continue;
  adm[c[0]] = { en: clean(c[1]), de: '', dePref: false };
  admById[c[3]] = c[0];
}

// 3) Deutsche/englische Namen aus alternateNamesV2.txt. Angezeigt wird der bevorzugte, nicht historische Name;
//    alle weiteren (auch historische wie „Kiev“ oder „Bombay“) dienen nur als Suchbegriffe. Umgangssprachliche Namen entfallen.
const cityById = new Map(rows.map(r => [r.id, r]));
const pick = (cur, cand) => {
  // bevorzugt: isPreferredName und kein Kurzname, dann bevorzugt, dann kein Kurzname, sonst der erste
  const score = x => (x.pref ? 2 : 0) + (x.short ? 0 : 1);
  return !cur || score(cand) > score(cur) ? cand : cur;
};
const rl = readline.createInterface({ input: fs.createReadStream(altFile), crlfDelay: Infinity });
for await (const line of rl) {
  const c = line.split('\t');
  const lang = c[2];
  if ((lang !== 'de' && lang !== 'en') || c[6] === '1') continue;
  const cand = { n: clean(c[3]), pref: c[4] === '1', short: c[5] === '1' };
  if (!cand.n) continue;
  const city = cityById.get(c[1]);
  if (city) {
    (city.alt ??= []).push(cand.n);
    if (c[7] !== '1') city[lang] = pick(city[lang], cand);
    continue;
  }
  if (c[7] === '1') continue;
  const k = admById[c[1]];
  if (k && lang === 'de' && (!adm[k].de || (cand.pref && !adm[k].dePref))) { adm[k].de = cand.n; adm[k].dePref = cand.pref; }
}

// 4) Kompaktes Format: Zeilen nach Einwohnern absteigend, Felder per Tab getrennt
//    Name, Name-DE (leer = Name), Name-EN (leer = Name, "=" = wie DE), Land, Region (Index, Basis 36), Zone (Index, Basis 36),
//    Einwohner in Tausend (Basis 36), weitere Suchnamen (mit | getrennt, nur wenn vorhanden)
// Vergleichsform wie normName() in index.html – hier nur, um doppelte Suchnamen wegzulassen
const NORM_SP = { 'ß': 'ss', 'ø': 'o', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'æ': 'ae', 'œ': 'oe', 'ı': 'i', 'þ': 'th' };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ßøłđðæœıþ]/g, c => NORM_SP[c])
  .replace(/[ʻʼ’'`´]/g, '').replace(/[\s\-‐‑–—.,;:()/]+/g, ' ').trim();
rows.sort((a, b) => b.pop - a.pop || a.name.localeCompare(b.name, 'en') || a.id - b.id);
const tz = [], tzi = {}, rg = [], rgi = {};
const lines = [];
for (const r of rows) {
  if (!(r.tz in tzi)) { tzi[r.tz] = tz.length; tz.push(r.tz); }
  let ri = '';
  if (adm[r.adm]) {
    if (!(r.adm in rgi)) { const a = adm[r.adm]; rgi[r.adm] = rg.length; rg.push(a.de && a.de !== a.en ? a.de + '|' + a.en : a.en); }
    ri = rgi[r.adm].toString(36);
  }
  const de = r.de && r.de.n !== r.name ? r.de.n : '';
  let en = r.en && r.en.n !== r.name ? r.en.n : '';
  if (en && en === de) en = '=';
  r.deName = de || r.name; r.enName = (en === '=' ? de : en) || r.name;
  const seen = new Set([r.name, r.deName, r.enName].map(norm));
  const alt = [];
  for (const n of r.alt || []) { const k = norm(n); if (k && !seen.has(k)) { seen.add(k); alt.push(n); } }
  const f = [r.name, de, en, r.cc, ri, tzi[r.tz].toString(36), Math.round(r.pop / 1000).toString(36)];
  if (alt.length) f.push(alt.join('|'));
  lines.push(f.join('\t'));
}

// 5) Große Städte (Speicherformat der Weltuhr: Zone|Name-DE|Name-EN|Land|Region-DE|Region-EN)
const find = (n, cc) => rows.find(r => r.name === n && r.cc === cc);
const skip = new Set(BIG_SKIP.map(([n, cc]) => find(n, cc)).filter(Boolean));
const big = new Set(rows.filter(r => r.pop >= BIG_MIN && !skip.has(r)));
for (const [n, cc] of BIG_EXTRA) {
  const r = find(n, cc);
  if (!r) { console.error('Große Städte: nicht gefunden: ' + n + ' (' + cc + ')'); process.exit(1); }
  big.add(r);
}
const bigList = [...big].map(r => {
  const a = adm[r.adm];
  return [r.tz, r.deName, r.enName, r.cc, a ? a.de || a.en : '', a ? a.en : ''].join('|');
});

// 6) In index.html einsetzen (JSON in <script type="application/json"> – wird nicht ausgeführt, die CSP bleibt unverändert)
const json = v => JSON.stringify(v).replace(/</g, '\\u003c');
const note = [
  'Ortsdaten für die Weltuhr-Suche. Automatisch erzeugt mit tools/build-cities.mjs, bitte nicht von Hand bearbeiten.',
  `     Quelle: GeoNames (https://www.geonames.org/), Datei cities15000, Stand ${stand}.`,
  '     Lizenz: Creative Commons Namensnennung 4.0 (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/).',
  '     Gekürzt und aufbereitet: ohne Stadtteile sowie historische, verlassene und zerstörte Orte; nur Name, deutscher und',
  `     englischer Name (weitere deutsche/englische Namen nur zum Suchen), Land, Region, Zeitzone und Einwohnerzahl (in Tausend). ${lines.length} Orte, ${tz.length} Zeitzonen, ${bigList.length} große Städte.`
].join('\n');
if (note.includes('--')) { console.error('Kommentar darf kein "--" enthalten'); process.exit(1); }
const block = [
  '<!-- CITYDATA:BEGIN -->',
  `<!-- ${note} -->`,
  `<script type="application/json" id="cityBig">${json(bigList)}</script>`,
  `<script type="application/json" id="cityData">${json({ v: 1, stand, tz, rg, d: lines.join('\n') })}</script>`,
  '<!-- CITYDATA:END -->'
].join('\n');

const html = fs.readFileSync(htmlFile, 'utf8');
const B = '<!-- CITYDATA:BEGIN -->', E = '<!-- CITYDATA:END -->';
const b = html.indexOf(B), e = html.indexOf(E);
if (b < 0 || e < b || html.indexOf(B, b + 1) >= 0 || html.indexOf(E, e + 1) >= 0) {
  console.error('Markierungen CITYDATA:BEGIN/END fehlen oder sind nicht eindeutig in ' + htmlFile);
  process.exit(1);
}
fs.writeFileSync(htmlFile, html.slice(0, b) + block + html.slice(e + E.length));
console.log(`Fertig: ${lines.length} Orte, ${tz.length} Zeitzonen, ${rg.length} Regionen, ${bigList.length} große Städte, Stand ${stand}.`);
console.log(`Mit deutschem Namen: ${rows.filter(r => r.deName !== r.name).length}, mit englischem Namen: ${rows.filter(r => r.enName !== r.name).length}, mit weiteren Suchnamen: ${lines.filter(l => l.split('\t').length > 7).length}.`);
console.log(`${htmlFile}: ${fs.statSync(htmlFile).size} Bytes.`);
