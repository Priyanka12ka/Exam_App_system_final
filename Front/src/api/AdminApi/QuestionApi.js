import axios from "axios";

const API_URL = "http://localhost:5000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: { Authorization: `Bearer ${token}` },
  };
};

export const fetchSubjects = async () => {
  const res = await axios.get(`${API_URL}/subject/getallsubject`, getAuthHeaders());
  return res.data.data || [];
};

export const fetchQuestions = async () => {
  const res = await axios.get(`${API_URL}/question/getallquestion`, getAuthHeaders());
  return res.data.data || [];
};

export const addQuestion = async (formData) => {
  await axios.post(`${API_URL}/question/addquestion`, formData, getAuthHeaders());
};

export const updateQuestion = async (formData) => {
  await axios.put(`${API_URL}/question/updatequestion`, formData, getAuthHeaders());
};

export const deleteQuestion = async (question_id) => {
  await axios.delete(`${API_URL}/question/deletequestion`, {
    ...getAuthHeaders(),
    data: { question_id },
  });
};
