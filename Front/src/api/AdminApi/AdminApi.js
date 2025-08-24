import axios from "axios";

const api_url = "http://localhost:5000/admin/login";

export const adminLogin = async (email, password) => {
  try {
    const response = await axios.post(api_url, { email, password });
    return response.data;
  } catch (error) {
    console.error("Admin login error:", error);
    throw error.response?.data || { msg: "Something went wrong" };
  }
};
