const apiKey = "8af46bd237714e17aca40112250907";

function getWeather() {
  const city = document.getElementById("cityInput").value || "London";
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      const weather = data.current;
      const location = data.location;

      const resultHTML = `
        <h2>${location.name}, ${location.country}</h2>
        <img src="${weather.condition.icon}" alt="${weather.condition.text}" />
        <p><strong>${weather.condition.text}</strong></p>
        <p>Temperature: ${weather.temp_c}°C</p>
        <p>Humidity: ${weather.humidity}%</p>
        <p>Wind: ${weather.wind_kph} kph</p>
        <p>Air Quality Index (PM2.5): ${weather.air_quality.pm2_5.toFixed(2)}</p>
      `;

      document.getElementById("weatherResult").innerHTML = resultHTML;
    })
    .catch(error => {
      document.getElementById("weatherResult").innerHTML = `<p style="color:red;">${error.message}</p>`;
    });
}


