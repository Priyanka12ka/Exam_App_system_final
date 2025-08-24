import axios from "axios";

const API_URL = "http://localhost:5000";

const getAuthConfig = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  };
};

export const fetchSubjects = async () => {
  return await axios.get(`${API_URL}/subject/getallsubject`, getAuthConfig());
};

export const fetchExams = async () => {
  return await axios.get(`${API_URL}/exam/getallexam`, getAuthConfig());
};

export const addExam = async (data) => {
  return await axios.post(`${API_URL}/exam/examadd`, data, getAuthConfig());
};

export const updateExam = async (data) => {
  return await axios.put(`${API_URL}/exam/updateexam`, data, getAuthConfig());
};

export const deleteExam = async (id) => {
  return await axios.delete(`${API_URL}/exam/deleteexam`, {
    ...getAuthConfig(),
    data: { exam_id: id }
  });
};
