import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 10
  },
  // In src/models/Feedback.js
givenBy: {
  type: String,
  enum: ["guardian", "teacher"],
  default: "guardian"
},

  date: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Feedback", feedbackSchema);
