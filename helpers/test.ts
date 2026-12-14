import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import * as ui from './shop';

// Technische Vorbereitung: Teilnehmer müssen diese Datei nicht bearbeiten.
function erstelleShop(page: Page) {
  return {
    produkteOeffnen: () => ui.produkteOeffnen(page),
    produktSuchen: (text: string) => ui.produktSuchen(page, text),
    kategorieWaehlen: (kategorie: string) => ui.kategorieWaehlen(page, kategorie),
    sortieren: (richtung: 'asc' | 'desc' | 'default') => ui.sortieren(page, richtung),
    produktkarten: () => ui.produktkarten(page),
    produktkarte: (name: string) => ui.produktkarte(page, name),
    ersterProduktname: () => ui.ersterProduktname(page),
    produktpreis: (name: string) => ui.produktpreis(page, name),
    hinzufuegenButton: (name: string) => ui.hinzufuegenButton(page, name),
    produktHinzufuegen: (name: string, anzahl = 1) => ui.produktHinzufuegen(page, name, anzahl),
    warenkorbOeffnen: () => ui.warenkorbOeffnen(page),
    warenkorbZaehler: () => ui.warenkorbZaehler(page),
    warenkorbPosition: (name: string) => ui.warenkorbPosition(page, name),
    menge: (name: string) => ui.menge(page, name),
    positionspreis: (name: string) => ui.positionspreis(page, name),
    mengeErhoehen: (name: string) => ui.mengeErhoehen(page, name),
    mengeVerringern: (name: string) => ui.mengeVerringern(page, name),
    produktEntfernen: (name: string) => ui.produktEntfernen(page, name),
    warenkorbLeeren: () => ui.warenkorbLeeren(page),
    rabattcodeEingeben: (code: string) => ui.rabattcodeEingeben(page, code),
    zwischensumme: () => ui.zwischensumme(page),
    rabatt: () => ui.rabatt(page),
    rabattstatus: () => ui.rabattstatus(page),
    versandkosten: () => ui.versandkosten(page),
    gesamtpreis: () => ui.gesamtpreis(page),
    meldung: () => ui.meldung(page),
    kassenButton: () => ui.kassenButton(page),
    zurKasse: () => ui.zurKasse(page),
    bestellformularAusfuellen: (name: string, email: string, adresse: string, plz: string) => ui.bestellformularAusfuellen(page, name, email, adresse, plz),
    bestellungAbschliessen: () => ui.bestellungAbschliessen(page),
    bestellungenOeffnen: () => ui.bestellungenOeffnen(page),
    bestellliste: () => ui.bestellliste(page),
    neuLaden: () => page.reload(),
  };
}

export const test = base.extend<{ shop: ReturnType<typeof erstelleShop> }>({
  shop: async ({ page }, use) => {
    await ui.shopOeffnen(page);
    await ui.shopZuruecksetzen(page);
    await use(erstelleShop(page));
  },
});
export { expect };
