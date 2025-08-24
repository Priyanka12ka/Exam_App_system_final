import axios from "axios";

const API_URL = "http://localhost:5000/stud-schedule";

export const getStudentSchedule = async () => {
  try {
    const token = localStorage.getItem("studentToken");
    if (!token) throw new Error("No token found. Please login.");

    const res = await axios.get(`${API_URL}/getschduleforstud`, {
      headers: { Authorization: `Bearer ${token}` },
    });

  
    return res.data.data; 
  } catch (err) {
    console.error("Error fetching schedule:", err.response?.data?.msg || err.message);
    throw err;
  }
};
