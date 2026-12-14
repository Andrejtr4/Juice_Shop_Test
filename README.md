# Juice Shop – UI-Testing-Challenge
Starterprojekt für den 17.12.2026 (SE III). Keine POMs. Alle Gruppen verwenden dieselben Hilfsfunktionen und arbeiten in einer eigenen lokalen Kopie.

## Vor dem Kurs – bis 17.12.
Pro Gruppe mindestens ein funktionsfähiger Laptop mit Node.js 22 LTS, Editor (z. B. VS Code) und KI-Zugang. Installationsanleitung: `materials/Setup.md`.
Im entpackten Projektordner mit `package.json`:
```bash
npm install
npm run setup
npm run examples
```
Falls eine Lockdatei vorhanden ist, `npm ci` statt `npm install`. Ziel: 3 bestandene Beispieltests auf der Referenz. Bei Problemen vorab Kursleitung kontaktieren. Kein Setup während der Gruppenarbeit. Kein GitHub-Push erforderlich.

## 28–36 Min. – Testfälle planen
- Referenz öffnen: https://andrejtr4.github.io/Test_Website/reference/
- `materials/Anforderungen.pdf` und `Testfallvorlage.md` verwenden.
- Zwei eigene Testfälle planen (dritter freiwillig), mindestens ein Grenzfall. Noch kein Code. Auf Conceptboard dokumentieren.
- Prompt 1 in einem separaten KI-Chat verwenden. KI plant unabhängig maximal drei Fälle. Eigene Ideen nicht übergeben.

## So einfach sieht ein Test aus
```ts
import { test, expect } from '../../helpers/test';
test('Apfelsaft hinzufügen', async ({ shop }) => {
  await shop.produktHinzufuegen('Apfelsaft');
  await shop.warenkorbOeffnen();
  await expect(shop.warenkorbPosition('Apfelsaft')).toBeVisible();
});
```
Nur Testname, Aktionen und Soll-Ergebnis bearbeiten. Öffnen und Zurücksetzen laufen automatisch. Keine Locators, keine page-Argumente, keine eigenen beforeEach-Blöcke nötig.

## 36–55 Min. – Implementieren
Pair Programming: eine Person schreibt, die andere prüft fachliche Soll-Werte; Rollen wechseln. KI parallel in einem getrennten Chat/Arbeitsbereich. Beispiele unter `tests/examples/`, Hilfsfunktionen in `helpers/shop.ts` und automatische Vorbereitung in `helpers/test.ts`, Übersicht in `materials/Playwright_Spickzettel.md`.
- Eigene Tests in `tests/human/runde1.spec.ts` schreiben; Platzhalter ersetzen. `materials/Testvorlagen.ts` liefert Kopiervorlagen. Zwei Tests sind das Ziel, maximal drei.
- Prompt 2 im selben KI-Chat ausführen; helpers/test.ts, helpers/shop.ts und Spickzettel bereitstellen. KI-Code unverändert in `tests/ai/runde1.spec.ts` einfügen (Platzhalter ersetzen). Maximal zwei Fehlermeldungs-Rückgaben an die KI pro Gruppe über den gesamten Wettbewerb. Keine manuellen Änderungen am KI-Code.
- `npm run human` und `npm run ai` zur getrennten Prüfung auf der Referenz. `npm run reference` für beide gemeinsam. Die Soll-Werte niemals an fehlerhafte Ergebnisse anpassen.

## 55–68 Min. – Challenge Runde 1
Auf Ansage: `npm run runde1`, dann `npm run report`. Die identischen Tests laufen auf beiden Webseiten. Nur fachliche Fehlschläge der Challenge mit grüner Referenz auf Conceptboard dokumentieren. Keine Quellcodeanalyse. Maximal 3 Tests je Herkunft; Beispiele/Platzhalter zählen nicht.

## 68–80 Min. – Challenge Runde 2
Hinweise der Kursleitung nutzen. Maximal drei zusätzliche Tests je Herkunft. Eigene neue Tests in `tests/human/runde2.spec.ts`; KI-Prompt Runde 2 verwenden und Code in `tests/ai/runde2.spec.ts` speichern. Bestehende Tests dürfen verbessert werden, aber nicht das Budget durch Ersetzen/Umbenennen umgehen. KI-Code nur durch KI ändern; verbleibendes Korrekturbudget beachten. `npm run runde2`, dann `npm run report`. Neue Funde getrennt dokumentieren. Runde-1-Bericht vor Überschreiben schützen (Rundenbefehle sichern unter `berichte/`).

## 80–90 Min. – Abschluss
Kursleitung wertet eindeutige Fehler aus. Ein Punkt je bestätigter Fehler-ID; Überschneidungen zwischen Mensch und KI zählen im Gesamtergebnis einmal. Gewinner erst nach Runde 2. Die fachliche Fehlerzuordnung erfolgt manuell, nicht durch Playwright.

## Befehle
| Befehl | Zweck |
|---|---|
| npm run examples | 3 Beispiele gegen Referenz |
| npm run human | Menschliche Tests gegen Referenz |
| npm run ai | KI-Tests gegen Referenz |
| npm run reference | Beide Testsätze gegen Referenz |
| npm run runde1 | Nur Runde-1-Tests gegen beide Versionen |
| npm run runde2 | Beide Runden gegen beide Versionen |
| npm run challenge | Alle Wettbewerbstests gegen beide Versionen |
| npm run report | Letzten HTML-Bericht öffnen |
| npm run ui | Interaktive Oberfläche (Referenz) |

Berichte: `playwright-report/`, `results.json`, `berichte/runde1/`, `berichte/runde2/`. Screenshots und Traces bei Fehlschlägen. Die Rundenbefehle sichern nur den jeweils letzten Lauf derselben Runde. Rote Tests können zu Exitcode 1 führen – das ist in der Challenge vorgesehen. Netzwerkprobleme und falsche Locators zählen nicht als Fehlerfund. Alle Testfälle brauchen konkrete Assertions; keine Sammeltests mit mehreren unabhängigen fachlichen Fehlerzielen. Das Testbudget wird von der Kursleitung kontrolliert.

## Notfalllösung (Kursleitung)
Entpackte Website (Repo 1) lokal starten: `python3 -m http.server 8000 --directory docs` im Website-Ordner. Im Testprojekt unter macOS/Linux: `SHOP_BASE_URL=http://localhost:8000/ npm run examples`; unter PowerShell: `$env:SHOP_BASE_URL='http://localhost:8000/'; npm run examples`. Dieselbe Umgebungsvariable für weitere Befehle setzen. Bei fehlendem Python vorbereitete Ersatz-Laptops nutzen. Keine Installation im laufenden Kurs.

## Prüfstatus
Locators sind aus der zuvor erstellten Shop-Implementierung rekonstruiert. Live-Website und npm-Registry waren bei der Erstellung nicht erreichbar. Daher kein tatsächlicher Playwright-Lauf, keine generierte Lockdatei. Kursleitung führt vor Freigabe `npm install`, `npm run setup`, `npm run examples` und private Fehlerprüfungen aus, prüft A14 im Browser und committet die erzeugte Lockdatei. Danach können Gruppen `npm ci` verwenden.
