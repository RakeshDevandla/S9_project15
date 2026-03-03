import { useState } from "react";
import Login from "./Login";
import AdminDashboard from "./AdminDashboard.jsx";
import WeatherDashboard from "./WeatherDashboard";

function App() {
  const [role, setRole] = useState(null);

  return (
    <div>
      {!role && <Login onLogin={setRole} />}
      {role === "admin" && <AdminDashboard />}
      {role === "weather" && <WeatherDashboard />}
    </div>
  );
}

export default App;