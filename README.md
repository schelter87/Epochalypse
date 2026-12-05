# Epochalypse

🌐 **Online ausprobieren / Try it online:** https://schelter87.github.io/Epochalypse/

**Deutsch** · [English](#english)

Epochalypse ist eine kleine Web-App rund um Unix-Zeit, Zeitzonen, Sommerzeit und das Jahr-2038-Problem. Sie besteht aus einer einzigen Datei (`index.html`, ca. 1,2 MB inklusive Ortsdaten) und läuft komplett offline im Browser. Zum Starten die Datei einfach doppelklicken.

## Funktionen

Die App ist über ein Seitenmenü in fünf Bereiche gegliedert: **Live, Umrechner, Weltuhr, Zeitzonen, 2038**. Auf dem Handy öffnet sich das Menü über den ☰-Button. Jeder Bereich hat eine eigene Adresse (z. B. `index.html#world`) und lässt sich als Lesezeichen speichern.

Oben neben DE/EN gibt es den Ansicht-Umschalter **„Einzeln / Alles“**:

- **Einzeln:** Es ist immer nur ein Bereich sichtbar; das Menü schaltet zwischen den Bereichen um.
- **Alles:** Alle Bereiche stehen untereinander; das Menü scrollt zum jeweiligen Abschnitt und markiert beim Scrollen den Bereich, in dem du dich gerade befindest.
- Beim ersten Aufruf gilt „Alles“ auf breiten Bildschirmen und „Einzeln“ auf dem Handy; danach wird deine Auswahl im Browser gespeichert.

- **Live-Anzeige:** aktuelle Uhrzeit des Geräts, Zeitzone (z. B. `Europe/Berlin`), UTC-Abstand, Sommer-/Winterzeit-Status, Unix-Zeit im Sekundentakt (dezimal, hexadezimal, binär), Datum und Uhrzeit in UTC sowie die laufende Swatch Internet Time (z. B. `@041 (@041.66)`).
- **Swatch Internet Time (.beat):** Der Tag hat 1000 Beats, ein Beat dauert 86,4 Sekunden (1 Min. 26,4 Sek.). Bezug ist die Biel Mean Time (BMT) = UTC+1, ganzjährig ohne Sommerzeit – die Beat-Zeit ist also weltweit gleich und hängt weder von der System-Zeitzone noch von der manuellen Sommer-/Winterzeit-Auswahl ab. Angezeigt wird „@“ mit drei Stellen und zusätzlich genauer mit zwei Nachkommastellen, jeweils abgerundet. Im Live-Bereich gibt es dazu einen aufklappbaren Info-Text.
- **Sommer-/Winterzeit:** Modus „Automatisch“, „Sommerzeit“ oder „Winterzeit / Normalzeit“. Automatisch wird aus der System-Zeitzone ermittelt, ob es dort eine Zeitumstellung gibt, ob gerade Sommerzeit gilt und wann die nächsten Umstellungen sind (in beide Richtungen). Eine manuelle Auswahl wird deutlich als Abweichung von der Systemzeit gekennzeichnet. Dazu gibt es eine aufklappbare Übersicht, wo Sommerzeit gilt.
- **Umrechner:** Datum mit Uhrzeit, Unix-Sekunden, Unix-Millisekunden, Hex- oder Binärwert eingeben und in alle anderen Formate umrechnen (Unix-Sekunden, Millisekunden, Hex, Binär, Datum lokal, UTC, ISO 8601, Swatch Internet Time). Mit Hinweisen auf nicht existierende oder doppelte Ortszeiten bei Zeitumstellungen. Binärwerte werden auch ohne `0b` erkannt, wenn sie in 8er-Gruppen mit Leerzeichen (wie in der Live-Anzeige) oder mit genau 32/64 Ziffern eingegeben werden; bei kurzen Eingaben aus 0 und 1 (z. B. `1010`) erscheint ein Hinweis „Meintest du Binär?“. Auch Swatch Internet Time lässt sich eingeben, z. B. `@500`, `@500.25` oder `30.11.2026 @500`. Das Datum gilt in Biel (UTC+1, ohne Sommerzeit), ohne Datum wird das heutige Datum in Biel verwendet.
- **Weltuhr:** Städte mit aktueller Uhrzeit, Datum und Unterschied zur eigenen Zeit (z. B. „+8 Std.“), ☀️/🌙 je nachdem, ob dort gerade grob Tag (6–18 Uhr) oder Nacht ist. Standard: Berlin, London, New York, Los Angeles, Tokio, Sydney. Orte lassen sich auf zwei Wegen hinzufügen: über die **Ortssuche** (rund 32.000 Orte weltweit ab etwa 15.000 Einwohnern, z. B. „San Francisco“, „München“; Groß-/Kleinschreibung und Akzente sind egal, „Munchen“ findet „München“, „sao paulo“ findet „São Paulo“; deutsche und englische Namen; Treffer mit Region, Land und Zeitzone; Auswahl per Klick/Tipp oder mit ↑/↓ und Enter) oder über die Auswahlliste mit der Gruppe „Große Städte“ und allen Zeitzonen. Kleinere Orte können fehlen – sie haben dieselbe Uhrzeit wie die nächste größere Stadt; bei „Nicht gefunden“ gibt es zusätzlich einen Link „Auf OpenStreetMap nachsehen“. Gleichnamige Orte (z. B. Springfield in Illinois und Missouri) werden über die Region unterschieden. Die Auswahl wird im Browser gespeichert. Städtenamen erscheinen passend zur Sprache (Tokio / Tokyo, München / Munich).
- **Zeitzonen:**
  - 24-Stunden-Zeitstrahl von UTC−12 bis UTC+14, der zeigt, wo gerade Morgen, Tag, Abend oder Nacht ist – samt Liste bekannter Städte je Tageszeit.
  - Zeitzonen-Rechner: Datum, Uhrzeit und Ausgangszone eingeben, Ergebnis in beliebig vielen Ziel-Zeitzonen (mit Hinweis bei Zeiten, die es wegen der Zeitumstellung nicht oder doppelt gibt).
  - Liste aller UTC-Abstände von −12 bis +14 mit Beispielorten und Besonderheiten wie +5:30 (Indien), +5:45 (Nepal), +8:45 (Eucla), +12:45 (Chatham-Inseln) und +14 (Kiribati).
- **Epochalypse 2038:** Countdown bis zum 19.01.2038, 03:14:07 UTC, kurze Erklärung des Problems und runde Meilensteine (z. B. Unix-Zeit 2.000.000.000).
- **Mini-Fenster:** Button „In neuem Fenster öffnen“ zeigt Uhrzeit und Live-Unix-Zähler in einem kleinen separaten Fenster.
- **Zweisprachig:** Deutsch und Englisch, Umschalter oben rechts. Beim ersten Aufruf wird die Browsersprache verwendet, danach die gespeicherte Auswahl. Datums- und Zahlenformate passen sich der Sprache an.
- **Responsive:** funktioniert auch auf dem Handy.
- **Über-Seite (`about.html`):** Häufige Fragen, ausführliche Dokumentation, Datenschutz, Lizenzen und Versionen – durchsuchbar, in drei Fassungen (Deutsch, Einfache Sprache, Englisch). Erreichbar über den Link „ℹ️ Über“ unten in der App.
- **Feedback:** Der Knopf „💬 Feedback“ (unten in der App neben „ℹ️ Über“ und oben auf der Über-Seite) öffnet ein Fenster für Fehler, Ideen, Barrierefreiheit, Fragen und Lob. „Auf GitHub öffnen“ öffnet erst auf Klick das passende Issue-Formular (Vorlagen in `.github/ISSUE_TEMPLATE/`) mit vorausgefüllten Feldern, „Text kopieren“ legt den Text in die Zwischenablage. Technische Infos (Version, Seite, Sprache, Browser/Gerät, Fenstergröße) nur mit Häkchen, standardmäßig aus.
- **Anzeige (Barrierefreiheit):** Der Knopf „🎨 Anzeige“ (unten in der App neben „💬 Feedback“ und oben auf der Über-Seite neben dem Sprachschalter) öffnet die Anzeige-Einstellungen: sechs Farbschemas (Terminal grün, Bernstein, Weiß auf Schwarz, Schwarz auf Weiß, Papier, Hoher Kontrast – alle WCAG 2.2 AA), „Effekte aus“ (Leuchten, Scanlines, blinkender Cursor), eigene Farben mit Farbwähler und Kontrastprüfung, Schrift (nur installierte Schriften: Art, Größe, Stärke, Abstände), Rahmen, Zoom 50–300 %, unterstrichene Links, große Klickflächen und Animationen aus. Gilt für App, Über-Seite und Mini-Fenster; der Druck bleibt Standard.

## Datenschutz

- Verwendet werden **nur die Systemuhr und die Zeitzonen-Einstellung** des Geräts (über die Browser-Funktion `Intl`).
- **Keine Standortdaten:** keine Geolocation, keine IP-Ermittlung.
- **Keine Netzwerkdaten:** keine Anfragen ins Internet, keine externen Schriften oder Bibliotheken. Eine Content-Security-Policy in der Datei blockiert zusätzlich jede Netzwerkanfrage.
- Im Browser (`localStorage`) gespeichert werden nur die gewählte Sprache, die Ansicht (Einzeln/Alles), der Sommerzeit-Modus, die Städte der Weltuhr, die Ziel-Zeitzonen des Rechners, die Sprachwahl der Über-Seite und die Anzeige-Einstellungen.
- Der Link „Auf OpenStreetMap nachsehen“ ist ein normaler Link: Erst wenn du ihn anklickst, öffnet dein Browser openstreetmap.org in einem neuen Tab und übergibt dabei den Suchbegriff. Die Seite selbst stellt dafür keine Anfrage.

- **Feedback nur auf Wunsch:** „💬 Feedback“ sendet nichts von selbst. GitHub öffnet sich erst beim Klick auf „Auf GitHub öffnen“, abgeschickt wird erst dort. Nie angehängt werden gespeicherte Daten wie Weltuhr-Orte, Rechner-Zeitzonen, die eigene Zeitzone, Eingaben im Umrechner oder der Sommer-/Winterzeit-Modus.
- Städtenamen, Beispielorte und die Ortsdaten der Suche stehen fest in der Datei bzw. stammen aus den Zeitzonendaten des Browsers – es wird nichts nachgeladen.

## Lizenz

Veröffentlicht unter der MIT-Lizenz – siehe [LICENSE](LICENSE). © 2026 schelter87

**Ausnahme – Ortsdaten:** Die Ortsdaten der Weltuhr-Suche (Block zwischen `CITYDATA:BEGIN` und `CITYDATA:END` am Ende von `index.html`) stehen **nicht** unter der MIT-Lizenz. Sie stammen von [GeoNames](https://www.geonames.org/) (Datei `cities15000`) und stehen unter der Lizenz [Creative Commons Namensnennung 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.de). Sie wurden gekürzt und aufbereitet: ohne Stadtteile sowie historische, verlassene und zerstörte Orte; nur Name, deutscher und englischer Name, Land, Region, Zeitzone und Einwohnerzahl (in Tausend). Der Datenstand steht im Kommentar des Blocks.

### Ortsdaten aktualisieren

1. Von https://download.geonames.org/export/dump/ herunterladen und in einen Ordner entpacken: `cities15000.zip`, `alternateNamesV2.zip` (ca. 200 MB, entpackt ca. 800 MB) und `admin1CodesASCII.txt`.
2. `node tools/build-cities.mjs <ordner>` ausführen (Node.js ab Version 18, keine weiteren Pakete). Das Skript ersetzt nur den Bereich zwischen den beiden Markierungen in `index.html`.

### Anzeige-Einstellungen ändern

Der Code der Anzeige-Einstellungen steht als gleicher Block in `index.html` und `about.html` (zwischen `<!-- EP-DISPLAY BEGIN -->` und `<!-- EP-DISPLAY END -->`), weil die Content-Security-Policy keine Skriptdateien erlaubt. Nur in `index.html` ändern, dann `node tools/sync-display.mjs` ausführen; `node tools/sync-display.mjs --check` prüft, ob beide Blöcke gleich sind.

---

<a id="english"></a>

# Epochalypse (English)

Epochalypse is a small web app about Unix time, time zones, daylight saving time and the year 2038 problem. It consists of a single file (`index.html`, about 1.2 MB including place data) and runs fully offline in the browser. Just double-click the file to start it.

## Features

A side menu splits the app into five sections: **Live, Converter, World clock, Time zones, 2038**. On phones the menu opens via the ☰ button. Each section has its own address (e.g. `index.html#world`) and can be bookmarked.

Next to DE/EN at the top there is the view switch **“Single / All”**:

- **Single:** only one section is visible at a time; the menu switches between sections.
- **All:** all sections are shown one below the other; the menu scrolls to the selected section and highlights the section you are in while scrolling.
- On the first visit “All” is used on wide screens and “Single” on phones; afterwards your choice is stored in the browser.

- **Live display:** the device’s current time, time zone (e.g. `Europe/Berlin`), UTC offset, summer/winter time status, Unix time ticking every second (decimal, hexadecimal, binary), the date and time in UTC and the running Swatch Internet Time (e.g. `@041 (@041.66)`).
- **Swatch Internet Time (.beat):** the day has 1000 beats, one beat lasts 86.4 seconds (1 min 26.4 s). It is based on Biel Mean Time (BMT) = UTC+1 all year round without daylight saving time – so beat time is the same worldwide and depends neither on the system time zone nor on the manual summer/winter time selection. It is shown as “@” with three digits and, more precisely, with two decimals, always rounded down. The Live section has an expandable info text about it.
- **Daylight saving time:** “Automatic”, “Summer time” or “Winter time / standard time” mode. In automatic mode the app determines from the system time zone whether DST exists there, whether it is currently active and when the next clock changes happen (in both directions). A manual selection is clearly marked as differing from the system time. An expandable overview shows where DST is observed.
- **Converter:** enter a date and time, Unix seconds, Unix milliseconds, a hex or a binary value and convert it into all other formats (Unix seconds, milliseconds, hex, binary, local date, UTC, ISO 8601, Swatch Internet Time). Includes hints for local times that do not exist or occur twice because of a clock change. Binary values are detected even without `0b` when entered in groups of 8 digits separated by spaces (as in the live display) or with exactly 32/64 digits; for shorter inputs made of 0 and 1 (e.g. `1010`) a “Did you mean binary?” hint appears. Swatch Internet Time can be entered too, e.g. `@500`, `@500.25` or `2026-11-30 @500`. The date refers to Biel (UTC+1, no daylight saving time); without a date, today’s date in Biel is used.
- **World clock:** cities with current time, date and difference to your own time (e.g. “+8 h”), ☀️/🌙 depending on whether it is roughly daytime (6 am–6 pm) or night there. Default: Berlin, London, New York, Los Angeles, Tokyo, Sydney. Places can be added in two ways: via the **place search** (about 32,000 places worldwide with roughly 15,000 inhabitants or more, e.g. “San Francisco”, “Munich”; case and accents do not matter, “Munchen” finds “München”, “sao paulo” finds “São Paulo”; German and English names; results show region, country and time zone; select by click/tap or with ↑/↓ and Enter) or via the drop-down list with the “Major cities” group and all time zones. Smaller places may be missing – they have the same time as the nearest larger city; for “Not found” there is also a “Look it up on OpenStreetMap” link. Places with the same name (e.g. Springfield in Illinois and Missouri) are told apart by their region. The selection is stored in the browser. City names follow the language (Tokio / Tokyo, München / Munich).
- **Time zones:**
  - 24-hour timeline from UTC−12 to UTC+14 showing where it is currently morning, day, evening or night – plus a list of well-known cities per time of day.
  - Time zone calculator: enter a date, time and source zone and get the result in any number of target time zones (with a hint for times that do not exist or occur twice because of a clock change).
  - List of all UTC offsets from −12 to +14 with example places and specials such as +5:30 (India), +5:45 (Nepal), +8:45 (Eucla), +12:45 (Chatham Islands) and +14 (Kiribati).
- **Epochalypse 2038:** countdown to 19 January 2038, 03:14:07 UTC, a short explanation of the problem and round milestones (e.g. Unix time 2,000,000,000).
- **Mini window:** the “Open in new window” button shows the time and the live Unix counter in a small separate window.
- **Bilingual:** German and English, switch in the top right corner. On the first visit the browser language is used, afterwards the saved choice. Date and number formats follow the language.
- **Responsive:** works on phones too.
- **About page (`about.html`):** FAQ, detailed documentation, privacy, licences and versions – searchable, in three versions (German, Easy German, English). Reachable via the “ℹ️ About” link at the bottom of the app.
- **Feedback:** The “💬 Feedback” button (at the bottom of the app next to “ℹ️ About” and at the top of the About page) opens a window for bugs, ideas, accessibility, questions and praise. “Open on GitHub” only opens the matching issue form (templates in `.github/ISSUE_TEMPLATE/`) with pre-filled fields when clicked, “Copy text” puts the text on the clipboard. Technical info (version, page, language, browser/device, window size) only when ticked, off by default.
- **Display (accessibility):** The “🎨 Display” button (at the bottom of the app next to “💬 Feedback” and at the top of the About page next to the language switch) opens the display settings: six colour schemes (Terminal green, Amber, White on black, Black on white, Paper, High contrast – all WCAG 2.2 AA), “Effects off” (glow, scanlines, blinking cursor), custom colours with colour picker and contrast check, font (installed fonts only: typeface, size, weight, spacing), borders, zoom 50–300 %, underlined links, large click areas and animations off. Applies to the app, the About page and the mini window; printing stays standard.

## Privacy

- Only the device’s **system clock and time zone setting** are used (via the browser’s `Intl` API).
- **No location data:** no geolocation, no IP lookup.
- **No network data:** no requests to the internet, no external fonts or libraries. A Content Security Policy in the file additionally blocks every network request.
- Only the selected language, the view (Single/All), the DST mode, the world clock cities, the calculator’s target time zones, the language chosen on the About page and the display settings are stored in the browser (`localStorage`).
- The “Look it up on OpenStreetMap” link is an ordinary link: only when you click it does your browser open openstreetmap.org in a new tab and pass on the search term. The page itself makes no request for this.

- **Feedback only if you want:** “💬 Feedback” sends nothing by itself. GitHub only opens when you click “Open on GitHub”, and nothing is submitted until you do so there. Stored data such as world clock places, calculator time zones, your own time zone, converter inputs or the DST mode is never attached.
- City names, example places and the place data for the search are built into the file or come from the browser’s time zone data – nothing is downloaded.

## License

Released under the MIT License – see [LICENSE](LICENSE). © 2026 schelter87

**Exception – place data:** the place data for the world clock search (the block between `CITYDATA:BEGIN` and `CITYDATA:END` at the end of `index.html`) is **not** covered by the MIT License. It comes from [GeoNames](https://www.geonames.org/) (file `cities15000`) and is licensed under [Creative Commons Attribution 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). It has been shortened and processed: without city districts and historical, abandoned or destroyed places; only name, German and English name, country, region, time zone and population (in thousands). The data date is noted in the block’s comment.

### Updating the place data

1. Download from https://download.geonames.org/export/dump/ and extract into one folder: `cities15000.zip`, `alternateNamesV2.zip` (about 200 MB, about 800 MB extracted) and `admin1CodesASCII.txt`.
2. Run `node tools/build-cities.mjs <folder>` (Node.js 18 or later, no other packages). The script only replaces the area between the two markers in `index.html`.

### Changing the display settings

The display settings code is an identical block in `index.html` and `about.html` (between `<!-- EP-DISPLAY BEGIN -->` and `<!-- EP-DISPLAY END -->`), because the Content Security Policy does not allow script files. Only edit it in `index.html`, then run `node tools/sync-display.mjs`; `node tools/sync-display.mjs --check` checks that both blocks are identical.
