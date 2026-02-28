import Fee from "../models/Fee.js";

export const generateInitialFees = async (student) => {

  console.log("🟡 Student JoinedAt:", student.joinedAt);

  const joinDate = new Date(student.joinedAt);

  if (isNaN(joinDate)) {
    console.log("🔴 Invalid join date");
    return;
  }

  const joinMonth = joinDate.getMonth() + 1;
  const year = joinDate.getFullYear();

  console.log("🟢 Join Month:", joinMonth, "Year:", year);

  const fees = [];

  for (let month = joinMonth + 1; month <= 12; month++) {
    fees.push({
      studentId: student._id,
      month,
      year,
      amount: 500,
      status: "pending"
    });
  }

  console.log("🟢 Fees to insert:", fees);

  if (fees.length > 0) {
    await Fee.insertMany(fees);
    console.log("✅ Fees inserted");
  }
};
