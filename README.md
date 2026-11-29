# Epochalypse

**Deutsch** · [English](#english)

Epochalypse ist eine kleine Web-App rund um Unix-Zeit, Zeitzonen, Sommerzeit und das Jahr-2038-Problem. Sie besteht aus einer einzigen Datei (`index.html`) und läuft komplett offline im Browser. Zum Starten die Datei einfach doppelklicken.

## Funktionen

- **Live-Anzeige:** aktuelle Uhrzeit des Geräts, Zeitzone (z. B. `Europe/Berlin`), UTC-Abstand, Sommer-/Winterzeit-Status, Unix-Zeit im Sekundentakt (dezimal, hexadezimal, binär) sowie Datum und Uhrzeit in UTC.
- **Sommer-/Winterzeit:** Modus „Automatisch“, „Sommerzeit“ oder „Winterzeit / Normalzeit“. Automatisch wird aus der System-Zeitzone ermittelt, ob es dort eine Zeitumstellung gibt, ob gerade Sommerzeit gilt und wann die nächsten Umstellungen sind (in beide Richtungen). Eine manuelle Auswahl wird deutlich als Abweichung von der Systemzeit gekennzeichnet. Dazu gibt es eine aufklappbare Übersicht, wo Sommerzeit gilt.
- **Umrechner:** Datum mit Uhrzeit, Unix-Sekunden, Unix-Millisekunden, Hex- oder Binärwert eingeben und in alle anderen Formate umrechnen (Unix-Sekunden, Millisekunden, Hex, Binär, Datum lokal, UTC, ISO 8601). Mit Hinweisen auf nicht existierende oder doppelte Ortszeiten bei Zeitumstellungen.
- **Epochalypse 2038:** Countdown bis zum 19.01.2038, 03:14:07 UTC, kurze Erklärung des Problems und runde Meilensteine (z. B. Unix-Zeit 2.000.000.000).
- **Mini-Fenster:** Button „In neuem Fenster öffnen“ zeigt Uhrzeit und Live-Unix-Zähler in einem kleinen separaten Fenster.
- **Zweisprachig:** Deutsch und Englisch, Umschalter oben rechts. Beim ersten Aufruf wird die Browsersprache verwendet, danach die gespeicherte Auswahl. Datums- und Zahlenformate passen sich der Sprache an.
- **Responsive:** funktioniert auch auf dem Handy.

## Datenschutz

- Verwendet werden **nur die Systemuhr und die Zeitzonen-Einstellung** des Geräts (über die Browser-Funktion `Intl`).
- **Keine Standortdaten:** keine Geolocation, keine IP-Ermittlung.
- **Keine Netzwerkdaten:** keine Anfragen ins Internet, keine externen Schriften oder Bibliotheken. Eine Content-Security-Policy in der Datei blockiert zusätzlich jede Netzwerkanfrage.
- Im Browser (`localStorage`) gespeichert werden nur die gewählte Sprache und der Sommerzeit-Modus.

---

<a id="english"></a>

# Epochalypse (English)

Epochalypse is a small web app about Unix time, time zones, daylight saving time and the year 2038 problem. It consists of a single file (`index.html`) and runs fully offline in the browser. Just double-click the file to start it.

## Features

- **Live display:** the device’s current time, time zone (e.g. `Europe/Berlin`), UTC offset, summer/winter time status, Unix time ticking every second (decimal, hexadecimal, binary) and the date and time in UTC.
- **Daylight saving time:** “Automatic”, “Summer time” or “Winter time / standard time” mode. In automatic mode the app determines from the system time zone whether DST exists there, whether it is currently active and when the next clock changes happen (in both directions). A manual selection is clearly marked as differing from the system time. An expandable overview shows where DST is observed.
- **Converter:** enter a date and time, Unix seconds, Unix milliseconds, a hex or a binary value and convert it into all other formats (Unix seconds, milliseconds, hex, binary, local date, UTC, ISO 8601). Includes hints for local times that do not exist or occur twice because of a clock change.
- **Epochalypse 2038:** countdown to 19 January 2038, 03:14:07 UTC, a short explanation of the problem and round milestones (e.g. Unix time 2,000,000,000).
- **Mini window:** the “Open in new window” button shows the time and the live Unix counter in a small separate window.
- **Bilingual:** German and English, switch in the top right corner. On the first visit the browser language is used, afterwards the saved choice. Date and number formats follow the language.
- **Responsive:** works on phones too.

## Privacy

- Only the device’s **system clock and time zone setting** are used (via the browser’s `Intl` API).
- **No location data:** no geolocation, no IP lookup.
- **No network data:** no requests to the internet, no external fonts or libraries. A Content Security Policy in the file additionally blocks every network request.
- Only the selected language and DST mode are stored in the browser (`localStorage`).
