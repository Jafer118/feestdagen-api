// URL van de API die de volgende feestdagen voor Nederland ophaalt.
const apiUrl = 'https://date.nager.at/api/v3/NextPublicHolidays/NL';

// Elementen uit de HTML waar we tekst en feestdagen in zetten.
const statusElem = document.getElementById('status');
const listElem = document.getElementById('holidayList');
const refreshButton = document.getElementById('refreshButton');

// Deze functie haalt de feestdagen op en toont ze op de pagina.
async function loadHolidays() {
  // Zet eerst een laadmelding en maak de lijst leeg.
  statusElem.textContent = 'Laden…';
  listElem.innerHTML = '';

  try {
    // Vraag de API aan.
    const response = await fetch(apiUrl);

    // Controleer of het antwoord goed is. Als er een fout is, gooi een fout.
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} — ${response.statusText}`);
    }

    // Zet het antwoord om in JavaScript-objecten.
    const holidays = await response.json();

    // Kies alleen de eerste 3 feestdagen uit de lijst.
    const upcoming = holidays.slice(0, 3);

    // Als er geen feestdagen zijn, laat dat zien en stop.
    if (upcoming.length === 0) {
      statusElem.textContent = 'Geen komende feestdagen gevonden.';
      return;
    }

    // Toon een titel met het juiste woord in enkelvoud of meervoud.
    statusElem.textContent = `Eerstvolgende ${upcoming.length === 1 ? 'feestdag' : 'feestdagen'}:`;

    // Maak voor elke gekozen feestdag een nieuw lijstitem.
    upcoming.forEach((holiday) => {
      const listItem = document.createElement('li');
      listItem.className = 'holiday-item';
      listItem.innerHTML = `
        <strong>${holiday.localName}</strong>
        <span class="holiday-date">${holiday.date}</span>
        <div class="holiday-name">${holiday.name}</div>
      `;
      listElem.appendChild(listItem);
    });
  } catch (error) {
    // Als er een fout optreedt, toon een foutmelding op de pagina.
    statusElem.textContent = 'Fout bij laden van feestdagen.';
    console.error('Feestdagen API fout:', error);
  }
}

// Ververs de feestdagen wanneer de knop wordt aangeklikt.
refreshButton.addEventListener('click', loadHolidays);

// Laad de feestdagen automatisch als de pagina klaar is.
window.addEventListener('DOMContentLoaded', loadHolidays);
