import React, { useEffect, useState } from "react";
import {
  getAllStudents,
  getAllSchedules,
  getAllAssignments,
  assignSchedule,
  updateAssignment,
  deleteAssignment,
} from "../../../api/AdminApi/AssignSchToStud";

const AssignScheduleManager = () => {
  const [students, setStudents] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedSchedule, setSelectedSchedule] = useState("");

  const [editId, setEditId] = useState(null); // tracks row being edited
  const [editStudent, setEditStudent] = useState("");
  const [editSchedule, setEditSchedule] = useState("");

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const studData = await getAllStudents();
      const schData = await getAllSchedules();
      const assignData = await getAllAssignments();
      setStudents(studData || []);
      setSchedules(schData || []);
      setAssignments(assignData || []);
    } catch (err) {
      alert("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async () => {
    if (!selectedStudent || !selectedSchedule)
      return alert("Select student and schedule");
    try {
      const msg = await assignSchedule(selectedStudent, selectedSchedule);
      alert(msg);
      setSelectedStudent("");
      setSelectedSchedule("");
      fetchAllData();
    } catch (err) {
      alert("Failed to assign schedule");
    }
  };

  const handleUpdate = async (id) => {
    if (!editStudent || !editSchedule) return alert("Select both fields");
    try {
      const msg = await updateAssignment(id, editStudent, editSchedule);
      alert(msg);
      setEditId(null);
      fetchAllData();
    } catch (err) {
      alert("Failed to update assignment");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this assignment?")) return;
    try {
      const msg = await deleteAssignment(id);
      alert(msg);
      fetchAllData();
    } catch (err) {
      alert("Failed to delete assignment");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Assign Schedule Manager</h3>

      {/* Assign Form */}
      <div className="d-flex mb-3 align-items-end">
        <div className="me-2 flex-grow-1">
          <label htmlFor="selectStudent" className="form-label">
            Select Student
          </label>
          <select
            id="selectStudent"
            className="form-control"
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
          >
            <option value="">-- Select Student --</option>
            {students.map((s) => (
              <option key={s.stud_id} value={s.stud_id}>
                {s.username}
              </option>
            ))}
          </select>
        </div>

        <div className="me-2 flex-grow-1">
          <label htmlFor="selectSchedule" className="form-label">
            Select Schedule
          </label>
          <select
            id="selectSchedule"
            className="form-control"
            value={selectedSchedule}
            onChange={(e) => setSelectedSchedule(e.target.value)}
          >
            <option value="">-- Select Schedule --</option>
            {schedules.map((sch) => (
              <option key={sch.schedule_id} value={sch.schedule_id}>
                {sch.date} ({sch.exam_title})
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn-primary" onClick={handleAssign}>
          Assign
        </button>
      </div>

      {/* Assignments Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Schedule</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignments.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">
                  No assignments found
                </td>
              </tr>
            ) : (
              assignments.map((a, index) => (
                <tr key={a.id}>
                  <td>{index + 1}</td>
                  <td>
                    {editId === a.id ? (
                      <select
                        className="form-control"
                        value={editStudent}
                        onChange={(e) => setEditStudent(e.target.value)}
                      >
                        <option value="">-- Select Student --</option>
                        {students.map((s) => (
                          <option key={s.stud_id} value={s.stud_id}>
                            {s.username}
                          </option>
                        ))}
                      </select>
                    ) : (
                      a.username
                    )}
                  </td>
                  <td>
                    {editId === a.id ? (
                      <select
                        className="form-control"
                        value={editSchedule}
                        onChange={(e) => setEditSchedule(e.target.value)}
                      >
                        <option value="">-- Select Schedule --</option>
                        {schedules.map((sch) => (
                          <option key={sch.schedule_id} value={sch.schedule_id}>
                            {sch.date} ({sch.exam_title})
                          </option>
                        ))}
                      </select>
                    ) : (
                      `${a.date} (${a.exam_title})`
                    )}
                  </td>
                  <td>
                    {editId === a.id ? (
                      <>
                        <button
                          className="btn btn-outline-primary me-2"
                          onClick={() => handleUpdate(a.id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-outline-secondary"
                          onClick={() => setEditId(null)}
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
                            setEditId(a.id);
                            setEditStudent(a.stud_id);
                            setEditSchedule(a.schedule_id);
                          }}
                        >
                          Update
                        </button>
                        <button
                          className="btn btn-outline-danger"
                          style={{ border: "2px solid red", color: "red" }}
                          onClick={() => handleDelete(a.id)}
                        >
                          Delete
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
    </div>
  );
};

export default AssignScheduleManager;
