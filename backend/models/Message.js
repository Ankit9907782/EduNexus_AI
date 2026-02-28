import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    senderRole: {
      type: String,
      enum: ["teacher", "guardian"],
      required: true
    },

    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
      // only for teacher
    },

    text: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);
