import axios from "axios";
import { jwtDecode } from "jwt-decode";

const API_BASE = "http://localhost:5000/evaluteans";

const getStudentId = () => {
  const token = localStorage.getItem("studentToken");
  if (!token) return null;
  const decoded = jwtDecode(token);
  return decoded.stud_id;
};

export const getAllResults = async () => {
  const stud_id = getStudentId();
  if (!stud_id) throw new Error("Not logged in");

  const token = localStorage.getItem("studentToken");
  const res = await axios.get(`${API_BASE}/getallresult/${stud_id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data; // returns array of results
};
