const apiKey = 'ee9290d40ec5b66aaa053104812c665a'; // Replace with your OpenWeatherMap API key

function displayWeather(data) {
  const weatherDiv = document.getElementById('weatherResult');
  const { name, main, weather, wind } = data;

  weatherDiv.innerHTML = `
    <h2>Weather in ${name}</h2>
    <p><strong>${weather[0].main}:</strong> ${weather[0].description}</p>
    <p>🌡️ Temperature: ${main.temp} °C</p>
    <p>💧 Humidity: ${main.humidity}%</p>
    <p>🌬️ Wind Speed: ${wind.speed} m/s</p>
  `;
}

function showError(message) {
  document.getElementById('weatherResult').innerHTML = `<p style="color:red">${message}</p>`;
}

function getWeatherByCity() {
  const city = document.getElementById('locationInput').value;
  if (!city) {
    showError("Please enter a city name.");
    return;
  }
  fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
}

function getWeatherByGeolocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`);
    }, () => showError("Geolocation failed or denied."));
  } else {
    showError("Geolocation is not supported by this browser.");
  }
}

function fetchWeather(url) {
  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("Location not found.");
      return response.json();
    })
    .then(data => displayWeather(data))
    .catch(error => showError(error.message));
}
