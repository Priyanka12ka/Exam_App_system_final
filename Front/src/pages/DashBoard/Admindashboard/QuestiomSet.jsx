import React, { useEffect, useState } from "react";
import {
  getAllQuestionSets,
  addQuestionSet,
  updateQuestionSet,
  deleteQuestionSet,
  getQuestionsInSet,
  addQuestionToSet,
  removeQuestionFromSet,
  getAllQuestions,
} from "../../../api/AdminApi/QuestionSetApi";

const QuestionSetManager = () => {
  const [sets, setSets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [questions, setQuestions] = useState([]);
  const [selectedSetId, setSelectedSetId] = useState(null);
  const [newQuestionId, setNewQuestionId] = useState("");
  const [allQuestions, setAllQuestions] = useState([]);

  useEffect(() => {
    fetchSets();
    fetchAllQuestions();
  }, []);

  const fetchSets = async () => {
    setLoading(true);
    try {
      const res = await getAllQuestionSets();
      setSets(res.data || []);
    } catch (err) {
      alert(err.msg || "Failed to fetch sets");
    } finally {
      setLoading(false);
    }
  };

  const fetchAllQuestions = async () => {
    try {
      const res = await getAllQuestions();
      setAllQuestions(res.data || []);
    } catch (err) {
      console.error("Failed to load questions", err);
    }
  };

  const handleAddSet = async () => {
    if (!newTitle.trim()) return alert("Enter a title");
    try {
      const res = await addQuestionSet(newTitle);
      alert(res.msg);
      setNewTitle("");
      fetchSets();
    } catch (err) {
      alert(err.msg || "Failed to add set");
    }
  };

  const handleUpdateSet = async (id) => {
    if (!editTitle.trim()) return alert("Enter a title");
    try {
      const res = await updateQuestionSet(id, editTitle);
      alert(res.msg);
      setEditId(null);
      setEditTitle("");
      fetchSets();
    } catch (err) {
      alert(err.msg || "Failed to update set");
    }
  };

  const handleDeleteSet = async (id) => {
    if (!window.confirm("Delete this set?")) return;
    try {
      const res = await deleteQuestionSet(id);
      alert(res.msg);
      fetchSets();
    } catch (err) {
      alert(err.msg || "Failed to delete set");
    }
  };

  const handleViewQuestions = async (setId) => {
    try {
      setSelectedSetId(setId);
      const res = await getQuestionsInSet(setId);
      setQuestions(res.data || []);
    } catch (err) {
      alert(err.msg || "Failed to fetch questions");
    }
  };

  const handleAddQuestionToSet = async () => {
    if (!newQuestionId) return alert("Select a question");
    try {
      const res = await addQuestionToSet(selectedSetId, newQuestionId);
      alert(res.msg);
      setNewQuestionId("");
      handleViewQuestions(selectedSetId);
    } catch (err) {
      alert(err.msg || "Failed to add question");
    }
  };

  const handleRemoveQuestion = async (setID, questionID) => {
    if (!window.confirm("Remove this question?")) return;
    try {
      const res = await removeQuestionFromSet(setID, questionID);
      alert(res.msg);
      handleViewQuestions(setID);
    } catch (err) {
      alert(err.msg || "Failed to remove question");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Question Set Manager</h3>

      {/* Add New Set */}
      <div className="d-flex mb-3 align-items-end">
        <div className="me-2 flex-grow-1">
          <label htmlFor="newSetTitle" className="form-label">
            New Set Title
          </label>
          <input
            id="newSetTitle"
            type="text"
            className="form-control"
            placeholder="Enter new set title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={handleAddSet}>
          Add Set
        </button>
      </div>

      {/* Question Sets Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sets.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">
                  No sets available
                </td>
              </tr>
            ) : (
              sets.map((s, index) => (
                <tr key={s.setId}>
                  <td>{index + 1}</td>
                  <td>
                    {editId === s.setId ? (
                      <input
                        type="text"
                        className="form-control"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                      />
                    ) : (
                      s.title
                    )}
                  </td>
                  <td>
                    {editId === s.setId ? (
                      <>
                        <button
                          className="btn btn-outline-primary me-2"
                          onClick={() => handleUpdateSet(s.setId)}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-outline-secondary"
                          onClick={() => {
                            setEditId(null);
                            setEditTitle("");
                          }}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-outline-warning me-2"
                          style={{ border: "2px solid orange", color: "orange" }}
                          onClick={() => {
                            setEditId(s.setId);
                            setEditTitle(s.title);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-outline-danger me-2"
                          style={{ border: "2px solid red", color: "red" }}
                          onClick={() => handleDeleteSet(s.setId)}
                        >
                          Delete
                        </button>
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => handleViewQuestions(s.setId)}
                        >
                          View
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {/* Questions in Set */}
      {selectedSetId && (
        <div className="card p-3 mt-4">
          <h5>Questions in Set</h5>

          {/* Add Question to Set */}
          <div className="d-flex mb-2 align-items-end">
            <div className="me-2 flex-grow-1">
              <label htmlFor="selectQuestion" className="form-label">
                Select Question
              </label>
              <select
                id="selectQuestion"
                className="form-control"
                value={newQuestionId}
                onChange={(e) => setNewQuestionId(e.target.value)}
              >
                <option value="">-- Select a Question --</option>
                {allQuestions.map((q) => (
                  <option key={q.question_id} value={q.question_id}>
                    {q.question_text.length > 60
                      ? q.question_text.slice(0, 60) + "..."
                      : q.question_text}
                  </option>
                ))}
              </select>
            </div>
            <button
              className="btn btn-outline-primary"
              onClick={handleAddQuestionToSet}
            >
              Add Question
            </button>
          </div>

          {/* Questions Table */}
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>#</th>
                <th>Question</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {questions.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">
                    No questions in this set
                  </td>
                </tr>
              ) : (
                questions.map((q, index) => (
                  <tr key={q.setQuestionID}>
                    <td>{index + 1}</td>
                    <td>{q.question_text}</td>
                    <td>
                      <button
                        className="btn btn-outline-danger"
                        onClick={() =>
                          handleRemoveQuestion(selectedSetId, q.questionID)
                        }
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default QuestionSetManager;
