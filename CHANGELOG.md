# Änderungen · DEJA VU Aarau Neon

Die Form folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/). Die neuste Version steht zuoberst.

## R61 · 2027-01-01 · Linie des Tages

### Neu

- **Linie des Tages** im Kantenlauf: jeden Tag eine andere Linie, für alle dieselbe, montags leicht, sonntags knifflig. 364 geprüfte Linien liegen in der Datei, das Datum des Geräts wählt aus. Nach 52 Wochen beginnt die Reihe von vorn.
- **Kalender** mit der laufenden Woche und den drei davor. Verpasste Tage bleiben so lange offen. Es gibt keine Serien und keine Erinnerungen.
- **Ergebnis teilen:** Datum, Zeit, Medaille und Code als Text. Auf dem Telefon öffnet sich das Teilen des Geräts, sonst wird kopiert. Das Spiel sendet nichts von selbst.
- **Code eingeben → Laufen:** Eine geteilte Linie lässt sich laufen, ohne dass sie die eigene ersetzt. Der ganze geteilte Text darf ins Feld.
- Im Kalender folgen Pfeiltasten und Steuerkreuz den Tagen und Wochen.
- Die Spielstanddatei enthält auch die Zeiten der letzten 35 gelaufenen Tage. Ältere Dateien gelten weiter.

### Behoben

- **Zwei offene Tabs:** Ein älterer Tab überschreibt beim Weiterspielen keine Bestzeiten, Dächer und Übungen mehr, die inzwischen in einem anderen dazugekommen sind.

### Geprüft

- Alle 364 Linien laufen in Chromium, Firefox und WebKit ohne Sturz und auf die Millisekunde gleich.
- Dachlinien, Zeitläufe, Dachtraining, Farbauftrag, Fassadenrunde und Höhenrunde rechnen wie in R58.

## R60 · 2027-01-01 · Kantenlauf

### Neu

- **Kantenlauf:** sechs Linien über je sieben oder acht Dächer. Die Reihenfolge ist fest, der Weg frei. Die Uhr läuft ab der ersten Bewegung, es gibt Gold, Silber und Bronze und ein Echo der Bestzeit.
- **Zurück aufs letzte Dach** mit **R** oder **Aktion**. Das kostet 2 Sekunden, der Lauf geht weiter.
- **Eigene Linie:** Dächer der Reihe nach berühren, speichern und als kurzen Code weitergeben. Der Code enthält nur Orte im Spiel, keine Zeiten und keinen Namen.
- **Blick zum nächsten Dach** mit **F**, dem rechten Stick oder einer Berührung der Anzeige. Das geht jetzt auch in der Kantenschule.
- **Gerätetest → Bericht** fasst die Messungen als Text zum Kopieren zusammen, ohne Gerätenamen und ohne Standort. Das Spiel sendet nichts.
- Die Spielstanddatei enthält jetzt auch Kantenschule, entdeckte Dächer, Zeiten im Kantenlauf und die eigene Linie. Beim Einlesen gewinnt die bessere Zeit. Ältere Dateien gelten weiter.

### Behoben

- **Telefon:** Solange ein Daumen den Stick hielt, reagierten Pause, Karte, Flug und die Anzeige nicht auf den zweiten Finger.

### Geprüft

- Sprungtraining im Dauerlauf: 300 Versuche mit Ergebnisfenster hinterlassen nach der Speicherbereinigung keine zusätzlichen Seitenteile. Der Zuwachs aus dem Langtest war Abfall, kein Leck.
- Dachlinien, Zeitläufe, Dachtraining, Farbauftrag, Fassadenrunde und Höhenrunde rechnen wie in R58.

## R59.1 · 2027-01-01 · Auch schräg, spät und mit jedem Gerät

### Verbessert

- **Schräger Anlauf:** Wer die Laufrichtung nach dem Griff hält, zieht sich hoch. Bisher hangelte Déjà Vu dann manchmal seitwärts davon.
- **Unter dem Dachrand:** Liegt die Kante bis zu einer Armlänge seitlich hinter dem Kopf, greift er sie jetzt auch. Im Messlauf gelingen 796 statt 745 von 900 Sprüngen, keiner ist schlechter geworden.
- **Controller:** Die Hinweise nennen die Tasten des Controllers, sobald einer benutzt wird. Xbox, PlayStation und Nintendo haben eigene Zeichen. Bisher stand dort immer die Tastatur.
- **Halten statt Hämmern:** An der Wand wiederholt gehaltener Sprung den Schub, ohne Taktbonus.

### Behoben

- Die Übung «Mit Anlauf» der Kantenschule stand an einem offenen Vordach. Wer spät absprang, lief darunter hindurch. Sie steht jetzt an einer geschlossenen Hauswand.
- Auf dem Telefon nennen die Hinweise beim Hängen die Knöpfe so, wie sie angeschrieben sind: «Hoch» und «Lösen».

## R59 · 2027-01-01 · Jede Dachkante ist ein Griff

Diese Ausgabe enthält auch alles, was seit R41.3 in den nicht veröffentlichten Ständen R42 bis R58 dazukam.

### Neu

- **Kantengriff:** Reicht ein Sprung nicht ganz aufs Dach, greift Déjà Vu die Kante. Mit Griffhilfe geschieht das von selbst, sobald du vorwärts drückst, sonst mit **V** oder **Klettern**. Er hangelt dem Dachrand entlang und um Hausecken, zieht sich hoch, lässt los oder stösst sich ab, auf Wunsch schräg.
- **Ablassen:** An einer freien Dachkante hängt dich **V** über den Rand.
- **Übergang:** Von der Leiter oben seitlich auf die Dachkante und von der Kante wieder an eine Leiter.
- **Kantenschule** mit sechs Übungen an festen Orten in der Stadt. Der Fortschritt bleibt gespeichert.
- **185 neue Aufstiege** an Häusern, die bisher kaum oder gar nicht erreichbar waren.
- **Griffrhythmus:** Ein Schub im richtigen Moment nach dem letzten trägt weiter, bis zu dreimal gesteigert.
- **Dachbuch:** Betretene Dächer sind auf der Karte mint eingefärbt und bleiben gespeichert.
- Ist eine Kante zu hoch, nennt das Spiel den nächsten Aufstieg mit Entfernung und Richtung.
- Aus R42 bis R58: Fassaden mit Leitern, Rohren, Simsen und Balkonen, Hangeln am Balkon, Fassadenrunde, Höhenrunde und Sprungtraining mit 18 Sprüngen, auch mit Anlauf.

### Behoben

- Wer gegen eine steile Böschung sprang, tauchte ins Gelände ein und erschien danach bis zu 4,7 m weiter oben.
- In einzelnen Lücken des Gebäudeplans blieb Déjà Vu stecken.
- Fehlt WebGL 2, nennt die Meldung wieder den Grund. Seit einem der Zwischenstände stand dort nur «3D-Start fehlgeschlagen».
- In den Dachlinien sagt die Aktionszeile beim Aufstieg wieder, wann der Sprung wirkt.
- Ein zu früher Schub an der Wand ging stillschweigend verloren. Jetzt folgt er, sobald die Hände frei sind.

### Unverändert

- Dachlinien, Zeitläufe, Dachtraining, Farbauftrag, Fassadenrunde und Höhenrunde verwenden weder Kantengriff noch neue Aufstiege. 28 Läufe mit gleichen Zufallseingaben ergaben in R58 und R59 in jedem Schritt dieselbe Bewegung.

## R41.3 · 2026-12-31 · Déjà Vu bleibt nirgends mehr stecken

### Behoben

- Wer von einer Bank, einem Busdach oder einer Hauskante rutschte, konnte daneben festsitzen. Laufen half dann in keine Richtung, nur Klettern mit **V** oder Zurücksetzen mit **R**. Jetzt gleitet Déjà Vu an den nächsten freien Platz.
- Am Hang liegen einzelne Dächer auf Strassenhöhe. Dort lief Déjà Vu bis zu den Knien im Dach und konnte im Haus stecken bleiben. Diese Dächer tragen jetzt.

### Geprüft

- Dauerlauf im Zeitraffer: Nach 64 Spielminuten wächst der Speicher nicht mehr.
- Nimmt das System die Grafik weg und gibt sie zurück, ist das Bild danach Punkt für Punkt gleich.
- 16'500 zufällige Bedienschritte durch Menüs, Karte, Radio, Sprühen, Flug und Mitfahren ergaben keinen Skriptfehler.

## R41.2 · 2026-12-31 · Ruhiges Bild und Umsehen ohne Maus

### Neu

- Umsehen geht mit Tasten: Komma und Punkt drehen die Kamera, Bild auf und Bild ab neigen sie. Zu Fuss und im Flug.

### Geändert

- Auf dem Telefon im Hochformat steht die Aktionszeile zwischen den Daumen über **Sprung**. Vorher verdeckte sie die Bahnhofsuhr.
- Leute und Autos in der Ferne wachsen aus dem Dunst heraus oder verschwinden darin, statt aufzutauchen.
- Die Fusszeile im Startmenü nennt nur noch die Geodaten. Die alte Angabe «Aarau Real R10» sah aus wie eine Version des Spiels.
- Die Tabelle zur Steuerung nennt jetzt für jede Funktion den Weg auf Tastatur, Controller und Telefon.

### Behoben

- Ferne Häuser und Hügel verschwanden vor dem Himmel, obwohl man sie noch sehen konnte. Der Dunst nimmt jetzt überall die Farbe des Himmels dahinter an.
- Vom Bahnhofplatz aus fehlten die Gleise und Tunnelportale neben dem Bahnhof.
- Hausecken, Rasenkanten und Strassenlinien flackerten in der Ferne, besonders vom Dach und im Flug.
- Fuhr ein Bus oder Auto durch die Kamera, füllte seine Farbe das ganze Bild.
- An Hauskanten und Bäumen sassen einzelne schwarze Punkte. Sie kamen von einer Division durch null bei hauchdünnen Dreiecken.

### Schneller

- Der nasse Boden holt seine Karten gleichzeitig statt nacheinander. Der Rechenaufwand auf Intel-Grafik sinkt laut Übersetzer leicht, auf einem echten Gerät gemessen ist das nicht.

### Entwicklung

- Die Spieldatei wird jetzt auch in echtem Firefox und in WebKit geprüft (`tests/andere.test.mjs`).
- Neue Tests vergleichen das Bild an festen Stellen mit und ohne Auslassen von Teilen, suchen Flackern in der Ferne und ungültige Rechenwerte und tippen auf dem Telefon jede Funktion an.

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
