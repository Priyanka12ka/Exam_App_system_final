import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudentSchedule } from "../../../api/StudentApi/Stud_ScheduleApi";

const StudentSchedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const studentId = localStorage.getItem("student_id");

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const data = await getStudentSchedule();
        setSchedules(data);
      } catch (err) {
        setError("Oops !!! No schedule Assign to You");
      } finally {
        setLoading(false);
      }
    };
    fetchSchedule();
  }, []);

  const handleStartExam = (schedule_id, durationMinutes) => {
    if (!studentId) {
      alert("Student ID not found. Please login again.");
      return;
    }

    localStorage.setItem("exam_schedule_id", schedule_id);
    localStorage.setItem("exam_durationMinutes", durationMinutes);

    navigate("/student-dashboard/start-exam", {
      state: { schedule_id, stud_id: studentId, durationMinutes },
    });
  };

  if (loading) {
    return (
      <div className="text-center mt-4">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

 if (error) {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" , background: "linear-gradient(135deg, skyblue)"}}>
      <div className="card shadow-sm p-4 text-center" style={{ maxWidth: "400px", width: "100%"  }}>
        <h5 className="mb-0" style={{ color: "#555" }}>{error}</h5>
      </div>
    </div>
  );
}

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">My Exam Schedule</h2>
      {schedules.length === 0 ? (
        <p className="text-center">No scheduled exams available.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead>
              <tr>
                <th>Date</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Exam</th>
                <th>Subject</th>
                <th>Total Marks</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((sch) => (
                <tr key={sch.schedule_id}>
                  <td>{sch.exam_date}</td>
                  <td>{sch.start_time}</td>
                  <td>{sch.end_time}</td>
                  <td>{sch.exam_title}</td>
                  <td>{sch.subject_name}</td>
                  <td>{sch.total_marks}</td>
                  <td>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() =>
                        handleStartExam(sch.schedule_id, sch.duration || 30)
                      }
                    >
                      Start Exam
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentSchedule;
