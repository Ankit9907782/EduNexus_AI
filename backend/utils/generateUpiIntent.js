export const generateUpiIntent = ({ amount, note, feeId }) => {
  const upiId = "9907782330@axl";
  const payeeName = "Student Fees";

  return `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    payeeName
  )}&am=${amount}&cu=INR&tn=${encodeURIComponent(
    note + " | FeeId: " + feeId
  )}`;
};
