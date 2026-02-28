import { useEffect, useState } from "react";
import {
  fetchFeesByStudent,
  confirmPayment,
  rejectPayment
} from "../services/feeApi";
import { useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TeacherConfirmation = () => {
  const { studentId } = useParams();

  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  // 📊 Stats
  const totalPaid = fees
    .filter((f) => f.status === "paid")
    .reduce((acc, f) => acc + f.amount, 0);

  const totalProcessing = fees
    .filter((f) => f.status === "processing")
    .reduce((acc, f) => acc + f.amount, 0);

  const totalPending = fees
    .filter((f) => f.status === "pending")
    .reduce((acc, f) => acc + f.amount, 0);

  useEffect(() => {
    loadFees();
  }, [studentId]);

  const loadFees = async () => {
    try {
      const data = await fetchFeesByStudent(studentId);
      setFees(data);
    } catch {
      toast.error("Failed to load payment records");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (feeId) => {
    try {
      toast.info("Approving payment...");

      const res = await confirmPayment(feeId);

      toast.success("Payment Approved ✅ Receipt Generated");

      loadFees();

      if (res?.data?.receiptUrl) {
        window.open(res.data.receiptUrl);
      }
    } catch {
      toast.error("Approval failed");
    }
  };

  const handleReject = async (feeId) => {
    try {
      toast.info("Rejecting payment...");
      await rejectPayment(feeId);
      toast.success("Payment Rejected ❌");
      loadFees();
    } catch {
      toast.error("Rejection failed");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-600";
      case "processing":
        return "bg-yellow-100 text-yellow-700";
      case "rejected":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-6">
      <ToastContainer />

      {/* HEADER */}
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold text-gray-800">
          🏫 Teacher Payment Approval
        </h2>
        <p className="text-gray-600 mt-1">
          Review and confirm student fee payments
        </p>
      </div>

      {/* 📊 STATS */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/60 backdrop-blur-lg p-5 rounded-2xl shadow-lg">
          <p className="text-gray-500 text-sm">Total Paid</p>
          <h3 className="text-2xl font-bold text-green-600">
            ₹{totalPaid}
          </h3>
        </div>

        <div className="bg-white/60 backdrop-blur-lg p-5 rounded-2xl shadow-lg">
          <p className="text-gray-500 text-sm">Processing</p>
          <h3 className="text-2xl font-bold text-yellow-600">
            ₹{totalProcessing}
          </h3>
        </div>

        <div className="bg-white/60 backdrop-blur-lg p-5 rounded-2xl shadow-lg">
          <p className="text-gray-500 text-sm">Pending</p>
          <h3 className="text-2xl font-bold text-red-500">
            ₹{totalPending}
          </h3>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl p-5 overflow-x-auto">
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin h-10 w-10 border-b-2 border-indigo-600 rounded-full"></div>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b text-gray-700 text-left">
                <th className="p-3">Month</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Transaction ID</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {fees.map((fee) => (
                <tr
                  key={fee._id}
                  className="border-b hover:bg-indigo-50/40 transition"
                >
                  <td className="p-3 font-medium">
                    {fee.month}/{fee.year}
                  </td>

                  <td className="p-3 font-semibold text-indigo-700">
                    ₹{fee.amount}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                        fee.status
                      )}`}
                    >
                      {fee.status.toUpperCase()}
                    </span>
                  </td>

                  <td className="p-3 font-mono text-sm text-gray-600">
                    {fee.transactionId || "-"}
                  </td>

                  <td className="p-3 text-center">
                    {fee.status === "processing" ? (
                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() => handleConfirm(fee._id)}
                          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow hover:scale-105 transition"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => handleReject(fee._id)}
                          className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow hover:scale-105 transition"
                        >
                          Reject
                        </button>

                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">
                        No action required
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TeacherConfirmation;