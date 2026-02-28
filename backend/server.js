// import dotenv from "dotenv";
// import app from "./app.js";
// import connectDB from "./config/db.js";
// import "./utils/autoDailyResult.js";


// dotenv.config();
// connectDB();

// const PORT = 5000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });





import dotenv from "dotenv";
import server from "./app.js";   // ⚠️ import server, not app
import connectDB from "./config/db.js";
import "./utils/autoDailyResult.js";

dotenv.config();

// Connect MongoDB
connectDB();

const PORT = process.env.PORT || 5000;

// Start HTTP server (with Socket.IO)
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
