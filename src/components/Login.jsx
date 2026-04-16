import { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="container">
      
      {/* Tabs */}
      <div className="tabs">
        <button 
          className={activeTab === "login" ? "active" : ""}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>

        <button 
          className={activeTab === "signup" ? "active" : ""}
          onClick={() => setActiveTab("signup")}
        >
          Signup
        </button>
      </div>

      {/* Form */}
      <div className="form-box">
        <h2>Login Form</h2>

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <div className="forgot">Forgot password?</div>

        <button className="login-btn">Login</button>

        <p>
          Not a member? <span>Signup now</span>
        </p>
      </div>

    </div>
  );
}

export default App;