import { test, expect } from '../../helpers/test';

test('Apfelsaft hinzufügen', async ({ shop }) => {
  await shop.produktHinzufuegen('Apfelsaft');
  await shop.warenkorbOeffnen();
  await expect(shop.warenkorbPosition('Apfelsaft')).toBeVisible();
});
