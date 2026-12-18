# Direktstimme

Ein statischer Prototyp für ein nicht offizielles, unabhängiges Beteiligungsportal für politische Sachfragen in Österreich.

## Enthaltene Seiten

- `index.html` – Landingpage mit Positionierung und aktuellen Themen
- `abstimmung.html` – Abstimmungsseite mit Pro/Contra und Ergebnisanzeige
- `vorschlagen.html` – Formular für Themenvorschläge
- `impressum.html` – Projekt, Methodik und vorläufige rechtliche Hinweise
- `styles.css` – Design
- `app.js` – Navigation, Filter, Abstimmung und Themenentwürfe
- `themen.js` – Fragen, Quellen, Entscheidungen und Demo-Zahlen

## Starten

Statische Dateien ohne Build. Für die lokale Vorschau im Projektordner `python3 -m http.server 8000 --bind 127.0.0.1` starten und `http://127.0.0.1:8000/` öffnen. Alle internen Pfade sind relativ.

## Wichtig

Die Demo nutzt `sessionStorage` pro Tab. Es gibt keine zentrale Auszählung. Themenentwürfe werden lokal erstellt und nicht versendet.
Für eine echte Veröffentlichung müssen Datenschutz, Impressum, Einwilligung und Verarbeitung politischer Meinungsdaten rechtlich geprüft werden.
