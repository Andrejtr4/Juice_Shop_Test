# Juice Shop – Fachliche Anforderungen

Referenz: https://andrejtr4.github.io/Test_Website/reference/

Nur fiktive Kundendaten verwenden.

| Produkt | Einzelpreis | Bestand | Kategorie |
|---|---|---|---|
| Apfelsaft | 2,49 € | 10 | Klassisch |
| Orangensaft | 2,99 € | 8 | Klassisch |
| Mangosaft | 3,99 € | 5 | Exotisch |
| Ananassaft | 3,49 € | 6 | Exotisch |
| Erdbeer-Smoothie | 4,49 € | 4 | Smoothie |
| Bananen-Smoothie | 3,99 € | 7 | Smoothie |
| Traubensaft | 3,29 € | 0 | Klassisch |
| Zitronensaft | 1,99 € | 12 | Klassisch |
| Kiwi-Smoothie | 4,79 € | 3 | Smoothie |

| ID | Bereich | Erwartetes Verhalten |
|---|---|---|
| A01 | Produktsuche | Vollständige und teilweise Produktnamen, unabhängig von Groß-/Kleinschreibung. |
| A02 | Kategorien | Nur Produkte der gewählten Kategorie anzeigen. |
| A03 | Sortierung | Preise auf- oder absteigend sortieren. |
| A04 | Verfügbarkeit | Ausverkaufte Produkte nicht hinzufügen. |
| A05 | Lagerbestand | Menge darf Bestand nicht überschreiten. |
| A06 | Warenkorb | Verfügbare Produkte hinzufügen. |
| A07 | Mengenänderung | Plus/Minus ändern Menge um eins; bei null entfernen. |
| A08 | Entfernen | Produktposition vollständig entfernen. |
| A09 | Warenkorbzähler | Gesamtstückzahl anzeigen. |
| A10 | Positionspreis | Einzelpreis × Menge. |
| A11 | Zwischensumme | Summe aller Positionspreise. |
| A12 | Rabattcode | JUICE10: 10 % auf Zwischensumme. |
| A13 | Ungültiger Code | Ungültige Rabattcodes ablehnen. |
| A14 | Versand | 3,99 € unter 30 € Zwischensumme vor Rabatt; ab 30 € und bei leerem Warenkorb kostenlos. |
| A15 | Gesamtpreis | Zwischensumme minus Rabatt plus Versand. |
| A16 | Warenkorb leeren | Alle Produkte und aktiven Rabatt entfernen. |
| A17 | Bestellung | Keine Bestellung mit leerem Warenkorb. |
| A18 | Pflichtfelder | Name, E-Mail, Adresse und fünfstellige PLZ erforderlich. |
| A19 | Bestellabschluss | Bestellung anzeigen und Warenkorb leeren. |
| A20 | Zustand | Warenkorb bleibt beim Neuladen erhalten. |
| A21 | Zurücksetzen | Warenkorb, Bestellungen, Rabatte und Filter zurücksetzen. |
