import express from "express";
import Message from "../models/Message.js";
import Score from "../models/interviewScore.js";


const router = express.Router();

router.post("/save-score", async (req, res) => {
  try {
    const { studentId, score } = req.body;

    const newScore = await Score.create({
      studentId,
      score,
    });

    res.status(201).json(newScore);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Save message to DB
router.post("/", async (req, res) => {
  try {
    const message = await Message.create(req.body);
    res.json(message);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all messages for a student
router.get("/:studentId", async (req, res) => {
  try {
    const messages = await Message.find({
      studentId: req.params.studentId
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
