// import express from "express";
// import cors from "cors";
// import authRoutes from "./routes/auth.route.js";
// import studentRoutes from "./routes/student.route.js";
// import feedbackRoutes from "./routes/feedback.route.js";
// import teacherRoutes from "./routes/teacher.route.js";
// import resultRoutes from "./routes/result.route.js";
// import feeRoutes from "./routes/fee.route.js";
// import path from "path";



// const app = express();

// app.use(cors({
//   origin: "http://localhost:5173", // or your deployed frontend URL
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true, // if you send cookies/auth tokens
// }));
// app.use(express.json());
// app.use("/api/auth", authRoutes);
// // app.use("/receipts", express.static("receipts"));

// app.use("/api/students", studentRoutes);
// app.use("/api/feedback", feedbackRoutes);
// app.use("/api/teacher", teacherRoutes);
// app.use("/api/results", resultRoutes);
// app.use("/api/fees", feeRoutes);
// app.use("/receipts", express.static("receipts"));
// // app.use("/receipts", express.static(path.join(process.cwd(), "receipts")));


// app.get("/", (req, res) => {
//   res.send("Backend is running");
// });

// export default app;


import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import path from "path";

import authRoutes from "./routes/auth.route.js";
import studentRoutes from "./routes/student.route.js";
import feedbackRoutes from "./routes/feedback.route.js";
import teacherRoutes from "./routes/teacher.route.js";
import resultRoutes from "./routes/result.route.js";
import feeRoutes from "./routes/fee.route.js";
import messageRoutes from "./routes/message.route.js";
import aiRoutes from "./routes/chatapi.route.js";



const app = express();

// CORS
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/results", resultRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/ai", aiRoutes);



// Serve receipts
app.use("/receipts", express.static("receipts"));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

// ================= SOCKET =================

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log(`🔵 Socket Connected: ${socket.id}`);

  socket.on("joinRoom", (studentId) => {
    socket.join(studentId);
  });

  socket.on("sendMessage", (message) => {
    io.to(message.studentId).emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log(`🔴 Socket Disconnected: ${socket.id}`);
  });
});




export default server;
