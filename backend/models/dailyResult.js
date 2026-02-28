import mongoose from "mongoose";

const dailyResultSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },
  guardianScore: {
    type: Number,
    default: 0
  },
  teacherScore: {
    type: Number,
    default: 0
  },
  homeworkScore: {
    type: Number,
    default: 0
  },
  percentage: {
    type: Number,
    default: 0
  },
  date: {
    type: Date,
    default: Date.now   // ✅ important
  }
}, { timestamps: true });

// export default mongoose.model("DailyResult", dailyResultSchema);
const DailyResult =
  mongoose.models.DailyResult ||
  mongoose.model("DailyResult", dailyResultSchema);

export default DailyResult;