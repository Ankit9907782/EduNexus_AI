import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  subjects: {
    type: String,
    required: true
  },
  
  teacherCode: {
    type: String,
    unique: true
  },
  role: {
    type: String,
    default: "teacher"
  }
});

export default mongoose.model("User", userSchema);
