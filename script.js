// ======================
// LIVE CLOCK
// ======================

function updateClock() {

    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleDateString() +
        "<br>" +
        now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();


// ======================
// THEME TOGGLE
// ======================

const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerHTML = "☀️ Light Mode";
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
    }

});


// ======================
// WEATHER SEARCH
// ======================

async function getWeather() {

    const city =
        document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    try {

        // Get city coordinates

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData =
            await geoResponse.json();

        if (!geoData.results) {

            alert("City not found");
            return;

        }

        const latitude =
            geoData.results[0].latitude;

        const longitude =
            geoData.results[0].longitude;

        const cityName =
            geoData.results[0].name;

        const country =
            geoData.results[0].country;


        // Current Weather + Forecast

        const weatherResponse = await fetch(

            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`

        );

        const weatherData =
            await weatherResponse.json();


        displayWeather(
            weatherData,
            cityName,
            country
        );

        displayForecast(
            weatherData
        );

    }

    catch (error) {

        console.log(error);

        alert("Unable to fetch weather");

    }
}


// ======================
// CURRENT WEATHER
// ======================

function displayWeather(
    weatherData,
    cityName,
    country
) {

    const temp =
        weatherData.current_weather.temperature;

    const wind =
        weatherData.current_weather.windspeed;

    const code =
        weatherData.current_weather.weathercode;

    let condition = "Clear Sky";
    let icon = "☀️";

    if (code >= 1 && code <= 3) {
        condition = "Cloudy";
        icon = "☁️";
    }

    if (code >= 51) {
        condition = "Rainy";
        icon = "🌧️";
    }

    changeBackground(condition);

    document.getElementById("weatherResult")
        .innerHTML =

        `
        <h2>${cityName}, ${country}</h2>

        <img src="https://openweathermap.org/img/wn/01d@4x.png">

        <div style="font-size:80px">${icon}</div>

        <h3>${temp}°C</h3>

        <p>
        <strong>Condition:</strong>
        ${condition}
        </p>

        <p>
        <strong>Wind Speed:</strong>
        ${wind} km/h
        </p>

        <p>
        <strong>Weather Code:</strong>
        ${code}
        </p>
    `;
}


// ======================
// 5 DAY FORECAST
// ======================

function displayForecast(data) {

    let html = "";

    for (let i = 0; i < 5; i++) {

        html +=

            `
            <div class="forecast-card">

                <h4>
                ${data.daily.time[i]}
                </h4>

                <p>
                🌡 Max:
                ${data.daily.temperature_2m_max[i]}°C
                </p>

                <p>
                ❄ Min:
                ${data.daily.temperature_2m_min[i]}°C
                </p>

            </div>
        `;
    }

    document.getElementById(
        "forecastContainer"
    ).innerHTML = html;
}


// ======================
// DYNAMIC BACKGROUND
// ======================

function changeBackground(weather) {

    if (weather.includes("Clear")) {

        document.body.style.background =
            "linear-gradient(135deg,#ffb347,#ffcc33)";
    }

    else if (
        weather.includes("Cloud")
    ) {

        document.body.style.background =
            "linear-gradient(135deg,#667eea,#764ba2)";
    }

    else if (
        weather.includes("Rain")
    ) {

        document.body.style.background =
            "linear-gradient(135deg,#232526,#414345)";
    }

}


// ======================
// ENTER KEY SEARCH
// ======================

document
    .getElementById("city")
    .addEventListener("keypress",
        function (event) {

            if (event.key === "Enter") {

                getWeather();

            }

        });


// ======================