import Fee from "../models/Fee.js";
import User from "../models/user.js";

import { generateUpiIntent } from "../utils/generateUpiIntent.js";
import Student from "../models/student.js";
import { generateReceipt } from "../utils/generateReceipt.js";

export const confirmPayment = async (req, res) => {
  try {
    const { feeId } = req.params;

    const fee = await Fee.findById(feeId);
    if (!fee) return res.status(404).json({ message: "Fee not found" });

    fee.status = "paid";
    fee.paymentDate = new Date();

    const student = await Student.findById(fee.studentId);
    const user = await User.findById(student.teacherId);
    const receipt = await generateReceipt(fee, student, user);

    fee.receiptUrl = receipt.filePath;

    await fee.save();

    res.json({
      message: "Payment confirmed",
      receiptUrl: receipt.filePath
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Confirm Payment
// export const confirmPayment = async (req, res) => {
//   try {
//     const { feeId } = req.params;

//     const fee = await Fee.findByIdAndUpdate(
//       feeId,
//       {
//         status: "paid",
//         paymentDate: new Date()
//       },
//       { new: true }
//     );

//     res.json({
//       message: "Payment confirmed",
//       fee
//     });
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

// ❌ Reject Payment
export const rejectPayment = async (req, res) => {
  try {
    const { feeId } = req.params;

    const fee = await Fee.findByIdAndUpdate(
      feeId,
      {
        status: "pending",
        transactionId: null
      },
      { new: true }
    );

    res.json({
      message: "Payment rejected",
      fee
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const initiateFeePayment = async (req, res) => {
  const { feeId } = req.params;

  const fee = await Fee.findById(feeId).populate("studentId");
  if (!fee) {
    return res.status(404).json({ message: "Fee not found" });
  }

  const upiUrl = generateUpiIntent({
    amount: fee.amount,
    note: `${fee.studentId.name} ${fee.month}/${fee.year}`,
    feeId: fee._id
  });

  res.json({
    upiUrl
  });
};

export const updateAllFeesByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { amount } = req.body;

    if (!amount) {
      return res.status(400).json({ message: "Amount is required" });
    }

    const result = await Fee.updateMany(
      { studentId },
      {
        $set: {
          amount,
          status: "pending"
        }
      }
    );

    res.json({
      message: "Fees updated for all months",
      updatedCount: result.modifiedCount
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
