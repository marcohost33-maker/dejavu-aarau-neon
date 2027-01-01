# Kantengriff · Messwerte R59.1

Gerechnet im Spielmodell, 120 Schritte je Spielsekunde. Es sind Versuche eines Testprogramms, keine Werte von Menschen und keine Gerätewerte.

## Sprung an eine Dachkante

900 zufällige Dachkanten in der ganzen Stadt. Je Kante ein Anlauf von 3,4 m, Sprint und ein Sprung, der Stick bleibt vorwärts. Die Anlaufwinkel sind zufällig, auch schräge. Beide Fassungen starten an denselben Punkten. Ein Versuch zählt, wenn die Figur innert 3,5 Spielsekunden auf dem Dach steht.

| Höhe der Kante | Versuche | R58 oben | R59 oben | R59.1 oben |
|---|---:|---:|---:|---:|
| 1,2 bis 1,9 m | 57 | 42 | 49 | 51 |
| 1,9 bis 2,5 m | 240 | 44 | 221 | 230 |
| 2,5 bis 3,1 m | 327 | 2 | 291 | 311 |
| 3,1 bis 3,8 m | 276 | 2 | 184 | 204 |
| **Alle** | **900** | **90** | **745** | **796** |

Dieselben 900 Kanten ohne Sprint: an die Wand gehen, 1,25 Sekunden nach dem Start springen, vorwärts halten. Das gelingt in R58 72-mal, in R59 638-mal und in R59.1 690-mal.

Woran die 104 Fehlversuche mit Sprint in R59.1 liegen:

| Ursache | Versuche |
|---|---:|
| Kante liegt unter einem tiefen Vordach mehr als eine Armlänge entfernt | 49 |
| Kante zu hoch, auch im Sprung | 30 |
| Anlauf fast parallel zur Wand | 15 |
| keine Kante in der Nähe, weil die Figur an der Wand entlang weiterlief | 8 |
| oben kein Platz zum Stehen | 2 |

Ein Griff wäre in den meisten dieser Fälle ein Sprung durch das Dach oder durch die Wand.

## Spielraum beim Absprung

Ein Mensch trifft den Absprung nicht genau. Deshalb rechnet der Test die Sprungübungen der Kantenschule mit frühem und spätem Absprung und mit bis zu 15° schrägem Anlauf. In R59 gelangen bei «Mit Anlauf» 6 von 15 Varianten, in R59.1 alle 15. Bei «Erster Griff» sind es 12 von 12, bei «Dach zu Dach» 9 von 9.

## Erreichbare Dächer

| | R58 | R59.1 |
|---|---:|---:|
| Aufstiege | 550 | 735 |
| Dächer von 1001 | 650 | 983 |
| Dachfläche von 248 079 m² | 174 364 m² | 245 611 m² |

Gezählt sind Aufstiege, Sprünge direkt an der Wand und Kantengriffe ab dem Bahnhofplatz. Weite Sprünge über Gassen fehlen in dieser Rechnung, die Zahlen sind deshalb Untergrenzen.

## Griffrhythmus

Mittleres Steigtempo am selben Fallrohr über 5 Spielsekunden.

| Eingabe | R58 | R59.1 |
|---|---:|---:|
| ohne Schub | 1,04 m/s | 1,04 m/s |
| dauernd drücken | 2,07 m/s | 2,31 m/s |
| gedrückt halten | 1,19 m/s | 2,07 m/s |
| im Takt | 2,07 m/s | 2,59 m/s |

## Wiederholen

`node tests/spiel/kante.test.mjs` prüft Griff, Hangeln um die Ecke, Loslassen, Kantenschule, alle 185 neuen Aufstiege hoch und hinunter, den Griffrhythmus und das Gelände. `node tests/spiel/geraete.test.mjs` spielt die Kantenschule mit echten Tasten, Fingern und einem nachgestellten Controller durch. Die Zahlen der Tabellen stammen aus eigenen Messläufen und sind nicht Teil des Tests.

Dächer und Kanten beschreiben das Spiel, nicht echte Gebäude.
