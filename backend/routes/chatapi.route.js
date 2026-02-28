import express from "express";
import { chatWithStudentAI } from "../utils/studentAI.js";

const router = express.Router();

router.post("/student/:studentId", async (req, res) => {
  try {
    const { message } = req.body;
    const { studentId } = req.params;

    const reply = await chatWithStudentAI(studentId, message);

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI failed" });
  }
});

export default router;
