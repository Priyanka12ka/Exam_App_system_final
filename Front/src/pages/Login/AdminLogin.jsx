import React, { useState } from "react";
import { adminLogin } from "../../api/AdminApi/AdminApi";
import './AdminLogin.css';

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await adminLogin(email, password);
      if (res.token) {
        localStorage.setItem("token", res.token);
        alert(res.msg || "Login successful");
        window.location.href = "/admin-dashboard";
      } else {
        setError(res.error?.msg || "Login failed");
      }
    } catch (err) {
      setError(err.error?.msg || err.msg || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Floating shapes for consistency with other pages */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>

      <form onSubmit={handleSubmit}>
        <h2>Admin Login</h2>
        {error && <p className="error-msg">{error}</p>}

        <input 
          type="email" 
          placeholder="Enter Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />

        <input 
          type="password" 
          placeholder="Enter Password" 
          value={password}  
          onChange={(e) => setPassword(e.target.value)} 
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
