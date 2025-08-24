import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin-login");
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className="d-flex" style={{ paddingTop: "60px" }}>

      <div 
        className="d-flex flex-column bg-light p-3 position-fixed" style={{ width: "220px", height: "100vh",  top: 0, left: 0, overflowY: "auto" }}>
        <h4 className="text-center mb-4" style={{ color: "black" }}>Admin Panel</h4>
        <button className="btn btn-outline-primary mb-4" onClick={() => handleNavigate("manage-home")}>Home</button>
        <button className="btn btn-outline-primary mb-4" onClick={() => handleNavigate("manage-subject")}>Manage Subject</button>
        <button className="btn btn-outline-primary mb-4" onClick={() => handleNavigate("manage-questions")}>Manage Questions</button>
        
       
        <button className="btn btn-outline-primary mb-4" onClick={() => handleNavigate("manage-questionset")}>Manage Question-Set</button>
         <button className="btn btn-outline-primary mb-4" onClick={() => handleNavigate("manage-exam")}>Manage Exam</button>
        <button className="btn btn-outline-primary mb-4" onClick={() => handleNavigate("manage-schedule")}>Manage Schedule</button>
        
          <button className="btn btn-outline-primary mb-4" onClick={() => handleNavigate("manage-AssignSchedule")}>Assign Schedule</button>
         <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>

      <div 
        className="flex-grow-1 p-4" 
        style={{ marginLeft: "220px", width: "calc(100% - 220px)", minHeight: "100vh", overflowY: "auto" }}
      >
        
  
        <div className="bg-white p-4 rounded shadow-sm h-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
