import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
      },
  score: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});


export default mongoose.model("Score", scoreSchema);
// module.exports = mongoose.model("Score", scoreSchema);
