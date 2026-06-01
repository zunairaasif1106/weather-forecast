const apiKey = "de97d90677585f7bc6c116f92c589e38";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading"); 

    async function getWeather(city) {
  if (loading && loading.style) loading.style.display = "block";
  weatherCard.innerHTML = "";

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found or API issue");
    }

    const data = await response.json();

    const name = data.name;
    const country = data.sys.country;
    const temp = data.main.temp;
    const feelsLike = data.main.feels_like;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const weather = data.weather[0];

    weatherCard.innerHTML = `
      <h2>${name}, ${country}</h2>
      <img src="https://openweathermap.org/img/wn/${weather.icon}@2x.png" />
      <h1>${Math.round(temp)}°C</h1>
      <p class="desc">${weather.description}</p>

      <div class="card-stats">
        <div><strong>Feels</strong><span>${Math.round(feelsLike)}°C</span></div>
        <div><strong>Humidity</strong><span>${humidity}%</span></div>
        <div><strong>Wind</strong><span>${windSpeed} m/s</span></div>
      </div>
    `;

      } catch (err) {
        weatherCard.innerHTML = `<p style="color:red;">${err.message}</p>`;
    } finally {
      if (loading && loading.style) loading.style.display = "none";
    }

}

searchBtn.onclick = () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
};

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") getWeather(cityInput.value.trim());
}
);  