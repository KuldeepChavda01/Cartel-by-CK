import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import axiosInstance from "../api/axios.js";
import { AuthContext } from "../context/AuthContext.jsx";

import "../styles/login.css";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await axiosInstance.post("/auth/login", formData);

      const data = response.data;

      login(data, data.accessToken);

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <h2 className="login-logo">CK Cartel</h2>

          <h1 className="login-heading">Welcome Back</h1>

          <p className="login-text">
            Login to continue exploring premium products.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <input
              className="login-input"
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
            />

            <input
              className="login-input"
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
            />

            {error && <p className="login-error">{error}</p>}

            <button className="login-btn" type="submit">
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
        </div>

        <div className="login-right">
          <div className="login-image">
            <img
              src="https://cdn-icons-png.flaticon.com/512/891/891419.png"
              alt="shopping"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
