import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generateReceipt = (fee, student, user) => {
  return new Promise((resolve, reject) => {
    const receiptNo = `RCPT-${Date.now()}`;
    const receiptsDir = path.join("receipts");

    if (!fs.existsSync(receiptsDir)) {
      fs.mkdirSync(receiptsDir);
    }
 
    const filePath = path.join(receiptsDir, `${receiptNo}.pdf`);

    const doc = new PDFDocument({ margin: 50 });
    const stream = fs.createWriteStream(filePath);

    doc.pipe(stream);

    const line = "----------------------------------------------------";
    // Make sure you are using the exact field from DB
const joiningDate = student.joinedAt
  ? new Date(student.joinedAt).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    })
  : "N/A";



    doc.fontSize(12).font("Courier");

    doc.text("                  ABC COACHING CENTER");
    doc.text("            (ISO Certified | Estd. 2015)");
    doc.text(line);
    doc.moveDown();

    doc.text(`Receipt No : ${receiptNo}`);
    doc.text(`Date       : ${new Date().toDateString()}`);
    doc.moveDown();

    doc.text(line);
    doc.text("STUDENT DETAILS");
    doc.text(line);
    doc.moveDown(0.5);

    doc.text(`Name            : ${student.name}`);
    doc.text(`Class           : ${student.className}`);
    doc.text(`Guardian Phone  : ${student.guardianPhone}`);
    doc.text(`Teacher Name    : ${user.name}`);
    // doc.text(`Joining Date    : ${new Date(student.joinedAt).toDateString()}`);
    doc.text(`Joining Date    : ${joiningDate}`);

    doc.moveDown();

    doc.text(line);
    doc.text("FEE DETAILS");
    doc.text(line);
    doc.moveDown(0.5);

    doc.text(`Month       : ${fee.month}/${fee.year}`);
    doc.text(`Fee Type    : Monthly Tuition Fee`);
    doc.text(`Amount      : ${fee.amount}/-`);
    doc.moveDown();

    doc.text(line);
    doc.text("PAYMENT DETAILS");
    doc.text(line);
    doc.moveDown(0.5);

    doc.text(`Payment Type   : Online`);
    doc.text(`Payment Mode   : UPI`);
    // doc.text(`UPI App        : PhonePe / Google Pay`);
    doc.text(`Transaction ID : ${fee.transactionId}`);
    doc.text(`Payment Status : PAID`);
    doc.text(`Paid On        : ${new Date(fee.paymentDate).toDateString()}`);
    doc.moveDown();

    doc.text(line);
    doc.text("Authorized By  : Teacher");
    doc.text(`Signature      : ${user.name}`);
    doc.moveDown();

    doc.text(line);
    doc.text("      This is a system generated receipt.");
    doc.text("            No signature required.");
    doc.text(line);

    doc.end();

    stream.on("finish", () => {
      resolve({
        receiptNo,
        filePath: `/${filePath}`
      });
    });

    stream.on("error", reject);
  });
};
