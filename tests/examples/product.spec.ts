import { test, expect } from '../../helpers/test';

test('Preis von Apfelsaft prüfen', async ({ shop }) => {
  await expect(shop.produktpreis('Apfelsaft')).toHaveText('2,49 €');
});
