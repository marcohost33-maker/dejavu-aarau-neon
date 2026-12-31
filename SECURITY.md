# Sicherheit

DEJA VU Aarau Neon ist eine einzelne HTML-Datei ohne Server. Die Sicherheitsrichtlinie in der Datei erlaubt nur das eigene, per Prüfsumme festgelegte Skript und keine Abrufe aus dem Netz. `tools/pruefen.mjs` und die Browsertests kontrollieren das bei jeder Änderung.

Daten von aussen kommen nur über Dateien, die du selbst auswählst (Spielstand, Atelier, Dachzeiten), und über den Speicher des Browsers.

Unterstützt wird die neuste Version, die im [README](README.md) zuoberst steht.

Wenn du eine Sicherheitslücke findest, melde sie bitte **nicht** in einem öffentlichen Issue, sondern über
**[Private vulnerability reporting](https://github.com/marcohost33-maker/dejavu-aarau-neon/security/advisories/new)**.
Wir antworten so bald wie möglich. Dafür darfst du die Datei auf deinem eigenen Gerät untersuchen.
