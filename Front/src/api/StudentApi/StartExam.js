import axios from "axios";
import { jwtDecode } from "jwt-decode";

const API_BASE = "http://localhost:5000/evaluteans";

const getTokenAndId = () => {
  const token = localStorage.getItem("studentToken");


  if (!token) {
    throw new Error("No token found. Please login.");
  }

  try {
    const decoded = jwtDecode(token);
    const stud_id = decoded.stud_id;
    
    return { token, stud_id };
  } catch (error) {

    throw new Error("Invalid token. Please login again.");
  }
};

export const startExam = async (schedule_id, stud_id) => {

  const { token } = getTokenAndId(); 
  try {
    const res = await axios.post(
      `${API_BASE}/startexam`,
      { schedule_id, stud_id },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    return res.data.data;
  } catch (error) {
   
    throw error;
  }
};


export const getQuestionFromSet = async (set_id, index) => {
  
  const { token } = getTokenAndId();
  try {
    const res = await axios.post(
      `${API_BASE}/getquefromset/${set_id}/${index}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
   
    return res.data.data;
  } catch (error) {
   
    throw error;
  }
};


export const saveAnswer = async (result_id, question_id, student_answer) => {
  const { token } = getTokenAndId();
  try {
    const res = await axios.post(
      `${API_BASE}/saveanswer`,
      { result_id, question_id, student_answer },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data.data;
  } catch (error) {
   
    throw error;
  }
};