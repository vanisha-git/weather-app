import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = "e90e06ab020193594d6049156bee5508";

  const getWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="weather-card">
        <h1>🌤 Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {weather && weather.main && (
          <div className="weather-info">
            <h2>{weather.name}</h2>
            <h1>{Math.round(weather.main.temp)}°C</h1>
            <p>{weather.weather[0].main}</p>

            <div className="details">
              <div>
                <h3>💧 Humidity</h3>
                <p>{weather.main.humidity}%</p>
              </div>

              <div>
                <h3>🌬 Wind</h3>
                <p>{weather.wind.speed} km/h</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;