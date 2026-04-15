import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <div className="container">
      <div className="tabs">
        <button className="active">Login</button>
        <button>Signup</button>
      </div>

      <h2>Login Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="forgot">
          <a href="#">Forgot password?</a>
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>

      <p className="signup-text">
        Not a member? <a href="#">Signup now</a>
      </p>
    </div>
  );
};

export default Login;