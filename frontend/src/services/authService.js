import axios from "axios";

const API = "http://localhost:5000/api/auth";

export const teacherRegister = (data) =>
  axios.post(`${API}/register`, data);

export const teacherLogin = (data) =>
  axios.post(`${API}/login`, data);

export const guardianLogin = (data) =>
  axios.post(`${API}/guardian-login`, data);
