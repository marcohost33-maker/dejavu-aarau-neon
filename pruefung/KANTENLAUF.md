# Kantenlauf · Messwerte R60

Gerechnet im Spielmodell, 120 Schritte je Spielsekunde. Gelaufen ist ein Testprogramm, kein Mensch. Es kennt den Weg, drückt aber dieselben Eingaben wie eine Person: Stick, Sprint, Sprung und Griff.

## Linien

| Linie | Dächer | Luftlinie | Höhe der Dächer über Boden | Grundzeit | Gold | Silber | Bronze |
|---|---:|---:|---|---:|---:|---:|---:|
| Gartensprung | 7 | 135 m | 2,1 bis 8,8 m | 17,1 s | 21 s | 29 s | 44 s |
| Garagenband | 8 | 106 m | 1,9 bis 8,2 m | 14,2 s | 18 s | 24 s | 37 s |
| Dachreihe | 8 | 140 m | 2,4 bis 6,9 m | 17,8 s | 22 s | 30 s | 46 s |
| Stufenhof | 8 | 136 m | 2,1 bis 5,4 m | 19,5 s | 24 s | 33 s | 51 s |
| Gassenwurf | 8 | 166 m | 5,1 bis 15,0 m | 27,2 s | 34 s | 46 s | 71 s |
| Nordlicht | 8 | 158 m | 1,9 bis 9,0 m | 20,3 s | 25 s | 35 s | 53 s |

Die Grundzeit ist eine schnelle Runde des Testprogramms ohne Sturz. Gold ist das 1,25-Fache, Silber das 1,7-Fache und Bronze das 2,6-Fache, gerundet auf ganze Sekunden. Ob das für Menschen passt, zeigt erst der Versuch mit Menschen.

## Spielraum je Dach

Jeder Übergang wurde mit 25 Varianten gerechnet: fünf Laufrichtungen bis etwa 11° neben dem Ziel, je fünf Absprungpunkte zwischen 0,3 und 2,3 m vor der Kante.

| Linie | Übergänge | davon mit 25 von 25 | schwächster Übergang |
|---|---:|---:|---|
| Gartensprung | 6 | 6 | – |
| Garagenband | 7 | 7 | – |
| Dachreihe | 7 | 7 | – |
| Stufenhof | 7 | 6 | Dach 4: 17 von 25 |
| Gassenwurf | 7 | 5 | Dach 2: 23 von 25 |
| Nordlicht | 7 | 6 | Dach 3: 19 von 25 |

Ein Fehlversuch endet am Boden oder an der Wand. Von dort führen Kante, Leiter oder die Rückkehr aufs letzte Dach weiter.

## Mit echten Eingaben

Hier drückt der Test echte Tasten, tippt mit zwei Fingern und bewegt einen nachgestellten Controller. Bildrate und Bildschirm sind simuliert, ein echtes Gerät war nicht dabei.

| Eingabe | Linie | Zeit | Rückkehr aufs letzte Dach | Medaille |
|---|---|---:|---:|---|
| Tastatur | Gartensprung | 16,5 s | 0 | Gold |
| Controller | Garagenband | 14,0 s | 0 | Gold |
| Finger | Dachreihe | 21,5 s | 1 | Gold |

## Wiederholen

`node tests/spiel/lauf.test.mjs` läuft alle Linien und prüft Uhr, Rückkehr, Pause, Bestzeit, Echo, eigene Linie, Code, Spielstand und Bericht. `node tests/spiel/geraete.test.mjs` spielt eine Linie mit Tasten, Fingern und Controller.

Dächer und Gassen beschreiben das Spiel, nicht echte Gebäude.
