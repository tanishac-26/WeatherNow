# WeatherNow 🌤️

WeatherNow is a visually engaging city weather dashboard built using HTML, CSS and JavaScript.

The project provides a clean overview of real-time weather conditions for a selected city, including current weather details and a dynamically generated seven-day forecast. It features a glass-inspired interface with interactive temperature conversion, city search functionality and live weather updates through the Open-Meteo API.

## Week 1 Features — Dashboard Layout

- City search form with a visible label
- Current weather display
- Temperature, weather condition, wind speed and humidity
- Seven-day forecast cards
- Glass-inspired card styling
- Flexbox-based layout
- CSS variables for consistent styling

## Week 2 Features — JavaScript Functionality

- Dynamic current-weather rendering using JavaScript objects
- Seven-day forecast generated dynamically from an array of weather data
- Weather-condition-based emoji selection
- Interactive Celsius/Fahrenheit temperature conversion
- Automatic temperature updates across current weather and all forecast cards
- City search form handling using JavaScript event listeners
- Empty-input validation with user feedback
- Dynamic city name updates based on search input

## Week 3 Features — Live Weather API Integration

- Integrated Open-Meteo Geocoding API to retrieve city coordinates
- Integrated Open-Meteo Forecast API to fetch live weather information
- Asynchronous API requests using fetch, async/await and JSON
- Dynamic current weather updates using real API data
- Live seven-day weather forecast
- Weather condition and emoji mapping using WMO weather codes
- Loading message during API requests
- Search button disabled while weather data is loading
- City not found handling for invalid search queries
- Network error handling with user-friendly messages
- Celsius/Fahrenheit conversion maintained with live weather data

## Week 4 Features — Saved Cities, Responsive Design & Deployment

- Save favourite cities with their geographical coordinates
- Persist saved cities using browser localStorage
- Load saved city weather with a single click
- Remove cities from the saved cities list
- Prevent duplicate cities from being saved
- Remember the last searched city across page reloads
- Persist the selected Celsius/Fahrenheit preference
- Recently Saved Cities dropdown
- Responsive dashboard layout for mobile and desktop screens
- Keyboard accessibility with visible focus styles

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)
- Open-Meteo Geocoding API
- Open-Meteo Forecast API
- Browser localStorage
- Git and GitHub

## Project Structure

```text
WeatherNow/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    └── weathernow-dashboard.png
```

## How to Run

1. Clone or download the repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Enter a city name to retrieve its live weather information.

No API key is required.

## Screenshots

### Current Weather Dashboard
![WeatherNow Current Weather](screenshots/current-weather.png)

### Seven-Day Forecast & Saved Cities
![WeatherNow Forecast and Saved Cities](screenshots/forecast-saved-cities.png)

## Live Demo

**Live Website:** To be added after deployment.

## GitHub Repository

[WeatherNow — GitHub Repository](https://github.com/tanishac-26/WeatherNow)

## Current Project Status

**Week 1:** Completed the static weather dashboard structure and visual design using HTML and CSS.

**Week 2:** Added JavaScript functionality for dynamic weather rendering, forecast generation, condition-based icons, temperature unit conversion and city search handling.

**Week 3:** Integrated the Open-Meteo APIs to retrieve live weather data and seven-day forecasts. Added asynchronous data handling, loading states, invalid-city validation and network error handling while maintaining the existing dashboard functionality.

**Week 4:** Implemented favourite city management, localStorage persistence, last searched city restoration, temperature preference persistence, responsive design and keyboard accessibility. Deployment and final submission are in progress.

Developed as part of the SkillMe Web Development Internship.