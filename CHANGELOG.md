# Änderungen · DEJA VU Aarau Neon

Die Form folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/). Die neuste Version steht zuoberst.

## R41.1 · 2026-12-31 · Erste Ausgabe in diesem Repository

### Geändert

- Titel, Dateiname und Startmenü nennen R41.1. Der Titel heisst jetzt «Déjà Vu Aarau Neon» statt «Déjà Vu Aareplay».
- Das Titelbild zeigt das neue Logo «AARAU NEON». Die klassische Stadt behält ihr eigenes.
- Nasser Boden mit Neonlicht, Räume hinter den Scheiben, weiche Schattenkanten und ein gemeinsamer Dunst für Stadt und Bäume.
- Hinweise stehen unten über der Aktionszeile, auf Telefonen im Hochformat oben unter der Anzeige. Sie verdecken nicht mehr die Bildmitte.
- Wer beim Klettern zu früh springt, erfährt, dass der Sprung erst an der Dachkante wirkt.
- Fenster haben eine feste Leiste mit einem Knopf zum Schliessen. Er bleibt auch auf kleinen Telefonen sichtbar.
- Die Hinweise zum Speichern passen dazu, ob das Spiel als Datei oder über eine Webadresse läuft.
- Die Spieldatei trägt den Urheberhinweis und eine Beschreibung im Kopf. Die Info in der klassischen Stadt verweist auf die Bedingungen dieses Repositorys und nennt Musik und Geodaten.

### Behoben

- Ohne WebGL 2 startete das Spiel mit falschen Farben. Jetzt erklärt eine Meldung, was fehlt.
- Blieb der Rechner kurz stehen, zählte die Pause voll als Laufzeit. Jetzt hält der Lauf nach einem solchen Sprung an.
- Auf den Dachlinien setzt die Streife den Lauf wirklich zurück.

### Schneller

- Verdeckte Teile der Stadt werden seltener gezeichnet, und die Bildgrösse springt an der Leistungsgrenze nicht mehr hin und her.
- Die Anzeige schreibt nur noch, wenn sich etwas geändert hat, und feste Teile der Stadt werden nicht mehr in jedem Bild neu berechnet.
- Die Kartendaten werden beim Start schneller entpackt.
- Das Spiel beginnt nach der halben Datei. Die Musik lädt im Hintergrund nach.

### Entwicklung

- Der Bau läuft aus jedem Ordner und auf Windows und Linux mit gleichem Ergebnis. Jede Ersetzung in der Grundlage R25 wird gezählt, eine verrutschte Stelle bricht den Bau ab.
- Neu sind ein Prüfwerkzeug, Browsertests, Spieltests und die Prüfung auf GitHub.

## R41 · 2026-12-31 · Sechs Dachlinien

Stand der Lieferung, SHA-256 `77cbc9c01f8445d97d79cb3fce242a19f277e8559214387119eee0bf429b7ef3`.

### Neu

- Vier weitere Dachlinien: Gleiswind, Uferband, Lichtsteg und Giebelgrat. Zusammen mit Giebelkette und Hoflinie sind es 18 Sprünge.
- Dachzeiten lassen sich getrennt sichern und laden, mit oder ohne Echo.
- Das Ergebnis zeigt die Dauer jedes Abschnitts, den Abstand zur Bestzeit und wo du am meisten Zeit verloren hast.
- Absprung und Ziel haben eigene Zeichen, Pfeil und Kreuz, und sind nicht mehr nur an der Farbe zu erkennen.
