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
- `README.md` – Beschreibung, oben Deutsch, darunter Englisch.
- `LICENSE` – MIT-Lizenz.
