
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const message = document.getElementById("message");
const weatherResult = document.getElementById("weather-result");

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        message.textContent = "Please enter a city name.";
        return;
    }

    await getWeather(city);
});

async function getWeather(city) {
    message.textContent = "Loading weather data...";
    weatherResult.hidden = true;

    const searchButton = searchForm.querySelector("button");
    searchButton.disabled = true;

    try {
        // Step 1: Find city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for the city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        const location = geoData.results[0];

        // Step 2: Get weather using coordinates
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();

        if (!weatherData.current) {
            throw new Error("Weather information is unavailable.");
        }

        // Step 3: Read nested JSON data
        const current = weatherData.current;
        const units = weatherData.current_units;

        // Step 4: Display weather information
        document.getElementById("city-name").textContent =
            `${location.name}, ${location.country}`;

        document.getElementById("weather-description").textContent =
            getWeatherDescription(current.weather_code);

        document.getElementById("temperature").textContent =
            `${current.temperature_2m}${units.temperature_2m}`;

        document.getElementById("humidity").textContent =
            `${current.relative_humidity_2m}${units.relative_humidity_2m}`;

        document.getElementById("wind-speed").textContent =
            `${current.wind_speed_10m} ${units.wind_speed_10m}`;

        document.getElementById("feels-like").textContent =
            `${current.apparent_temperature}${units.apparent_temperature}`;

        document.getElementById("updated-time").textContent =
            `Weather time: ${current.time}`;

        weatherResult.hidden = false;
        message.textContent = "Weather updated successfully!";

    } catch (error) {
        message.textContent = error.message;
    } finally {
        searchButton.disabled = false;
    }
}

// Convert weather codes into descriptions
function getWeatherDescription(code) {
    if (code === 0) return "Clear Sky";
    if ([1, 2, 3].includes(code)) return "Partly Cloudy";
    if ([45, 48].includes(code)) return "Foggy";
    if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
    if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";
    if ([71, 73, 75, 77].includes(code)) return "Snowy";
    if ([80, 81, 82].includes(code)) return "Rain Showers";
    if ([85, 86].includes(code)) return "Snow Showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Weather information unavailable";
}
