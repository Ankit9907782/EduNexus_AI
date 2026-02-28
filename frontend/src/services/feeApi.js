// src/services/feeApi.js
import axios from "axios";

const API = "http://localhost:5000/api";

export const fetchFeesByStudent = async (studentId) => {
  const res = await axios.get(`${API}/fees/${studentId}`);
  return res.data;
};


export const getUpiUrl = async (feeId) => {
   const res = await axios.get(`${API}/fees/${feeId}/pay`);
  return res.data;
};


export const submitTransaction = async (
  feeId,
  transactionId
) => {
  const res = await fetch(
    `http://localhost:5000/api/fees/${feeId}/submit`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        transactionId
      })
    }
  );

  return res.json();
};

export const confirmPayment = async (feeId) => {
  const res = await axios.put(`${API}/fees/${feeId}/confirm`);
  return res.data;
};

// 🔹 Reject Payment (Teacher)
export const rejectPayment = async (feeId) => {
  const res = await axios.put(`${API}/fees/${feeId}/reject`);
  return res.data;
};
