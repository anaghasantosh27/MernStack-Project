import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/admin/Login",
        formData
      );

      setMessage("Login successful!");
      setIsSuccess(true);
      console.log("Login response:", res.data);

    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
      setIsSuccess(false);
      console.error("Login error:", error);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>

        {message && (
          <p className={isSuccess ? "success" : "error"}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;