import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/home";
import About from "../pages/About/about";
import Contact from "../pages/Contactus/contact";
import AdminLogin from "../pages/Login/AdminLogin";
import StudentRegister from "../pages/Login/StudentRegister";
import StudentLogin from "../pages/Login/StudentLogin";

import AdminDashboard from "./DashBoard/Admindashboard/Dashboard";
import DashboardHome from "./DashBoard/Admindashboard/DashboardHome";
import ManageQuestions from "./DashBoard/Admindashboard/Question";
import Subject from "./DashBoard/Admindashboard/Subject";
import Exam from "./DashBoard/Admindashboard/Exam";
import QuestionSetManager from "./DashBoard/Admindashboard/QuestiomSet";
import ManageSchedule from "./DashBoard/Admindashboard/Schedule";
import AssignSchedule from "./DashBoard/Admindashboard/AssignSchToStud";

import StudentDashboard from "./DashBoard/Studentdashboard/Stud_dashboard";
import StudentHome from "./DashBoard/Studentdashboard/Stud_Home";
import StudentSchedule from "./DashBoard/Studentdashboard/Stud_schedule";
import ExamPage from "./DashBoard/Studentdashboard/StartExam";
import StudentResults from "./DashBoard/Studentdashboard/GenerateRsult";
import ViewProfile from "./DashBoard/Studentdashboard/ViewProfile";

const PagesRoutes = () => {
  return (
    <Routes>
     
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/student-register" element={<StudentRegister />} />
      <Route path="/student-login" element={<StudentLogin />} />

      <Route path="/admin-dashboard" element={<AdminDashboard />}>
        <Route index element={<DashboardHome />} />
        <Route path="manage-home" element={<DashboardHome />} />
        <Route path="manage-questions" element={<ManageQuestions />} />
        <Route path="manage-subject" element={<Subject />} />
        <Route path="manage-exam" element={<Exam />} />
        <Route path="manage-questionset" element={<QuestionSetManager />} />
        <Route path="manage-schedule" element={<ManageSchedule />} />
        <Route path="manage-assignschedule" element={<AssignSchedule />} />
      </Route>

      <Route path="/student-dashboard" element={<StudentDashboard />}>
        <Route index element={<StudentHome />} />
        <Route path="stud-home" element={<StudentHome />} />
        <Route path="view-schedule" element={<StudentSchedule />} />
        <Route path="start-exam" element={<ExamPage />} />
        <Route path="view-result" element={<StudentResults />} />
         <Route path="view-profile" element={<ViewProfile />} />
      </Route>

      
      <Route path="*" element={<div className="text-center mt-5">Page Not Found</div>} />
    </Routes>
  );
};

export default PagesRoutes;
