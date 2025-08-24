import React, { useState } from "react";
import { loginStudent } from "../../api/StudentApi/StudentApi";
import "./StudentLogin.css";

const StudentLogin = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const result = await loginStudent(form);

      const msg =
        typeof result.message === "object"
          ? JSON.stringify(result.message)
          : result.message;
      setMessage(msg);
      setIsSuccess(result.success);

      if (result.success) {
        localStorage.setItem("studentToken", result.token);
        localStorage.setItem("studentInfo", JSON.stringify(result.user));
        localStorage.setItem("student_id", result.user._id);
        window.location.href = "/student-dashboard";
      }
    } catch (err) {
      setMessage(err.message || "Login failed");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-login-wrapper">
      {/* floating shapes for consistent background */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>

      <div className="student-login-card">
        <h2>Student Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {message && (
          <p className={isSuccess ? "success" : "error"}>{message}</p>
        )}
      </div>
    </div>
  );
};

export default StudentLogin;
