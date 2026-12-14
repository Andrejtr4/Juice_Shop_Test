# Vorbereitung vor der Lehrveranstaltung am 17.12.2026
Ein lauffähiger Laptop je Gruppe reicht. Bitte nicht erst in der Vorlesung installieren.

1. Node.js (22 LTS oder kompatible neuere LTS-Version) und VS Code installieren. KI-Zugang sicherstellen.
2. GitHub-Repository Juice_Shop_Testing öffnen. Code → Download ZIP. Entpacken, Projektordner in VS Code öffnen.
3. Terminal → New Terminal. Mit `ls` (macOS) bzw. `dir` (Windows) prüfen, dass package.json vorhanden ist.
4. `node -v` und `npm -v` ausführen.
5. `npm ci` (wenn package-lock.json vorhanden), sonst `npm install`.
6. `npm run setup` (Chromium installieren).
7. `npm run examples` – erwartet: 3 passed.
8. `npm run report` – Bericht im Browser; Terminal mit Ctrl+C beenden.

Bei Problemen (Proxy, Firmenlaptop, fehlende Rechte, Browser-Download) frühzeitig Kursleitung informieren. Keine Unternehmensschutzmaßnahmen umgehen. Am Kurstag einen funktionsfähigen Laptop pro Gruppe mitbringen. Die Testdateien bleiben lokal; kein Push nötig.

Referenz: https://andrejtr4.github.io/Test_Website/reference/
