import Feedback from "../models/Feedback.js";

export const addDailyFeedback = async (req, res) => {
  try {
    const { studentId, score } = req.body;

    // 1️⃣ Define today's time range
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // 2️⃣ Check if feedback already submitted today
    const alreadySubmitted = await Feedback.findOne({
      studentId,
      date: { $gte: startOfDay, $lte: endOfDay }
    });

    if (alreadySubmitted) {
      return res.status(400).json({
        message: "Today's feedback already submitted"
      });
    }

    // 3️⃣ Save feedback if not submitted
    const feedback = await Feedback.create({
      studentId,
      score
    });

    res.json({
      message: "Daily feedback added successfully",
      feedback
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getDailyFeedback = async (req, res) => {
  try {
    const { studentId } = req.params;

    const feedbacks = await Feedback
      .find({ studentId })
      .sort({ date: -1 });

    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
