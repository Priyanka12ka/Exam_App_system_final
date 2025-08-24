import React from "react";
import "./about.css";

const About = () => {
  return (
    <div className="about-wrapper">
      {/* Floating decorative shapes */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>

      <div className="about-header">
        <h1><span>Smart Assess</span></h1>
        <p>Your trusted platform for online examinations.</p>
      </div>

      <div className="about-content">
        <p className="intro-text" style={{ color: "white" }}>
  The <strong>Exam Management System</strong> is designed to simplify and
  automate the examination process for both students and administrators.
</p>


        <div className="about-cards">
          <div className="about-card">
            <h2>For Admins</h2>
            <ul>
              <li>Manage student registrations</li>
              <li>Schedule subjects and exams</li>
              <li>Add and review questions</li>
              <li>Track and publish results</li>
            </ul>
          </div>

          <div className="about-card">
            <h2>For Students</h2>
            <ul>
              <li>Register and log in securely</li>
              <li>View available exams</li>
              <li>Take exams online</li>
              <li>View results instantly</li>
            </ul>
          </div>
        </div>

        <p className="about-footer">
          Our goal is to provide a fast, user-friendly, and reliable platform
          to handle everything from question creation to result processing.
        </p>
      </div>
    </div>
  );
};

export default About;
