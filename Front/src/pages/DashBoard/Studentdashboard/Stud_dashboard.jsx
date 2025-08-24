import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    navigate("/student-login");
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className="d-flex" style={{ paddingTop: "60px" }}>
      {/* Sidebar */}
      <div
        className="d-flex flex-column bg-light p-3 position-fixed"
        style={{
          width: "220px",
          height: "100vh",
          top: 0,
          left: 0,
          overflowY: "auto",
        }}
      >
        <h4 className="text-center mb-4" style={{ color: "black" }}>
          Student Panel
        </h4>
        <button
          className="btn btn-outline-primary mb-3"
          onClick={() => handleNavigate("stud-home")}
        >
          Home
        </button>
         <button
          className="btn btn-outline-primary mb-3"
          onClick={() => handleNavigate("view-profile")}
        >
          View Profile
        </button>
        <button
          className="btn btn-outline-primary mb-3"
          onClick={() => handleNavigate("view-schedule")}
        >
          View Schedule
        </button>
        <button
          className="btn btn-outline-primary mb-3"
          onClick={() => handleNavigate("view-result")}
        >
          View Result
        </button>
       
        <button className="btn btn-danger mt-auto" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Content */}
      <div
        className="flex-grow-1 p-4"
        style={{
          marginLeft: "220px",
          width: "calc(100% - 220px)",
          minHeight: "100vh",
          overflowY: "auto",
        }}
      >
        <div className="bg-white p-4 rounded shadow-sm h-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
