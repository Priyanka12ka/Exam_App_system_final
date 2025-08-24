import axios from "axios";

const BASE_URL = "http://localhost:5000";

const getAuthConfig = () => {
  const token = localStorage.getItem("token");
  return {
    headers: { Authorization: `Bearer ${token}` }
  };
};

export const getAllQuestionSets = async () => {
  const res = await axios.get(`${BASE_URL}/questionset/getallquestionset`, getAuthConfig());
  return res.data;
};

export const addQuestionSet = async (title) => {
  const res = await axios.post(`${BASE_URL}/questionset/addquestionset`, { title }, getAuthConfig());
  return res.data; 
};

export const updateQuestionSet = async (setId, title) => {
  const res = await axios.put(`${BASE_URL}/questionset/updateQuestionset`, { setId, title }, getAuthConfig());
  return res.data; 
};

export const deleteQuestionSet = async (setId) => {
  const res = await axios.delete(`${BASE_URL}/questionset/deletequestionset`, {
    ...getAuthConfig(),
    data: { setId }
  });
  return res.data; 
};

export const removeQuestionFromSet = async (setID, questionID) => {
  const res = await axios.delete(`${BASE_URL}/assignquetoqueset/deletequestionfromset`, {
    ...getAuthConfig(),
    data: { setID, questionID } 
  });
  return res.data;
};

export const getQuestionsInSet = async (setID) => {
  const res = await axios.get(`${BASE_URL}/assignquetoqueset/getqueinset`, {
    ...getAuthConfig(),
    params: { setID }
  });
  return res.data;
};

export const addQuestionToSet = async (setID, questionID) => {
  const res = await axios.post(
    `${BASE_URL}/assignquetoqueset/addquetoqueset`,
    { setID, questionID },  
    getAuthConfig()
  );
  return res.data; 
};


export const getAllQuestions = async () => {
  const res = await axios.get(`${BASE_URL}/question/getallquestion`, getAuthConfig());
  return res.data; 
};
