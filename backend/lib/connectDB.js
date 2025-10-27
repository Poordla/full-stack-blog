import mongoose from "mongoose";
import dotenv from "dotenv";

// ✅ 这一行非常关键，负责加载 .env 文件内容
dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("✅ MongoDB is connected!");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
  }
};

export default connectDB;
