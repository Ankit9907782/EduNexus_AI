// // src/components/FeeRow.jsx
// const FeeRow = ({ fee }) => {
//   const handlePay = async () => {
//   const res = await fetch(
//     `http://localhost:5000/api/fees/${fee._id}/pay`
//   );
//   const data = await res.json();

//   window.location.href = data.upiUrl;
// };


//   return (
//     <tr className="border-b">
//       <td className="p-2">{fee.month}/{fee.year}</td>
//       <td className="p-2">₹{fee.amount}</td>

//       <td className="p-2">
//         <span
//           className={
//             fee.status === "paid"
//               ? "text-green-600"
//               : fee.status === "partial"
//               ? "text-orange-500"
//               : "text-red-500"
//           }
//         >
//           {fee.status.toUpperCase()}
//         </span>
//       </td>

//       <td className="p-2">
//         {fee.paymentDate
//           ? new Date(fee.paymentDate).toLocaleDateString()
//           : "-"}
//       </td>

//       <td className="p-2">
//         {fee.status !== "paid" && (
//           <button
//   onClick={handlePay}
//   className="bg-green-600 text-white px-4 py-2 rounded"
// >
//   Pay via UPI
// </button>

//         )}
//       </td>
//     </tr>
//   );
// };

// export default FeeRow;


import React from "react";

const FeeRow = ({ fee, onPay, index }) => {
  const handleDownload = () => {
    window.open(`http://localhost:5000${fee.receiptUrl}`);
  };

  const statusStyle = {
    paid: "bg-green-100 text-green-700",
    processing: "bg-yellow-100 text-yellow-700",
    pending: "bg-red-100 text-red-700",
  };

  return (
    <tr
      className="hover:bg-white/60 transition-all duration-300"
      style={{
        animation: `fadeInUp 0.4s ease ${index * 0.05}s both`,
      }}
    >
      <td className="p-4 font-medium text-gray-700">
        {fee.month}/{fee.year}
      </td>

      <td className="p-4 font-bold text-gray-900">
        ₹{fee.amount}
      </td>

      <td className="p-4">
        <span
          className={`px-3 py-1 text-xs rounded-full font-semibold ${statusStyle[fee.status]}`}
        >
          {fee.status.toUpperCase()}
        </span>
      </td>

      <td className="p-4 text-sm text-gray-600">
        {fee.paymentDate
          ? new Date(fee.paymentDate).toLocaleDateString()
          : "-"}
      </td>

      <td className="p-4">
        <div className="flex flex-col gap-2">

          {fee.status === "pending" && (
            <button
              onClick={() => onPay(fee)}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-lg shadow hover:scale-105 transition"
            >
              💸 Pay Now
            </button>
          )}

          {fee.status === "paid" && (
            <button
              onClick={handleDownload}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg shadow"
            >
              📄 Receipt
            </button>
          )}

          {fee.status === "processing" && (
            <span className="text-yellow-600 animate-pulse text-sm">
              ⏳ Processing...
            </span>
          )}

        </div>
      </td>

      <style>
        {`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        `}
      </style>
    </tr>
  );
};

export default FeeRow;