# Regeln für Claude in diesem Projekt

- **Vor jedem Commit und jedem Push auf meine ausdrückliche Freigabe warten.** Nichts committen oder pushen, solange ich es nicht ausdrücklich erlaube.
- **Antworten immer auf Deutsch.**
- **Alle Texte in der App immer in beiden Sprachen pflegen** (Deutsch und Englisch, im Objekt `I18N` in `index.html`). Kein neuer Text ohne beide Übersetzungen.
- **Keine externen Anfragen, keine Standortabfragen und keine externen Bibliotheken einbauen.** Keine Geolocation, keine IP-Abfragen, keine CDNs, keine externen Schriften. Die Content-Security-Policy in `index.html` nicht lockern.
- **Google-Bestätigungsdatei `googlee1adf2e0be1d8ac4.html` nie löschen, umbenennen oder ändern.** Sie muss für immer im Hauptverzeichnis des Repos bleiben, sonst geht die Bestätigung in der Google Search Console verloren.

## Design-Entscheidungen

- **Weltuhr-Unterschiede bei manueller Sommer-/Winterzeit:** Der Unterschied („+8 Std.“) und die Hinweise „morgen“/„gestern“ beziehen sich auf die angezeigte eigene Zeit, also inklusive der manuellen Auswahl – nicht auf die reine Systemzeit. So bleibt die Weltuhr stimmig zur großen Uhr oben. (Entschieden bei Version 2.)

## Projektüberblick

- `index.html` – die komplette App (HTML, CSS, JavaScript in einer Datei, läuft offline).
- `about.html` – Seite „Über“ (FAQ, Dokumentation, Datenschutz, Lizenzen, Versionen) in drei Fassungen: Deutsch („du“), Einfache Sprache („Sie“), Englisch. Die drei Textblöcke `md-de`, `md-de-einfach`, `md-en` müssen dieselben ids in derselben Reihenfolge haben. Gleiche Content-Security-Policy wie `index.html`. Bei inhaltlichen Änderungen an der App die passenden Stellen hier mitpflegen.
- Anzeige-Einstellungen (Version 5) – ein Block zwischen `<!-- EP-DISPLAY BEGIN -->` und `<!-- EP-DISPLAY END -->`, byte-gleich in `index.html` und `about.html` (inline, weil die CSP keine Skriptdateien erlaubt). Nur in `index.html` ändern, dann `node tools/sync-display.mjs`; `--check` prüft per SHA-256. Speicher-Schlüssel `epochalypse.display`.
- `README.md` – Beschreibung, oben Deutsch, darunter Englisch.
- `LICENSE` – MIT-Lizenz.

## Tests

Tests starten Browser (Edge/Chromium) nur mit einem absoluten Profil- bzw. Datenordner im Scratchpad (`--user-data-dir`). Den Pfad vor jedem Start und vor jedem Löschen prüfen (absolut, im Scratchpad), sonst Abbruch. Nach dem Start prüfen, dass wirklich der Testordner benutzt wird, sonst Abbruch. Niemals das echte Edge-Profil verwenden. Hilfsskripte dürfen keine Testskripte starten, sondern nur Daten importieren.

Das echte Edge-Profil nur darauf prüfen, ob im Testzeitraum eine Datei geändert wurde, nicht auf Ordner-Zeitstempel: Windows startet Edge im Hintergrund (Startup-Boost), das schreibt das Profil selbst. Keinen fremden Prozess beenden.

## Fehlgeschlagene Tests

Schlägt ein Test fehl, sofort STOPP: nicht committen, nicht pushen, dem Nutzer berichten und auf seine Freigabe warten. Das gilt auch, wenn die Ursache vermutlich im Testskript liegt. Testerwartungen nicht eigenmächtig anpassen und dann weitermachen. Eine vorab erteilte Freigabe für Commit und Push („nur wenn alle Tests grün sind“) gilt dann nicht mehr.
