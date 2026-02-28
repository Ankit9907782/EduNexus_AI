import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  className: {
    type: String,
    required: true
  },
  guardianPhone: {
    type: String,
    required: true
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  joinedAt: {
  type: Date,
  default: Date.now
}

}, { timestamps: true });

const Student =
  mongoose.models.Student ||
  mongoose.model("Student", studentSchema);

export default Student;