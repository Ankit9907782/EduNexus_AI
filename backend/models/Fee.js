import mongoose from "mongoose";

const feeSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  month: {
    type: Number, // 1-12
    required: true
  },

  year: {
    type: Number,
    required: true
  },

  amount: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["pending", "processing", "paid", "partial"],
    default: "pending"
  },

  transactionId: String,
  paymentDate: {
    type: Date,
    default: Date.now
  },
  receiptUrl: String,


}, { timestamps: true });

export default mongoose.model("Fee", feeSchema);
