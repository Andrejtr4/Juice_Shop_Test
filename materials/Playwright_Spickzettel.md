# Spickzettel – UI-Tests mit Hilfsfunktionen
Arrange: Shop wird vor jedem Test automatisch geöffnet und zurückgesetzt. Act: Schritte ausführen. Assert: fachliches Soll prüfen.

In Testdateien unter tests/human oder tests/ai: `import { test, expect } from '../../helpers/test';`.

## Aktionen (mit await)
| Code | Zweck |
|---|---|
| `shop.produkteOeffnen()` | Produktübersicht |
| `shop.produktSuchen('Apfelsaft')` | Suche |
| `shop.kategorieWaehlen('Smoothie')` | Kategorie (all/Klassisch/Exotisch/Smoothie) |
| `shop.sortieren('asc')` | Sortierung (asc/desc/default) |
| `shop.produktHinzufuegen('Apfelsaft', 2)` | Zwei Stück hinzufügen; Anzahl optional |
| `shop.warenkorbOeffnen()` | Warenkorb öffnen |
| `shop.mengeErhoehen('Apfelsaft')` | Plus klicken |
| `shop.mengeVerringern('Apfelsaft')` | Minus klicken |
| `shop.produktEntfernen('Apfelsaft')` | Position entfernen |
| `shop.warenkorbLeeren()` | Warenkorb leeren |
| `shop.rabattcodeEingeben('JUICE10')` | Rabatt anwenden |
| `shop.zurKasse()` | Kasse öffnen |
| `shop.bestellformularAusfuellen('Test Person', 'test@example.com', 'Teststraße 1', '76131')` | Fiktive Daten eingeben |
| `shop.bestellungAbschliessen()` | Bestellung abschließen |
| `shop.bestellungenOeffnen()` | Bestellungen öffnen |
| `shop.neuLaden()` | Seite neu laden |

## UI-Elemente für Assertions
| Ausdruck | Element |
|---|---|
| `shop.produktkarten()` | Produktkarten |
| `shop.produktkarte(name)` | Produktkarte |
| `shop.ersterProduktname()` | Erstes Produkt |
| `shop.produktpreis(name)` | Einzelpreis |
| `shop.hinzufuegenButton(name)` | Hinzufügen-Button |
| `shop.warenkorbZaehler()` | Warenkorbzähler |
| `shop.warenkorbPosition(name)` | Warenkorbposition |
| `shop.menge(name)` | Menge |
| `shop.positionspreis(name)` | Positionspreis |
| `shop.zwischensumme()` | Zwischensumme |
| `shop.rabatt()` | Rabattbetrag |
| `shop.rabattstatus()` | Rabattstatus |
| `shop.versandkosten()` | Versandkosten |
| `shop.gesamtpreis()` | Gesamtpreis |
| `shop.meldung()` | Statusmeldung |
| `shop.kassenButton()` | Kassenbutton |
| `shop.bestellliste()` | Bestellliste |

`name` durch echten Produktnamen in Anführungszeichen ersetzen.

## Assertions (mit await)
```ts
await expect(shop.produktkarten()).toHaveCount(1);
await expect(shop.produktpreis('Apfelsaft')).toHaveText('2,49 €');
await expect(shop.produktkarte('Apfelsaft')).toBeVisible();
// Weitere Möglichkeiten: toBeDisabled(), toContainText('Text'), toHaveCount(0)
```
Ein Test = eine fachliche Fragestellung. Soll-Werte aus den Anforderungen ableiten. Kein Blick in den Quellcode der Website. Keine POMs.
