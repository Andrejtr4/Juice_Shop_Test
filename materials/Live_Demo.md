# Live-Demo – 18–28 Min.
Person 1 nutzt dieselbe einfache Vorlage wie die Gruppen. Der Shop wird automatisch geöffnet und zurückgesetzt. Beispiel für einen Einkauf:

```ts
import { test, expect } from '../../helpers/test';
test('Einkauf prüfen', async ({ shop }) => {
  await shop.produktHinzufuegen('Apfelsaft');
  await shop.warenkorbOeffnen();
  await expect(shop.gesamtpreis()).toHaveText('6,48 €');
});
```
Zunächst nur die beiden Aktionen zeigen. Danach die Assertion ergänzen. Für den Kontrast zwischen Referenz und Challenge privat einen geeigneten Demo-Test auswählen und vorher prüfen. Der obige Apfelsaft-Test ist nur ein neutrales Beispiel, kein garantierter Fehlernachweis.
