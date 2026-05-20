# feestdagen-api

Een eenvoudige dashboardpagina die de eerstvolgende feestdag(en) in Nederland ophaalt via de Nager.Date API.

## Bestanden
- `index.html` — dashboardpagina met de feestdagenlijst
- `styles.css` — eenvoudige styling
- `script.js` — haalt de data op uit `https://date.nager.at/api/v3/NextPublicHolidays/NL`

## Gebruik
1. Open `index.html` in je browser.
2. De pagina maakt een GET-request naar de Nager.Date API.
3. De eerstvolgende feestdag(en) worden op het dashboard getoond.

## Opdracht
Dit voorbeeld laat zien hoe je een API kunt gebruiken met vanilla JavaScript om:
- een GET-request te doen
- gegevens te verwerken
- een overzicht van feestdagen in Nederland te tonen
