import React, { useEffect, useState } from "react";
import './Question_style.css';
import {
  fetchSubjects,
  fetchQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion
} from "../../../api/AdminApi/QuestionApi";

const Question = () => {
  const [questions, setQuestions] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    question_id: "",
    subject_id: "",
    question_text: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    answer: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const questionsPerPage = 10;

  const loadData = async () => {
    try {
      const subjectsData = await fetchSubjects();
      const questionsData = await fetchQuestions();
      setSubjects(subjectsData);
      setQuestions(questionsData);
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
      await addQuestion(formData);
      alert("Question added successfully");
      setFormData({
        question_id: "",
        subject_id: "",
        question_text: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        answer: "",
      });
      loadData();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to add question");
    }
  };

  const handleUpdate = async () => {
    try {
      await updateQuestion(formData);
      alert("Question updated successfully");
      setFormData({
        question_id: "",
        subject_id: "",
        question_text: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        answer: "",
      });
      loadData();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to update question");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteQuestion(id);
      alert("Question deleted successfully");
      loadData();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to delete question");
    }
  };

  const handleEdit = (question) => {
    setFormData(question);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Pagination 
  const indexOfLastQuestion = currentPage * questionsPerPage;
  const indexOfFirstQuestion = indexOfLastQuestion - questionsPerPage;
  const currentQuestions = questions.slice(indexOfFirstQuestion, indexOfLastQuestion);
  const totalPages = Math.ceil(questions.length / questionsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container">
      <h1 className="text-center mt-1 mb-3">Manage Questions</h1>

      <form onSubmit={handleSubmit} className="mb-5">
  {/* Subject dropdown */}
  <div className="mb-3">
    <label htmlFor="subject_id" className="form-label">Select Subject</label>
    <select
      id="subject_id"
      name="subject_id"
      value={formData.subject_id}
      onChange={handleChange}
      className="form-select"
      required
    >
      <option value="">-- Choose Subject --</option>
      {subjects.map((subject) => (
        <option key={subject.subject_id} value={subject.subject_id}>
          {subject.name}
        </option>
      ))}
    </select>
  </div>

  {/* Question text */}
  <div className="mb-3">
    <label htmlFor="question_text" className="form-label">Question</label>
    <input
      type="text"
      id="question_text"
      name="question_text"
      className="form-control"
      value={formData.question_text}
      onChange={handleChange}
      required
    />
  </div>

  {/* Options in 2 columns */}
  <div className="row">
    <div className="col-md-6 mb-3">
      <label htmlFor="option1" className="form-label">Option 1</label>
      <input
        type="text"
        id="option1"
        name="option1"
        className="form-control"
        value={formData.option1}
        onChange={handleChange}
        required
      />
    </div>
    <div className="col-md-6 mb-3">
      <label htmlFor="option2" className="form-label">Option 2</label>
      <input
        type="text"
        id="option2"
        name="option2"
        className="form-control"
        value={formData.option2}
        onChange={handleChange}
        required
      />
    </div>
  </div>

  <div className="row">
    <div className="col-md-6 mb-3">
      <label htmlFor="option3" className="form-label">Option 3</label>
      <input
        type="text"
        id="option3"
        name="option3"
        className="form-control"
        value={formData.option3}
        onChange={handleChange}
        required
      />
    </div>
    <div className="col-md-6 mb-3">
      <label htmlFor="option4" className="form-label">Option 4</label>
      <input
        type="text"
        id="option4"
        name="option4"
        className="form-control"
        value={formData.option4}
        onChange={handleChange}
        required
      />
    </div>
  </div>

  {/* Answer */}
  <div className="mb-3">
    <label htmlFor="answer" className="form-label">Correct Answer</label>
    <input
      type="text"
      id="answer"
      name="answer"
      className="form-control"
      value={formData.answer}
      onChange={handleChange}
      required
    />
  </div>

  {/* Buttons */}
  <button type="submit" className="btn btn-primary me-2">Add Question</button>
  {formData.question_id && (
    <button type="button" onClick={handleUpdate} className="btn btn-warning">
      Update Question
    </button>
  )}
</form>



      <table className="table table-light">
        <thead>
          <tr>
            <th>Sr.No</th>
            <th>Subject</th>
            <th>Question</th>
            <th>Options</th>
            <th>Answer</th>
            <th>Delete</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {currentQuestions.length > 0 ? (
            currentQuestions.map((question, index) => (
              <tr key={question.question_id}>
                <td>{indexOfFirstQuestion + index + 1}</td>
                <td>{subjects.find((sub) => sub.subject_id === question.subject_id)?.name || "Unknown"}</td>
                <td>{question.question_text}</td>
                <td>{question.option1}, {question.option2}, {question.option3}, {question.option4}</td>
                <td>{question.answer}</td>
                <td>
                  <button
                    className="btn"
                    style={{ border: "2px solid red", color: "red" }}
                    onClick={() => handleDelete(question.question_id)}
                  >
                    Delete
                  </button>
                </td>
                <td>
                  <button
                    className="btn"
                    style={{ border: "2px solid orange", color: "orange" }}
                    onClick={() => handleEdit(question)}
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">No Questions Found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="d-flex justify-content-center mt-3">
        <nav>
          <ul className="pagination">
            {[...Array(totalPages).keys()].map((page) => (
              <li 
                key={page} 
                className={`page-item ${currentPage === page + 1 ? "active" : ""}`}
              >
                <button 
                  className="page-link" 
                  onClick={() => handlePageChange(page + 1)}
                >
                  {page + 1}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Question;
