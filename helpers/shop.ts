import type { Page } from '@playwright/test';

// Einfache Hilfsfunktionen, keine Page Objects. Sie führen UI-Aktionen aus
// oder liefern ein UI-Element für eure eigene Assertion.
export async function shopOeffnen(page: Page) { await page.goto('./'); }
export async function shopZuruecksetzen(page: Page) { await page.getByRole('button', { name: 'Zurücksetzen', exact: true }).click(); }
export async function produkteOeffnen(page: Page) { await page.getByRole('button', { name: 'Produkte', exact: true }).click(); }
export async function produktSuchen(page: Page, text: string) { await page.getByLabel('Produktsuche').fill(text); }
export async function kategorieWaehlen(page: Page, kategorie: string) { await page.getByLabel('Kategorie').selectOption(kategorie); }
export async function sortieren(page: Page, richtung: 'asc' | 'desc' | 'default') { await page.getByLabel('Sortierung').selectOption(richtung); }
export const produktkarten = (page: Page) => page.locator('.product');
export const produktkarte = (page: Page, name: string) => produktkarten(page).filter({ has: page.getByRole('heading', { name, exact: true }) });
export const ersterProduktname = (page: Page) => produktkarten(page).first().getByRole('heading');
export const produktpreis = (page: Page, name: string) => produktkarte(page, name).locator('strong');
export const hinzufuegenButton = (page: Page, name: string) => produktkarte(page, name).getByRole('button', { name: 'Hinzufügen', exact: true });
export async function produktHinzufuegen(page: Page, name: string, anzahl = 1) { for (let i = 0; i < anzahl; i++) await hinzufuegenButton(page, name).click(); }
export async function warenkorbOeffnen(page: Page) { await page.getByRole('button', { name: /Warenkorb \(/ }).click(); }
export const warenkorbZaehler = (page: Page) => page.locator('#cart-count');
export const warenkorbPosition = (page: Page, name: string) => page.locator('.cart-row').filter({ has: page.getByRole('button', { name: `${name} entfernen`, exact: true }) });
export const menge = (page: Page, name: string) => warenkorbPosition(page, name).locator('[data-testid^="quantity-"]');
export const positionspreis = (page: Page, name: string) => warenkorbPosition(page, name).locator('[data-testid^="line-"]');
export async function mengeErhoehen(page: Page, name: string) { await page.getByRole('button', { name: `${name} Menge erhöhen`, exact: true }).click(); }
export async function mengeVerringern(page: Page, name: string) { await page.getByRole('button', { name: `${name} Menge verringern`, exact: true }).click(); }
export async function produktEntfernen(page: Page, name: string) { await page.getByRole('button', { name: `${name} entfernen`, exact: true }).click(); }
export async function warenkorbLeeren(page: Page) { await page.getByRole('button', { name: 'Warenkorb leeren', exact: true }).click(); }
export async function rabattcodeEingeben(page: Page, code: string) { await page.getByLabel('Rabattcode').fill(code); await page.getByRole('button', { name: 'Anwenden', exact: true }).click(); }
export const zwischensumme = (page: Page) => page.locator('#subtotal');
export const rabatt = (page: Page) => page.locator('#discount');
export const rabattstatus = (page: Page) => page.locator('#coupon-status');
export const versandkosten = (page: Page) => page.locator('#shipping');
export const gesamtpreis = (page: Page) => page.locator('#total');
export const meldung = (page: Page) => page.getByRole('status');
export const kassenButton = (page: Page) => page.getByRole('button', { name: 'Zur Kasse', exact: true });
export async function zurKasse(page: Page) { await kassenButton(page).click(); }
export async function bestellformularAusfuellen(page: Page, name: string, email: string, adresse: string, plz: string) {
  await page.locator('#customer-name').fill(name); await page.locator('#email').fill(email);
  await page.locator('#address').fill(adresse); await page.locator('#zip').fill(plz);
}
export async function bestellungAbschliessen(page: Page) { await page.getByRole('button', { name: 'Bestellung abschließen', exact: true }).click(); }
export async function bestellungenOeffnen(page: Page) { await page.getByRole('button', { name: 'Bestellungen', exact: true }).click(); }
export const bestellliste = (page: Page) => page.locator('#order-list');
