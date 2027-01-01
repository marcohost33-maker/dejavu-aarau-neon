# Kantengriff · Messwerte R59

Gerechnet im Spielmodell, 120 Schritte je Spielsekunde. Es sind Versuche eines Testprogramms, keine Werte von Menschen und keine Gerätewerte.

## Sprung an eine Dachkante

900 zufällige Dachkanten in der ganzen Stadt. Je Kante ein Anlauf von 3,4 m, Sprint und ein Sprung, der Stick bleibt vorwärts. Die Anlaufwinkel sind zufällig, auch schräge. Beide Fassungen starten an denselben Punkten. Ein Versuch zählt, wenn die Figur innert 3,5 Spielsekunden auf dem Dach steht.

| Höhe der Kante | Versuche | R58 oben | R59 oben |
|---|---:|---:|---:|
| 1,2 bis 1,9 m | 57 | 42 | 49 |
| 1,9 bis 2,5 m | 240 | 44 | 221 |
| 2,5 bis 3,1 m | 327 | 2 | 291 |
| 3,1 bis 3,8 m | 276 | 2 | 184 |
| **Alle** | **900** | **90** | **745** |

Dieselben 900 Kanten ohne Sprint: an die Wand gehen, 1,25 Sekunden nach dem Start springen, vorwärts halten. Das gelingt in R58 72-mal und in R59 638-mal.

Nicht jede Kante lässt sich greifen. Fehlversuche bleiben vor allem über 3,1 m, bei sehr schrägem Anlauf und unter tiefen Vordächern, wo die Kante zu weit hinter der Figur liegt.

## Erreichbare Dächer

| | R58 | R59 |
|---|---:|---:|
| Aufstiege | 550 | 735 |
| Dächer von 1001 | 650 | 983 |
| Dachfläche von 248 079 m² | 174 364 m² | 245 611 m² |

Gezählt sind Aufstiege, Sprünge direkt an der Wand und Kantengriffe ab dem Bahnhofplatz. Weite Sprünge über Gassen fehlen in dieser Rechnung, die Zahlen sind deshalb Untergrenzen.

## Griffrhythmus

Mittleres Steigtempo am selben Fallrohr über 5 Spielsekunden.

| Eingabe | R58 | R59 |
|---|---:|---:|
| ohne Schub | 1,04 m/s | 1,04 m/s |
| dauernd drücken | 2,07 m/s | 2,31 m/s |
| im Takt | 2,07 m/s | 2,59 m/s |

## Wiederholen

`node tests/spiel/kante.test.mjs` prüft Griff, Hangeln um die Ecke, Loslassen, Kantenschule, alle 185 neuen Aufstiege hoch und hinunter, den Griffrhythmus und das Gelände. Die Zahlen der Tabellen stammen aus eigenen Messläufen und sind nicht Teil des Tests.

Dächer und Kanten beschreiben das Spiel, nicht echte Gebäude.
