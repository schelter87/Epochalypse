# Regeln für Claude in diesem Projekt

- **Vor jedem Commit und jedem Push auf meine ausdrückliche Freigabe warten.** Nichts committen oder pushen, solange ich es nicht ausdrücklich erlaube.
- **Antworten immer auf Deutsch.**
- **Alle Texte in der App immer in beiden Sprachen pflegen** (Deutsch und Englisch, im Objekt `I18N` in `index.html`). Kein neuer Text ohne beide Übersetzungen.
- **Keine externen Anfragen, keine Standortabfragen und keine externen Bibliotheken einbauen.** Keine Geolocation, keine IP-Abfragen, keine CDNs, keine externen Schriften. Die Content-Security-Policy in `index.html` nicht lockern.

## Projektüberblick

- `index.html` – die komplette App (HTML, CSS, JavaScript in einer Datei, läuft offline).
- `README.md` – Beschreibung, oben Deutsch, darunter Englisch.
