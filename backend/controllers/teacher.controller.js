import Feedback from "../models/Feedback.js";
import Homework from "../models/homework.js";


// Check if weekly feedback is already submitted for a student
export const getWeeklyFeedbackStatus = async (req, res) => {
  try {
    const { studentId } = req.params;

    const now = new Date();
    const day = now.getDay(); // 0 = Sunday
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const startOfWeek = new Date(now.setDate(diff));
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    const feedback = await Feedback.findOne({
      studentId,
      givenBy: "teacher",
      date: { $gte: startOfWeek, $lte: endOfWeek }
    });

    if (feedback) {
      return res.json({
        submitted: true,
        date: feedback.date
      });
    } else {
      return res.json({ submitted: false });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Weekly feedback (ONLY ONCE PER WEEK)
export const addWeeklyFeedback = async (req, res) => {
  try {
    const { studentId, score } = req.body;

    // 1️⃣ Calculate start of week (Monday)
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);

    const startOfWeek = new Date(now.setDate(diff));
    startOfWeek.setHours(0, 0, 0, 0);

    // 2️⃣ End of week (Sunday)
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    // 3️⃣ Check if teacher already submitted this week
    const alreadySubmitted = await Feedback.findOne({
      studentId,
      givenBy: "teacher",
      date: { $gte: startOfWeek, $lte: endOfWeek }
    });

    if (alreadySubmitted) {
      return res.status(400).json({
        message: "Weekly feedback already submitted"
      });
    }

    // 4️⃣ Create weekly feedback
    const feedback = await Feedback.create({
      studentId,
      score,
      givenBy: "teacher"
    });

    res.json({
      message: "Weekly feedback added successfully",
      feedback
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Assign homework
export const assignHomework = async (req, res) => {
  try {
    const { studentId, description, submissionDate } = req.body;

    const homework = await Homework.create({
      studentId,
      description,
      submissionDate
    });

    res.json({
      message: "Homework assigned",
      homework
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


// Mark homework
export const markHomework = async (req, res) => {
  try {
    const { homeworkId, status, marks } = req.body;

    let update = { status };

    if (status === "completed") {
      update.marks = 10;
    }

    if (status === "incomplete") {
      update.marks = marks; // teacher gives marks out of 10
    }

    const hw = await Homework.findByIdAndUpdate(
      homeworkId,
      update,
      { new: true }
    );

    res.json({
      message: "Homework updated",
      hw
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getHomeworkByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;

    const homework = await Homework
      .find({ studentId })
      .sort({ assignedDate: -1 });

    res.json(homework);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};