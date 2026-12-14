import { test, expect } from '../../helpers/test';

test('Apfelsaft suchen', async ({ shop }) => {
  await shop.produktSuchen('Apfelsaft');
  await expect(shop.produktkarten()).toHaveCount(1);
});
