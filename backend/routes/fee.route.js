import express from "express";
import Fee from "../models/Fee.js";
import { updateAllFeesByStudent, initiateFeePayment, confirmPayment, rejectPayment } from "../controllers/fee.controller.js";

const router = express.Router();


router.put("/:feeId/confirm", confirmPayment);
router.put("/:feeId/reject", rejectPayment);
router.post("/create/:studentId", updateAllFeesByStudent);
// Guardian submits transaction ID
router.post("/:feeId/submit", async (req, res) => {
  try {
    const { transactionId } = req.body;

    const fee = await Fee.findByIdAndUpdate(
      req.params.feeId,
      {
        transactionId,
        status: "processing"
      },
      { new: true }
    );

    res.json({
      message: "Payment submitted for verification",
      fee
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/:feeId/pay", initiateFeePayment);

router.get("/:studentId", async (req, res) => {
  const fees = await Fee.find({ studentId: req.params.studentId })
    .sort({ year: 1, month: 1 });

  res.json(fees);
});

export default router;
