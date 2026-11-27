const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');

searchBtn.addEventListener('click', getWeather);

cityInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    getWeather();
  }
});

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    weatherResult.innerHTML = '<p>Please enter a city name</p>';
    return;
  }

  weatherResult.innerHTML = '<p>Loading...</p>';

  try {
    // Step 1: Get latitude & longitude of city
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geoRes.json();

    if (geoData.results.length === 0) {
      weatherResult.innerHTML = '<p>City not found</p>';
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Get weather for that location
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weatherData = await weatherRes.json();
    const weather = weatherData.current_weather;

    weatherResult.innerHTML = `
      <h2>${name}, ${country}</h2>
      <p>Temperature: ${weather.temperature}°C</p>
      <p>Wind Speed: ${weather.windspeed} km/h</p>
      <p>Weather Code: ${weather.weathercode}</p>
    `;
  } catch (error) {
    weatherResult.innerHTML = '<p>Something went wrong. Try again.</p>';
  }
}
