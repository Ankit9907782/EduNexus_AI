import mongoose from "mongoose";

const homeworkSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  assignedDate: {
    type: Date,
    default: Date.now
  },

  submissionDate: {
    type: Date,
    required: true   // 👈 teacher sets this
  },

  status: {
    type: String,
    enum: ["pending", "completed", "incomplete"],
    default: "pending"
  },

  marks: {
    type: Number,
    default: 0,      // 👈 out of 10
    min: 0,
    max: 10
  }
});

const Homework =
  mongoose.models.Homework ||
  mongoose.model("Homework", homeworkSchema);

export default Homework;

