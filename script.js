const apiUrl = 'https://date.nager.at/api/v3/NextPublicHolidays/NL';
const statusElem = document.getElementById('status');
const listElem = document.getElementById('holidayList');
const refreshButton = document.getElementById('refreshButton');

async function loadHolidays() {
  statusElem.textContent = 'Laden…';
  listElem.innerHTML = '';

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} — ${response.statusText}`);
    }

    const holidays = await response.json();
    const upcoming = holidays.slice(0, 3);

    if (upcoming.length === 0) {
      statusElem.textContent = 'Geen komende feestdagen gevonden.';
      return;
    }

    statusElem.textContent = `Eerstvolgende ${upcoming.length === 1 ? 'feestdag' : 'feestdagen'}:`;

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
    statusElem.textContent = 'Fout bij laden van feestdagen.';
    console.error('Feestdagen API fout:', error);
  }
}

refreshButton.addEventListener('click', loadHolidays);
window.addEventListener('DOMContentLoaded', loadHolidays);
