
import axios from "axios";

export const registerStudent = async (studentData) => {
  try {
    const res = await axios.post(
      "http://localhost:5000/students/register",
      studentData
    );
    return { success: true, message: res.data.msg };
  } catch (err) {
    if (err.response) {
      return { success: false, message: err.response.data.msg };
    }
    return { success: false, message: "Something went wrong" };
  }
};

export const loginStudent = async (form) => {
  try {
    const res = await axios.post("http://localhost:5000/students/login", form);
    const data = res.data.msg;

    if (data.isFound) {
      return {
        success: true,
        message: `Welcome ${data.msg.username}`,
        user: data.msg,
        token: data.token
      };
    } else {
      return { success: false, message: "User not found" };
    }
  } catch (err) {
    if (err.response && err.response.data && err.response.data.msg) {
      return { success: false, message: err.response.data.msg.msg || "Login failed" };
    }
    return { success: false, message: "Something went wrong" };
  }
};
