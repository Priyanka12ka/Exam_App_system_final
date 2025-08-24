import axios from "axios";

const API_BASE = "http://localhost:5000/studentprofile";

const getToken = () => {
  const token = localStorage.getItem("studentToken");
  if (!token) throw new Error("No token found. Please login.");
  return token;
};

// Get profile
export const getStudentProfile = async () => {
  const token = getToken();
  const res = await axios.get(`${API_BASE}/view`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Update profile
export const updateStudentProfile = async (profileData) => {
  const token = getToken();
  const res = await axios.put(`${API_BASE}/update`, profileData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
