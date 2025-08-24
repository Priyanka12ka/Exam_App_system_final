
import axios from "axios";
const API_URL = "http://localhost:5000"; 

export const getAllStudents = async () => {
  const res = await axios.get(`${API_URL}/stud/getallstudent`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return res.data.data;
};

export const getAllSchedules = async () => {
  const res = await axios.get(`${API_URL}/scheduler/getallschedule`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return res.data.data;
};

export const getAllAssignments = async () => {
  const res = await axios.get(`${API_URL}/assignstudtosch/getassignschedule`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return res.data.data;
};

export const assignSchedule = async (stud_id, schedule_id) => {
  const res = await axios.post(`${API_URL}/assignstudtosch/assignschedule`, 
    { stud_id, schedule_id },
    { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
  );
  return res.data.msg;
};

export const updateAssignment = async (id, stud_id, schedule_id) => {
  const res = await axios.put(`${API_URL}/assignstudtosch/updateassignschedule`,
    { id, stud_id, schedule_id },
    { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
  );
  return res.data.msg;
};

export const deleteAssignment = async (id) => {
  const res = await axios.delete(`${API_URL}/assignstudtosch/deleteassignschedule`,
    { 
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      data: { id } 
    }
  );
  return res.data.msg;
};
