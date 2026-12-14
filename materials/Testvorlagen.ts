// Kopiert einzelne test-Blöcke in eure Runde-Datei unter tests/human/.
// Die Imports dort bleiben erhalten. Testname, Produkt und Soll-Wert anpassen.
import { test, expect } from '../helpers/test';

test('Produkt hinzufügen', async ({ shop }) => {
  await shop.produktHinzufuegen('Apfelsaft');
  await shop.warenkorbOeffnen();
  await expect(shop.warenkorbPosition('Apfelsaft')).toBeVisible();
});

test('Produkt suchen', async ({ shop }) => {
  await shop.produktSuchen('Apfelsaft');
  await expect(shop.produktkarten()).toHaveCount(1);
});

test('Produktpreis prüfen', async ({ shop }) => {
  await expect(shop.produktpreis('Apfelsaft')).toHaveText('2,49 €');
});

test('Menge ändern', async ({ shop }) => {
  await shop.produktHinzufuegen('Apfelsaft');
  await shop.warenkorbOeffnen();
  await shop.mengeErhoehen('Apfelsaft');
  await expect(shop.menge('Apfelsaft')).toHaveText('2');
});

test('Warenkorb leeren', async ({ shop }) => {
  await shop.produktHinzufuegen('Apfelsaft');
  await shop.warenkorbOeffnen();
  await shop.warenkorbLeeren();
  await expect(shop.warenkorbPosition('Apfelsaft')).toHaveCount(0);
});
