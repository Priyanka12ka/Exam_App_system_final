import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  getAllSubjects,
  addSubject,
  updateSubject,
  deleteSubject,
} from "../../../api/AdminApi/Subject";

const Subject = () => {
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({ subject_id: "", name: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const subjectsPerPage = 10;

  
  const fetchSubjects = async () => {
    try {
      const res = await getAllSubjects();
      setSubjects(res.data.data || []);
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addSubject(formData);
      alert("Subject added successfully");
      setFormData({ subject_id: "", name: "" });
      fetchSubjects();
      setCurrentPage(1); 
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to add subject");
    }
  };

  const handleUpdate = async () => {
    try {
      await updateSubject(formData);
      alert("Subject updated successfully");
      setFormData({ subject_id: "", name: "" });
      fetchSubjects();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to update subject");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteSubject(id);
      alert("Subject deleted successfully");
      fetchSubjects();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to delete subject");
    }
  };

  const handleEdit = (subject) => {
    setFormData(subject);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Pagination 
  const totalPages = Math.ceil(subjects.length / subjectsPerPage);
  const indexOfLastSubject = currentPage * subjectsPerPage;
  const indexOfFirstSubject = indexOfLastSubject - subjectsPerPage;
  const paginatedSubjects = subjects.slice(indexOfFirstSubject, indexOfLastSubject);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="container">
      <h1 className="text-center mt-1 mb-3">Manage Subjects</h1>

      
      <form onSubmit={handleSubmit} className="mb-5">
  <div className="mb-3">
    <label htmlFor="subjectName" className="form-label">
      Subject Name
    </label>
    <input
      type="text"
      id="subjectName"
      name="name"
      placeholder="Enter Subject Name"
      className="form-control"
      value={formData.name}
      onChange={handleChange}
      required
    />
  </div>

  <button type="submit" className="btn btn-primary me-2">
    Add Subject
  </button>
  {formData.subject_id && (
    <button
      type="button"
      onClick={handleUpdate}
      className="btn btn-warning"
    >
      Update Subject
    </button>
  )}
</form>


   
      <table className="table table-light">
        <thead>
          <tr>
            <th>Sr.No</th>
            <th>Subject Name</th>
            <th>Delete</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {paginatedSubjects.length > 0 ? (
            paginatedSubjects.map((subject, index) => (
              <tr key={subject.subject_id}>
                <td>{indexOfFirstSubject + index + 1}</td>
                <td>{subject.name}</td>
                <td>
                  <button
                    className="btn btn-outline-danger"
                      style={{ border: "2px solid red", color: "red" }}
                    onClick={() => handleDelete(subject.subject_id)}
                  >
                    DELETE
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-outline-warning"
                      style={{ border: "2px solid orange", color: "orange" }}
                    onClick={() => handleEdit(subject)}
                  >
                    UPDATE
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No Subjects Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-3">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={`btn me-2 ${
                currentPage === index + 1 ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => handlePageChange(index + 1)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Subject;
