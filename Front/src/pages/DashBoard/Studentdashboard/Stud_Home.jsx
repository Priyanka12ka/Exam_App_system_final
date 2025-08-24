import React, { useEffect, useState } from "react";
import './StudentDashboard.css'; 

const StudentHome = () => {
  const [studentName, setStudentName] = useState("");
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    
    const studentInfo = localStorage.getItem("studentInfo");
    if (studentInfo) {
      const student = JSON.parse(studentInfo);
      setStudentName(student.name || student.username || "Student");
    }

    
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good Morning");
    } else if (hour < 18) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }
  }, []);

  return (
    <div className="dashboard-container">
      <div className="welcome-card">
        <h1>{greeting}, {studentName}!</h1>
        <p>Welcome to your Student Dashboard. Wishing you a productive day ahead!</p>
      </div>
    </div>
  );
};

export default StudentHome;
