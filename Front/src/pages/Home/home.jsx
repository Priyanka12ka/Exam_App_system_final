import React from 'react';
import './home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Floating background shapes */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>

      <div className="hero-content">
        <h1 className="typewriter">Welcome to Smart Assess</h1>
        <p className="subtitle">
          Your complete online examination platform — fast, secure, and easy to use.
        </p>
        <a href="/about" className="cta-btn">
          Learn More
        </a>
      </div>
    </div>
  );
};

export default Home;
