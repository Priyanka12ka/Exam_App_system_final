import axios from "axios";

const BASE_URL = "http://localhost:5000";

const getAuthConfig = () => {
  const token = localStorage.getItem("token");
  return {
    headers: { Authorization: `Bearer ${token}` }
  };
};

export const fetchSchedules = async () => {
  const res = await axios.get(`${BASE_URL}/scheduler/getallschedule`, getAuthConfig());
  return res.data;
};

export const addSchedule = async (data) => {
  const res = await axios.post(`${BASE_URL}/scheduler/addschedule`, data, getAuthConfig());
  return res.data;
};

export const updateSchedule = async (data) => {
  const res = await axios.put(`${BASE_URL}/scheduler/updateschedule`, data, getAuthConfig());
  return res.data;
};

export const deleteSchedule = async (id) => {
  const res = await axios.delete(`${BASE_URL}/scheduler/deleteschedule`, {
    ...getAuthConfig(),
    data: { schedule_id: id }
  });
  return res.data;
};

// Exams
export const fetchExams = async () => {
  const res = await axios.get(`${BASE_URL}/exam/getallexam`, getAuthConfig());
  return res.data;
};

// Subjects
export const fetchSubjects = async () => {
  const res = await axios.get(`${BASE_URL}/subject/getallsubject`, getAuthConfig());
  return res.data; 
};

// Question Sets
export const fetchQuestionSets = async () => {
  const res = await axios.get(`${BASE_URL}/questionset/getallquestionset`, getAuthConfig());
  return res.data;
};
