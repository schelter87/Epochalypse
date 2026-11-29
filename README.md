# Epochalypse

🌐 **Online ausprobieren / Try it online:** https://schelter87.github.io/Epochalypse/

**Deutsch** · [English](#english)

Epochalypse ist eine kleine Web-App rund um Unix-Zeit, Zeitzonen, Sommerzeit und das Jahr-2038-Problem. Sie besteht aus einer einzigen Datei (`index.html`) und läuft komplett offline im Browser. Zum Starten die Datei einfach doppelklicken.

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
- **Weltuhr:** Städte mit aktueller Uhrzeit, Datum und Unterschied zur eigenen Zeit (z. B. „+8 Std.“), ☀️/🌙 je nachdem, ob dort gerade grob Tag (6–18 Uhr) oder Nacht ist. Standard: Berlin, London, New York, Los Angeles, Tokio, Sydney. Städte lassen sich über eine Auswahlliste aller Zeitzonen hinzufügen und entfernen; die Auswahl wird im Browser gespeichert. Städtenamen erscheinen passend zur Sprache (Tokio / Tokyo).
- **Zeitzonen:**
  - 24-Stunden-Zeitstrahl von UTC−12 bis UTC+14, der zeigt, wo gerade Morgen, Tag, Abend oder Nacht ist – samt Liste bekannter Städte je Tageszeit.
  - Zeitzonen-Rechner: Datum, Uhrzeit und Ausgangszone eingeben, Ergebnis in beliebig vielen Ziel-Zeitzonen (mit Hinweis bei Zeiten, die es wegen der Zeitumstellung nicht oder doppelt gibt).
  - Liste aller UTC-Abstände von −12 bis +14 mit Beispielorten und Besonderheiten wie +5:30 (Indien), +5:45 (Nepal), +8:45 (Eucla), +12:45 (Chatham-Inseln) und +14 (Kiribati).
- **Epochalypse 2038:** Countdown bis zum 19.01.2038, 03:14:07 UTC, kurze Erklärung des Problems und runde Meilensteine (z. B. Unix-Zeit 2.000.000.000).
- **Mini-Fenster:** Button „In neuem Fenster öffnen“ zeigt Uhrzeit und Live-Unix-Zähler in einem kleinen separaten Fenster.
- **Zweisprachig:** Deutsch und Englisch, Umschalter oben rechts. Beim ersten Aufruf wird die Browsersprache verwendet, danach die gespeicherte Auswahl. Datums- und Zahlenformate passen sich der Sprache an.
- **Responsive:** funktioniert auch auf dem Handy.

## Datenschutz

- Verwendet werden **nur die Systemuhr und die Zeitzonen-Einstellung** des Geräts (über die Browser-Funktion `Intl`).
- **Keine Standortdaten:** keine Geolocation, keine IP-Ermittlung.
- **Keine Netzwerkdaten:** keine Anfragen ins Internet, keine externen Schriften oder Bibliotheken. Eine Content-Security-Policy in der Datei blockiert zusätzlich jede Netzwerkanfrage.
- Im Browser (`localStorage`) gespeichert werden nur die gewählte Sprache, die Ansicht (Einzeln/Alles), der Sommerzeit-Modus sowie die Städte der Weltuhr und die Ziel-Zeitzonen des Rechners.
- Städtenamen und Beispielorte stammen aus einer festen Liste in der Datei bzw. aus den Zeitzonendaten des Browsers – es wird nichts nachgeladen.

## Lizenz

Veröffentlicht unter der MIT-Lizenz – siehe [LICENSE](LICENSE). © 2026 schelter87

---

<a id="english"></a>

# Epochalypse (English)

Epochalypse is a small web app about Unix time, time zones, daylight saving time and the year 2038 problem. It consists of a single file (`index.html`) and runs fully offline in the browser. Just double-click the file to start it.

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
- **World clock:** cities with current time, date and difference to your own time (e.g. “+8 h”), ☀️/🌙 depending on whether it is roughly daytime (6 am–6 pm) or night there. Default: Berlin, London, New York, Los Angeles, Tokyo, Sydney. Cities can be added and removed via a list of all time zones; the selection is stored in the browser. City names follow the language (Tokio / Tokyo).
- **Time zones:**
  - 24-hour timeline from UTC−12 to UTC+14 showing where it is currently morning, day, evening or night – plus a list of well-known cities per time of day.
  - Time zone calculator: enter a date, time and source zone and get the result in any number of target time zones (with a hint for times that do not exist or occur twice because of a clock change).
  - List of all UTC offsets from −12 to +14 with example places and specials such as +5:30 (India), +5:45 (Nepal), +8:45 (Eucla), +12:45 (Chatham Islands) and +14 (Kiribati).
- **Epochalypse 2038:** countdown to 19 January 2038, 03:14:07 UTC, a short explanation of the problem and round milestones (e.g. Unix time 2,000,000,000).
- **Mini window:** the “Open in new window” button shows the time and the live Unix counter in a small separate window.
- **Bilingual:** German and English, switch in the top right corner. On the first visit the browser language is used, afterwards the saved choice. Date and number formats follow the language.
- **Responsive:** works on phones too.

## Privacy

- Only the device’s **system clock and time zone setting** are used (via the browser’s `Intl` API).
- **No location data:** no geolocation, no IP lookup.
- **No network data:** no requests to the internet, no external fonts or libraries. A Content Security Policy in the file additionally blocks every network request.
- Only the selected language, the view (Single/All), the DST mode, the world clock cities and the calculator’s target time zones are stored in the browser (`localStorage`).
- City names and example places come from a fixed list inside the file or from the browser’s time zone data – nothing is downloaded.

## License

Released under the MIT License – see [LICENSE](LICENSE). © 2026 schelter87
