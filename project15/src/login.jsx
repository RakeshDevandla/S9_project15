import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      onLogin("admin");
    } 
    else if (username === "weather" && password === "weather123") {
      onLogin("weather");
    } 
    else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">
      <h2>Login Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p className="hint">
        
      </p>
    </div>
  );
}

export default Login;