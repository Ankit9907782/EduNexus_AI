// // src/pages/Fees.jsx
// import { useEffect, useState } from "react";
// import { fetchFeesByStudent } from "../services/feeApi";
// import FeeRow from "../component/FeeRow";
// import { useParams } from "react-router-dom";

// const Fees = () => {
//   const { studentId } = useParams();   // ✅ INSIDE component

//   const [fees, setFees] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!studentId) return; // 🛑 safety check

//     async function loadFees() {
//       try {
//         const data = await fetchFeesByStudent(studentId);
//         setFees(data);
//       } catch (err) {
//         console.error("Failed to load fees", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadFees();
//   }, [studentId]);

//   if (!studentId) return <p>Invalid student</p>;
//   if (loading) return <p>Loading fees...</p>;

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">📘 Fee Timeline</h2>

//       {fees.length === 0 ? (
//         <p>No fees generated yet.</p>
//       ) : (
//         <table className="w-full border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-2">Month</th>
//               <th className="p-2">Amount</th>
//               <th className="p-2">Status</th>
//               <th className="p-2">Paid On</th>
//               <th className="p-2">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {fees.map((fee) => (
//               <FeeRow key={fee._id} fee={fee} />
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default Fees;


import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import FeeRow from "../component/FeeRow";
import {
  fetchFeesByStudent,
  getUpiUrl,
  submitTransaction
} from "../services/feeApi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Fees = () => {
  const { studentId } = useParams();

  const [fees, setFees] = useState([]);
  const [upiUrl, setUpiUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  // Payment states
  const [txnId, setTxnId] = useState("");
  const [loadingTxn, setLoadingTxn] = useState(false);
  const [activeFeeId, setActiveFeeId] = useState(null);

  // 📊 Stats
  const totalPaid = fees
    .filter((f) => f.status === "paid")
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
      toast.error("Failed to load fees");
    } finally {
      setLoading(false);
    }
  };

  // 💸 PAY
  const handlePay = async (fee) => {
    try {
      toast.info("Preparing payment...");

      const data = await getUpiUrl(fee._id);

      setActiveFeeId(fee._id);

      if (/Android|iPhone/i.test(navigator.userAgent)) {
        window.location.href = data.upiUrl;
      } else {
        setUpiUrl(data.upiUrl);
        toast.success("Scan QR to pay 💸");
      }
    } catch {
      toast.error("Payment failed");
    }
  };

  // ✅ SUBMIT TXN → ONLY PROCESSING
  const handleSubmitTxn = async () => {
    if (!txnId) {
      toast.error("Enter Transaction ID");
      return;
    }

    try {
      setLoadingTxn(true);

      await submitTransaction(activeFeeId, txnId);

      toast.success("Transaction submitted ⏳ Waiting for approval");

      // 🔥 Instant UI update → processing
      setFees((prev) =>
        prev.map((f) =>
          f._id === activeFeeId
            ? { ...f, status: "processing" }
            : f
        )
      );

      setTxnId("");
      setUpiUrl(null);

    } catch {
      toast.error("Submission failed");
    } finally {
      setLoadingTxn(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-6">
      <ToastContainer />

      {/* HEADER */}
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold text-gray-800">
          💰 Fee Dashboard
        </h2>
        <p className="text-gray-600 mt-1">
          Pay fees and track status in real-time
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
          <p className="text-gray-500 text-sm">Pending</p>
          <h3 className="text-2xl font-bold text-red-500">
            ₹{totalPending}
          </h3>
        </div>

        <div className="bg-white/60 backdrop-blur-lg p-5 rounded-2xl shadow-lg">
          <p className="text-gray-500 text-sm">Months</p>
          <h3 className="text-2xl font-bold text-blue-600">
            {fees.length}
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
                <th className="p-3">Paid On</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {fees.map((fee) => (
                <FeeRow
                  key={fee._id}
                  fee={fee}
                  onPay={handlePay}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* 💳 QR + TXN MODAL */}
      {upiUrl && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">

  <div className="relative bg-white/80 backdrop-blur-xl p-7 rounded-3xl shadow-2xl w-full max-w-sm text-center animate-scaleIn border border-white/40">

    {/* ✨ Glow Effect */}
    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 opacity-20 blur-2xl -z-10"></div>

    {/* HEADER */}
    <h3 className="text-xl font-bold text-gray-800 mb-1">
      📲 Scan & Pay
    </h3>

    <p className="text-gray-500 text-sm mb-5">
      Use any UPI app to complete payment
    </p>

    {/* 💎 QR BOX */}
    <div className="flex justify-center mb-5">
      <div className="relative p-[3px] rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg">

        <div className="bg-white p-4 rounded-2xl">
          <QRCodeSVG value={upiUrl} size={190} />
        </div>

      </div>
    </div>

    {/* 📝 INSTRUCTION */}
    <p className="text-gray-500 text-sm mb-4">
      After payment, enter transaction ID below
    </p>

    {/* INPUT */}
    <input
      type="text"
      placeholder="Enter Transaction ID"
      value={txnId}
      onChange={(e) => setTxnId(e.target.value)}
      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-400 focus:outline-none mb-4 transition"
    />

    {/* BUTTON */}
    <button
      onClick={handleSubmitTxn}
      disabled={loadingTxn}
      className={`w-full py-3 rounded-xl text-white font-semibold transition-all duration-300 ${
        loadingTxn
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-105 hover:shadow-xl active:scale-95"
      }`}
    >
      {loadingTxn ? "Processing..." : "Submit Payment"}
    </button>

    {/* CANCEL */}
    <button
      onClick={() => setUpiUrl(null)}
      className="mt-4 text-sm text-red-400 hover:text-red-500 transition"
    >
      Cancel
    </button>

  </div>
  </div>
      )}

      {/* ✨ Animation */}
       <style>
    {`
      @keyframes scaleIn {
        from {
          transform: scale(0.85);
          opacity: 0;
        }
        to {
          transform: scale(1);
          opacity: 1;
        }
      }

      .animate-scaleIn {
        animation: scaleIn 0.3s ease;
      }
    `}
  </style>
    </div>
  );
};

export default Fees;