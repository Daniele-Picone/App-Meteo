const apiKey = '477e1be8426b4d55adb113845250203'; // Assicurati di usare la tua chiave API
const searchBtn = document.querySelector('#searchBtn');
const cityInput = document.querySelector('#cityInput');
const weatherInfo = document.querySelector('#weatherInfo');

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        weatherInfo.innerHTML = "<p>Inserisci una città valida!</p>";
    }
});

async function getWeather(city) {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=7&lang=it`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            weatherInfo.innerHTML = "<p>Città non trovata!</p>";
            return;
        }

        // Estrai i dati dalla risposta API
        const location = data.location;
        const current = data.current;
        const forecastDays = data.forecast.forecastday;

        // Pulisci il contenitore prima di aggiungere nuovi dati
        weatherInfo.innerHTML = '';

        // Crea un contenitore per i giorni
        let meteoDays = document.createElement('div');
        meteoDays.classList.add('forecast-container'); // Aggiungi una classe per lo stile

        // Aggiungi le condizioni attuali
        meteoDays.innerHTML = `
            <div class="current-weather">
                <h2>${location.name}, ${location.country}</h2>
                <img src="https:${current.condition.icon}" alt="Icona meteo">
                <p>Condizioni attuali: ${current.condition.text}</p>
                <p>Temperatura attuale: ${current.temp_c}°C</p>
            </div>
        `;

        // Itera sui giorni delle previsioni
        forecastDays.forEach(day => {
            // Crea un contenitore per ogni giorno
            const dayContainer = document.createElement('div');
            dayContainer.classList.add('forecast-day'); // Aggiungi una classe per lo stile

            // Aggiungi le informazioni del giorno
            dayContainer.innerHTML = `
                <h3>${new Date(day.date).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
                <img src="https:${day.day.condition.icon}" alt="Icona meteo">
                <p>Condizioni: ${day.day.condition.text}</p>
                <p>🌡️ Massima: ${day.day.maxtemp_c}°C</p>
                <p>❄️ Minima: ${day.day.mintemp_c}°C</p>
               <span> <p>🌦️ Precipitazioni: ${day.day.totalprecip_mm} mm</p></span>
               <span> <p>💨 Vento: ${day.day.maxwind_kph} km/h</p></span>
               <span> <p>🌞 Alba: ${day.astro.sunrise} | 🌙 Tramonto: ${day.astro.sunset}</p></span>
            `;

            // Aggiungi il contenitore del giorno al contenitore principale
            meteoDays.appendChild(dayContainer);
        });

        // Aggiungi il contenitore al DOM
        weatherInfo.appendChild(meteoDays);

    } catch (error) {
        weatherInfo.innerHTML = "<p>Errore nel recupero dei dati.</p>";
        console.error("Errore API:", error);
    }
}