let unit = "C";

const sampleWeather = {
  current: {
    city: "Mumbai",
    country: "India",
    condition: "sunny",
    temperature: 29,
    windSpeed: 12,
    humidity: 65,
  },

  daily: [
    {
      day: "Monday",
      condition: "sunny",
      maxTemp: 30,
      minTemp: 24,
    },
    {
      day: "Tuesday",
      condition: "cloudy",
      maxTemp: 29,
      minTemp: 23,
    },
    {
      day: "Wednesday",
      condition: "cloudy",
      maxTemp: 27,
      minTemp: 22,
    },
    {
      day: "Thursday",
      condition: "rain",
      maxTemp: 26,
      minTemp: 21,
    },
    {
      day: "Friday",
      condition: "sunny",
      maxTemp: 31,
      minTemp: 25,
    },
    {
      day: "Saturday",
      condition: "cloudy",
      maxTemp: 29,
      minTemp: 23,
    },
    {
      day: "Sunday",
      condition: "sunny",
      maxTemp: 30,
      minTemp: 24,
    },
  ],
};

const unitToggle = document.querySelector(".unit-toggle");
const searchForm = document.querySelector(".search-form");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const cityInput = document.querySelector("#city-input");
  const cityName = cityInput.value.trim();
  const searchMessage = document.querySelector(".search-message");

  if (cityName === "") {
    searchMessage.textContent = "Please enter a city name.";
    return;
  }

  searchMessage.textContent = "";
  document.querySelector(".city-name").textContent = cityName;
});

unitToggle.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";

  unitToggle.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";

  renderCurrent(sampleWeather.current);
  renderForecast(sampleWeather.daily);
});

function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

function renderCurrent(data) {
  document.querySelector(".weather-icon").textContent = getWeatherEmoji(
    data.condition,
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
renderCurrent(sampleWeather.current);

function getWeatherEmoji(condition) {
  switch (condition.toLowerCase()) {
    case "sunny":
      return "☀️";

    case "cloudy":
      return "☁️";

    case "rain":
      return "🌧️";

    default:
      return "🌤️";
  }
}

function renderForecast(days) {
  const forecastContainer = document.querySelector(".forecast-container");

  forecastContainer.innerHTML = days
    .map(
      (day) => `
        <div class="forecast-card">
            <h3>${day.day}</h3>
            <p class="forecast-icon">${getWeatherEmoji(day.condition)}</p>
            <p>Max: ${unit === "C" ? day.maxTemp : toFahrenheit(day.maxTemp)}°${unit}</p>
            <p>Min: ${unit === "C" ? day.minTemp : toFahrenheit(day.minTemp)}°${unit}</p>
        </div>
    `,
    )
    .join("");
}

// Display the seven-day forecast
renderForecast(sampleWeather.daily);
