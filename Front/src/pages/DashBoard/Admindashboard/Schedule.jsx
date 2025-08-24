import React, { useEffect, useState } from "react";
import {
  fetchSchedules,
  addSchedule,
  updateSchedule,
  deleteSchedule,
  fetchExams,
  fetchSubjects,
  fetchQuestionSets
} from "../../../api/AdminApi/ScheduleApi";

const Schedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [questionSets, setQuestionSets] = useState([]);

  const [formData, setFormData] = useState({
    schedule_id: "",
    date: "",
    start_time: "",
    end_time: "",
    exam_id: "",
    setID: ""
  });

  const loadAllData = async () => {
    try {
      const schRes = await fetchSchedules();
      const examRes = await fetchExams();
      const subjRes = await fetchSubjects();
      const qsRes = await fetchQuestionSets();

      setSchedules(schRes.data || []);
      setExams(examRes.data || []);
      setSubjects(subjRes.data || []);
      setQuestionSets(qsRes.data || []);
    } catch (err) {
      console.error("Error loading schedules:", err);
    }
  };

  useEffect(() => { 
    loadAllData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.schedule_id) {
        await updateSchedule(formData);
        alert("Schedule updated");
      } else {
        await addSchedule(formData);
        alert("Schedule added");
      }
      setFormData({ schedule_id: "", date: "", start_time: "", end_time: "", exam_id: "", setID: "" });
      loadAllData();
    } catch (err) {
      alert(err.response?.data?.msg || "Failed");
    }
  };

  const handleEdit = (schedule) => {
    setFormData({
      schedule_id: schedule.schedule_id,
      date: schedule.date,
      start_time: schedule.start_time,
      end_time: schedule.end_time,
      exam_id: schedule.exam_id,
      setID: schedule.setID
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete schedule?")) return;
    await deleteSchedule(id);
    alert("Deleted");
    loadAllData();
  };

  const getExamDisplay = (exam_id) => {
    const exam = exams.find((e) => e.exam_id === exam_id);
    if (!exam) return `Exam ${exam_id}`;
    const subj = subjects.find((s) => s.subject_id === exam.subject_id);
    return `${exam.title || "Untitled"} (${subj ? subj.name : "No Subject"})`;
  };

  const getQuestionSetName = (setID) => {
    const qs = questionSets.find((s) => s.setId === setID);
    return qs ? qs.title : `Set ${setID}`;
  };

  return (
    <div className="container">
      <h2 className="mt-3 mb-3">Manage Schedules</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2">
          <label htmlFor="date" className="form-label">Date</label>
          <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} className="form-control" required  />
        </div>

        <div className="mb-2">
          <label htmlFor="start_time" className="form-label">Start Time</label>
          <input  type="time" id="start_time" name="start_time" value={formData.start_time} onChange={handleChange} className="form-control"  required/>
        </div>

        <div className="mb-2">
          <label htmlFor="end_time" className="form-label">End Time</label>
          <input type="time" id="end_time"name="end_time" value={formData.end_time} onChange={handleChange}  className="form-control" required />
        </div>

        <div className="mb-2">
          <label htmlFor="exam_id" className="form-label">Select Exam</label>
          <select id="exam_id"  name="exam_id" value={formData.exam_id} onChange={handleChange} className="form-control" required >
            <option value="">Select Exam</option>
            {exams.map((exam) => {
              const subj = subjects.find((s) => s.subject_id === exam.subject_id);
              return (
                <option key={exam.exam_id} value={exam.exam_id}>
                  {exam.title} ({subj ? subj.name : "No Subject"})
                </option>
              );
            })}
          </select>
        </div>

        <div className="mb-2">
          <label htmlFor="setID" className="form-label">Select Question Set</label>
          <select id="setID" name="setID" value={formData.setID} onChange={handleChange} className="form-control" required  >
            <option value="">Select Question Set</option>
            {questionSets.map((qs) => (
              <option key={qs.setId} value={qs.setId}>
                {qs.title}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          {formData.schedule_id ? "Update Schedule" : "Add Schedule"}
        </button>
      </form>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Start</th>
            <th>End</th>
            <th>Exam (Subject)</th>
            <th>Set</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {schedules.length === 0 && (
            <tr>
              <td colSpan="7" className="text-center">No schedules</td>
            </tr>
          )}
          {schedules.map((sch,index) => (
            <tr key={sch.schedule_id}>
              <td>{index+1}</td>
              <td>{sch.date}</td> 
              <td>{sch.start_time}</td>
              <td>{sch.end_time}</td>
              <td>{getExamDisplay(sch.exam_id)}</td>
              <td>{getQuestionSetName(sch.setID)}</td>
              <td>
                <button className="btn btn-outline-warning me-2"   style={{ border: "2px solid orange", color: "orange" }} onClick={() => handleEdit(sch)}>Update</button>
                <button className="btn btn-outline-danger"   style={{ border: "2px solid red", color: "red" }} onClick={() => handleDelete(sch.schedule_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Schedule;
