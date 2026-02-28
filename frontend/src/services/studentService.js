import axios from "axios";

const API = "http://localhost:5000/api/student";

export const registerStudent = (data) =>
  axios.post(`${API}/register`, data);
