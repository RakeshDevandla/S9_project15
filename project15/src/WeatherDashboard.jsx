import { useState } from "react";

function WeatherDashboard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");

  const handleCheckWeather = () => {
    // Dummy data (you can connect real API later)
    setWeather(`🌤 Weather in ${city}: 30°C, Sunny`);
  };

  return (
    <div className="dashboard">
      <h1>🌦 Weather Portal</h1>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleCheckWeather}>Check Weather</button>

      {weather && <p style={{ marginTop: "15px" }}>{weather}</p>}
    </div>
  );
}

export default WeatherDashboard;