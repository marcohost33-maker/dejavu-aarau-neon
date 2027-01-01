# Linie des Tages · Messwerte R61

Gerechnet im Spielmodell, 120 Schritte je Spielsekunde. Gelaufen ist ein Testprogramm, kein Mensch.

## Warum ein fester Vorrat

Viele Spiele würfeln die Aufgabe des Tages auf dem Gerät aus, mit dem Datum als Startzahl. Hier wäre das unsicher: Sinus und Kosinus dürfen sich zwischen Browsern in der letzten Stelle unterscheiden, und ein Gerät könnte so eine andere oder eine unschaffbare Linie bekommen. Deshalb stehen 364 fertige Linien in der Datei. Das Datum wählt nur aus, nach der Uhr des Geräts und ohne Netz.

## Auswahl

1. Im vermessenen Dachnetz entstanden 5937 Wege. Für 3023 davon kam eine zweite Startart dazu, gleich auf dem ersten Dach.
2. Gerechnet wurden 7232 Linien mit genau den Werten, die der Kurzcode hält, jede mit bis zu acht Läuferarten: gerade oder etwa 5° daneben, früher oder später Absprung, mit oder ohne Zwischenhalt auf der Dachmitte. Wer einmal stürzte, schied aus.
3. Der erste Aufstieg darf höchstens 28 % der Zeit kosten. Sonst wäre eine leichte Linie vor allem eine Leiter.
4. Aus den übrigen Linien wurden 364 möglichst verschiedene gewählt. Zwei Linien teilen höchstens vier Übergänge, kein Übergang kommt mehr als 16-mal vor.

| Wochentag | Dächer | Zeit des Testprogramms, Mitte | von | bis |
|---|---:|---:|---:|---:|
| Montag | 5 bis 7 | 10,5 s | 9,0 s | 14,5 s |
| Dienstag | 5 bis 6 | 12,6 s | 9,2 s | 20,4 s |
| Mittwoch | 5 bis 8 | 13,2 s | 9,2 s | 23,2 s |
| Donnerstag | 5 bis 8 | 14,8 s | 9,2 s | 22,8 s |
| Freitag | 5 bis 8 | 16,7 s | 9,2 s | 24,0 s |
| Samstag | 6 bis 9 | 18,7 s | 11,6 s | 26,9 s |
| Sonntag | 6 bis 10 | 21,0 s | 14,9 s | 29,4 s |

Zusammen sind es 492 verschiedene Übergänge auf 206 Dächern. 182 Linien beginnen am Boden, 182 auf einem Dach. Die Schwierigkeit ist eine Formel aus Griffen, Weiten, Höhen, Drehungen und Spielraum. Ob sie dem Gefühl von Menschen entspricht, ist offen.

Gold ist das 1,25-Fache der Grundzeit, Silber das 1,7-Fache, Bronze das 2,6-Fache, wie im [Kantenlauf](KANTENLAUF.md).

## Gleich in jedem Browser

Jede Linie läuft in zwei Läuferarten, zusammen 728 Läufe. In Chromium, Firefox und WebKitGTK stimmen alle auf die Millisekunde überein, geprüft unter Linux auf einem x86-Prozessor. Auf iPhones und ARM-Geräten ist das noch nicht gemessen. Eine kleine Abweichung wäre dort kein Fehler, solange die Linie zu schaffen ist.

Die Zeiten stehen in `tests/spiel/tageslinien.json`. Ändert sich später die Physik, schlägt der Test an.

## Datum

Es zählt der Kalendertag am Ort des Geräts. Geprüft sind 800 Tage in Zürich, Los Angeles, Auckland und Kathmandu, samt Wechsel von Sommer- und Winterzeit: den ganzen Tag dieselbe Linie, um Mitternacht die nächste. Ein Lauf, der vor Mitternacht beginnt, zählt für seinen Tag.

## Was gespeichert wird

Je Tag eine Zeit pro Dach, höchstens 120 Tage. Das Echo gibt es nur für die zuletzt verbesserte Tageslinie, damit der Speicher klein bleibt. In der Spielstanddatei stehen die letzten 35 gelaufenen Tage.

## Wiederholen

`node tests/spiel/tageslinie.test.mjs` prüft Vorrat, Datum, Kalender, Teilen und Spielstand und läuft alle 364 Linien. `tests/andere.test.mjs` läuft sie in Firefox und WebKit.

Dächer und Gassen beschreiben das Spiel, nicht echte Gebäude.
