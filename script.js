let unit = localStorage.getItem("weatherUnit") || "C";

const sampleWeather = {
  current: {
    city: "Mumbai",
    country: "India",
    condition: "sunny",
    weatherCode: 0,
    temperature: 29,
    windSpeed: 12,
    humidity: 65,
  },

  daily: [
    {
      day: "Monday",
      condition: "sunny",
      weatherCode: 0,
      maxTemp: 30,
      minTemp: 24,
    },
    {
      day: "Tuesday",
      condition: "cloudy",
      weatherCode: 3,
      maxTemp: 29,
      minTemp: 23,
    },
    {
      day: "Wednesday",
      condition: "cloudy",
      weatherCode: 2,
      maxTemp: 27,
      minTemp: 22,
    },
    {
      day: "Thursday",
      condition: "rain",
      weatherCode: 61,
      maxTemp: 26,
      minTemp: 21,
    },
    {
      day: "Friday",
      condition: "sunny",
      weatherCode: 0,
      maxTemp: 31,
      minTemp: 25,
    },
    {
      day: "Saturday",
      condition: "cloudy",
      weatherCode: 3,
      maxTemp: 29,
      minTemp: 23,
    },
    {
      day: "Sunday",
      condition: "sunny",
      weatherCode: 0,
      maxTemp: 30,
      minTemp: 24,
    },
  ],
};

let currentWeather = sampleWeather;
let currentPlace = null;
let lastSearchedCity = JSON.parse(localStorage.getItem("lastSearchedCity"));
let savedCities = JSON.parse(localStorage.getItem("savedCities")) || [];

async function getCoordinates(city) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
  );

  if (!response.ok) {
    throw new Error("Unable to fetch city coordinates.");
  }

  return await response.json();
}

async function getWeather(lat, lon) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`,
  );

  if (!response.ok) {
    throw new Error("Unable to fetch weather data.");
  }

  return await response.json();
}

const unitToggle = document.querySelector(".unit-toggle");
const saveCityButton = document.querySelector(".save-city-btn");
const saveCityMessage = document.querySelector(".save-city-message");
const savedCitiesToggle = document.querySelector(".saved-cities-toggle");

const savedCitiesContainer = document.querySelector(".saved-cities-container");
const searchForm = document.querySelector(".search-form");
const searchButton = searchForm.querySelector('button[type="submit"]');

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  saveCityMessage.textContent = "";
  saveCityMessage.className = "save-city-message";

  const cityInput = document.querySelector("#city-input");
  const cityName = cityInput.value.trim();
  const searchMessage = document.querySelector(".search-message");

  if (cityName === "") {
    searchMessage.textContent = "Please enter a city name.";
    return;
  }

  searchMessage.textContent = "Loading...";
  searchButton.disabled = true;

  try {
    const locationData = await getCoordinates(cityName);

    if (!locationData.results || locationData.results.length === 0) {
      searchMessage.textContent = "City not found.";
      return;
    }

    const place = locationData.results[0];
    currentPlace = {
      name: place.name,
      country: place.country,
      latitude: place.latitude,
      longitude: place.longitude,
    };

    const weatherData = await getWeather(place.latitude, place.longitude);

    const formattedData = formatWeatherData(place, weatherData);
    currentWeather = formattedData;
    localStorage.setItem("lastSearchedCity", JSON.stringify(currentPlace));

    renderCurrent(formattedData.current);
    renderForecast(formattedData.daily);

    searchMessage.textContent = "";
  } catch (error) {
    searchMessage.textContent =
      "Unable to fetch weather data. Please check your connection and try again.";
    console.error("Weather fetch error:", error);
  } finally {
    searchButton.disabled = false;
  }
});

unitToggle.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  localStorage.setItem("weatherUnit", unit);

  unitToggle.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";

  renderCurrent(currentWeather.current);
  renderForecast(currentWeather.daily);
});

function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

function renderCurrent(data) {
  document.querySelector(".weather-icon").textContent = getWeatherEmoji(
    data.weatherCode,
  );

  document.querySelector(".city-name").textContent =
    `${data.city}, ${data.country}`;

  document.querySelector(".weather-condition").textContent =
    data.condition.charAt(0).toUpperCase() + data.condition.slice(1);

  const currentTemperature =
    unit === "C" ? data.temperature : toFahrenheit(data.temperature);

  document.querySelector(".current-temp").textContent =
    `${currentTemperature}°${unit}`;

  document.querySelector(".weather-details p:first-child span").textContent =
    `${data.windSpeed} km/h`;

  document.querySelector(".weather-details p:last-child span").textContent =
    `${data.humidity}%`;
}

// Display current weather using the sample data
// Display sample weather only when no previous city exists
if (!lastSearchedCity) {
  renderCurrent(sampleWeather.current);
}

function getWeatherEmoji(weatherCode) {
  if (weatherCode === 0 || weatherCode === 1) {
    return "☀️";
  }

  if (weatherCode === 2 || weatherCode === 3) {
    return "☁️";
  }

  if (weatherCode >= 45 && weatherCode <= 48) {
    return "🌫️";
  }

  if (weatherCode >= 51 && weatherCode <= 67) {
    return "🌧️";
  }

  if (weatherCode >= 71 && weatherCode <= 77) {
    return "❄️";
  }

  if (weatherCode >= 80 && weatherCode <= 82) {
    return "🌦️";
  }

  if (weatherCode >= 85 && weatherCode <= 86) {
    return "🌨️";
  }

  if (weatherCode >= 95 && weatherCode <= 99) {
    return "⛈️";
  }

  return "🌤️";
}

function formatWeatherData(place, weatherData) {
  const current = weatherData.current;
  const daily = weatherData.daily;

  const weatherConditions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Fog",
    51: "Drizzle",
    53: "Drizzle",
    55: "Drizzle",
    61: "Rain",
    63: "Rain",
    65: "Rain",
    71: "Snow",
    73: "Snow",
    75: "Snow",
    80: "Rain showers",
    81: "Rain showers",
    82: "Rain showers",
    95: "Thunderstorm",
    96: "Thunderstorm",
    99: "Thunderstorm",
  };

  return {
    current: {
      city: place.name,
      country: place.country,
      condition: weatherConditions[current.weather_code] || "Unknown",
      weatherCode: current.weather_code,
      temperature: current.temperature_2m,
      windSpeed: current.wind_speed_10m,
      humidity: current.relative_humidity_2m,
    },

    daily: daily.time.map((date, index) => ({
      day: new Date(date).toLocaleDateString("en-IN", {
        weekday: "long",
      }),
      condition: weatherConditions[daily.weather_code[index]] || "Unknown",
      weatherCode: daily.weather_code[index],
      maxTemp: daily.temperature_2m_max[index],
      minTemp: daily.temperature_2m_min[index],
    })),
  };
}

function renderForecast(days) {
  const forecastContainer = document.querySelector(".forecast-container");

  forecastContainer.innerHTML = days
    .map(
      (day) => `
        <div class="forecast-card">
            <h3>${day.day}</h3>
            <p class="forecast-icon">${getWeatherEmoji(day.weatherCode)}</p>
            <p>Max: ${unit === "C" ? day.maxTemp : toFahrenheit(day.maxTemp)}°${unit}</p>
            <p>Min: ${unit === "C" ? day.minTemp : toFahrenheit(day.minTemp)}°${unit}</p>
        </div>
    `,
    )
    .join("");
}

// Display sample forecast only when no previous city exists
if (!lastSearchedCity) {
  renderForecast(sampleWeather.daily);
}

saveCityButton.addEventListener("click", () => {
  saveCityMessage.textContent = "";
  saveCityMessage.className = "save-city-message";

  if (!currentPlace) {
    saveCityMessage.textContent = "Search for a city first!";
    saveCityMessage.classList.add("error");
    return;
  }

  const alreadySaved = savedCities.some(
    (city) =>
      city.name.toLowerCase() === currentPlace.name.toLowerCase() &&
      city.country.toLowerCase() === currentPlace.country.toLowerCase(),
  );

  if (alreadySaved) {
    saveCityMessage.textContent = "City already saved!";
    saveCityMessage.classList.add("error");
    return;
  }

  savedCities.push(currentPlace);

  localStorage.setItem("savedCities", JSON.stringify(savedCities));
  renderSavedCities();

  saveCityMessage.textContent = "City saved successfully!";
  saveCityMessage.classList.add("success");
});

function renderSavedCities() {
  const savedCitiesContainer = document.querySelector(
    ".saved-cities-container",
  );

  savedCitiesContainer.innerHTML = savedCities
    .map(
      (city, index) => `
        <div class="saved-city-item">
          <button
            type="button"
            class="saved-city-chip"
            data-index="${index}"
          >
            ${city.name}, ${city.country}
          </button>

          <button
            type="button"
            class="remove-city-btn"
            data-index="${index}"
            aria-label="Remove ${city.name}"
          >
            ×
          </button>
        </div>
      `,
    )
    .join("");

  savedCitiesContainer.querySelectorAll(".saved-city-chip").forEach((chip) => {
    chip.addEventListener("click", async () => {
      const city = savedCities[Number(chip.dataset.index)];

      try {
        const weatherData = await getWeather(city.latitude, city.longitude);

        const formattedData = formatWeatherData(
          { name: city.name, country: city.country },
          weatherData,
        );

        currentPlace = city;
        currentWeather = formattedData;

        renderCurrent(formattedData.current);
        renderForecast(formattedData.daily);
      } catch (error) {
        console.error("Saved city weather error:", error);
      }
    });
  });

  savedCitiesContainer
    .querySelectorAll(".remove-city-btn")
    .forEach((removeButton) => {
      removeButton.addEventListener("click", () => {
        const index = Number(removeButton.dataset.index);

        savedCities.splice(index, 1);

        localStorage.setItem("savedCities", JSON.stringify(savedCities));

        renderSavedCities();
      });
    });
}

renderSavedCities();

async function loadLastSearchedCity() {
  if (!lastSearchedCity) {
    return;
  }

  try {
    const weatherData = await getWeather(
      lastSearchedCity.latitude,
      lastSearchedCity.longitude,
    );

    const formattedData = formatWeatherData(
      {
        name: lastSearchedCity.name,
        country: lastSearchedCity.country,
      },
      weatherData,
    );

    currentPlace = lastSearchedCity;
    currentWeather = formattedData;

    renderCurrent(formattedData.current);
    renderForecast(formattedData.daily);
  } catch (error) {
    console.error("Could not restore last searched city:", error);
  }
}
loadLastSearchedCity().finally(() => {
  document.body.classList.remove("weather-loading");
});

savedCitiesToggle.addEventListener("click", () => {
  const isExpanded = savedCitiesToggle.getAttribute("aria-expanded") === "true";

  const shouldExpand = !isExpanded;

  savedCitiesToggle.setAttribute("aria-expanded", String(shouldExpand));
  savedCitiesContainer.hidden = !shouldExpand;
});
