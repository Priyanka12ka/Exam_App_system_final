import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  fetchSubjects,
  fetchExams,
  addExam,
  updateExam,
  deleteExam,
} from "../../../api/AdminApi/ExamApi";

const Exam = () => {
  const [subjects, setSubjects] = useState([]);
  const [exams, setExams] = useState([]);
  const [formData, setFormData] = useState({
    exam_id: "",
    title: "",
    subject_id: "",
    total_marks: "",
    per_question_marks: "",
  });

  const loadData = async () => {
    try {
      const subjRes = await fetchSubjects();
      const subjArray = Array.isArray(subjRes.data) ? subjRes.data : subjRes.data?.data || [];
      setSubjects(subjArray);

      const examRes = await fetchExams();
      const examArray = Array.isArray(examRes.data) ? examRes.data : examRes.data?.data || [];
      setExams(examArray);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addExam(formData);
      alert("Exam added successfully");
      setFormData({ exam_id: "", title: "", subject_id: "", total_marks: "", per_question_marks: "" });
      loadData();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to add exam");
    }
  };

  const handleUpdate = async () => {
    try {
      await updateExam(formData);
      alert("Exam updated successfully");
      setFormData({ exam_id: "", title: "", subject_id: "", total_marks: "", per_question_marks: "" });
      loadData();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to update exam");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExam(id);
      alert("Exam deleted successfully");
      loadData();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to delete exam");
    }
  };

  const handleEdit = (exam) => {
    setFormData({
      exam_id: exam.exam_id,
      title: exam.title || "",
      subject_id: exam.subject_id,
      total_marks: exam.total_marks,
      per_question_marks: exam.per_question_marks,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container">
      <h1 className="text-center mt-1 mb-3">Manage Exams</h1>

   
     <form onSubmit={handleSubmit} className="mb-5">
  <div className="mb-3">
    <label htmlFor="examTitle" className="form-label">Exam Title</label>
    <input
      type="text"
      id="examTitle"
      name="title"
      placeholder="Enter Exam Title"
      className="form-control"
      value={formData.title}
      onChange={handleChange}
      required
    />
  </div>

  <div className="mb-3">
    <label htmlFor="subjectSelect" className="form-label">Select Subject</label>
    <select
      id="subjectSelect"
      name="subject_id"
      className="form-control"
      value={formData.subject_id}
      onChange={handleChange}
      required
      style={{ appearance: "none" }}
    >
      <option value="">Select Subject</option>
      {subjects.map((subject) => (
        <option key={subject.subject_id} value={subject.subject_id}>
          {subject.name}
        </option>
      ))}
    </select>
  </div>

  <div className="mb-3">
    <label htmlFor="totalMarks" className="form-label">Total Marks</label>
    <input
      type="number"
      id="totalMarks"
      name="total_marks"
      placeholder="Enter Total Marks"
      className="form-control"
      value={formData.total_marks}
      onChange={handleChange}
      required
    />
  </div>

  <div className="mb-3">
    <label htmlFor="marksPerQuestion" className="form-label">Marks per Question</label>
    <input
      type="number"
      id="marksPerQuestion"
      name="per_question_marks"
      placeholder="Enter Marks per Question"
      className="form-control"
      value={formData.per_question_marks}
      onChange={handleChange}
      required
    />
  </div>

  <button type="submit" className="btn btn-primary me-2">Add Exam</button>
  {formData.exam_id && (
    <button
      type="button"
      onClick={handleUpdate}
      className="btn btn-warning"
    >
      Update Exam
    </button>
  )}
</form>


  
      <table className="table table-light">
        <thead>
          <tr>
            <th>Sr.No</th>
            <th>Title</th>
            <th>Subject</th>
            <th>Total Marks</th>
            <th>Marks per Question</th>
            <th>Delete</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
  {exams.map((exam, index) => (
    <tr key={exam.exam_id}>
      <td>{index + 1}</td>
      <td>{exam.title}</td>
      <td>{exam.subject_name || "N/A"}</td>
      <td>{exam.total_marks}</td>
      <td>{exam.per_question_marks}</td>
      <td>
        <button onClick={() => handleDelete(exam.exam_id)} className="btn btn-outline-danger">
          Delete
        </button>
      </td>
      <td>
        <button onClick={() => handleUpdate(exam)} className="btn btn-outline-warning">
          Update
        </button>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
  );
};

export default Exam;
