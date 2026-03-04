import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">MyApp</h1>

      <div className="nav-links">
        <Link to="/Register">
          <button className="register-btn">Register</button>
        </Link>

        <Link to="/Login">
          <button className="login-btn">Login</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;