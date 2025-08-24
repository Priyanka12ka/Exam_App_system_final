import React, { useState } from "react";
import { registerStudent } from "../../api/StudentApi/StudentApi";
import "./StudentRegister.css";

const StudentRegister = () => {
  const [form, setForm] = useState({ username: "", contact: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await registerStudent(form);
    setMessage(result.message);
    setIsSuccess(result.success);
  };

  return (
    <div className="student-register-wrapper">
      {/* floating shapes for consistent theme */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>

      <div className="student-register-card">
        <h2>Student Registration</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="username" 
            placeholder="Enter Name" 
            value={form.username} 
            onChange={handleChange} 
            required
          />
          <input 
            type="text"  
            name="contact" 
            placeholder="Enter Contact" 
            value={form.contact} 
            onChange={handleChange} 
            required
          />
          <input 
            type="email"
            name="email"  
            placeholder="Enter Email" 
            value={form.email} 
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
          <button type="submit">Register</button>
        </form>
        {message && (
          <p className={isSuccess ? "success" : "error"}>{message}</p>
        )}
      </div>
    </div>
  );
};

export default StudentRegister;
