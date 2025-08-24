import axios from "axios";

const BASE_URL = "http://localhost:5000/subject";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return { headers: { Authorization: `Bearer ${token}` } };
};

export const getAllSubjects = async () => {
  return axios.get(`${BASE_URL}/getallsubject`, getAuthHeaders());
};

export const addSubject = async (data) => {
  return axios.post(`${BASE_URL}/addsubject`, data, getAuthHeaders());
};

export const updateSubject = async (data) => {
  return axios.put(`${BASE_URL}/updatesubject`, data, getAuthHeaders());
};

export const deleteSubject = async (id) => {
  return axios.delete(`${BASE_URL}/deletesubject`, {
    ...getAuthHeaders(),
    data: { subject_id: id },
  });
};
