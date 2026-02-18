import mongoose from "mongoose";

const connectDB = async (url) => {
  try {
    const conn = await mongoose.connect(url);

    // console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log("✅ Database connected successfully!");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);

    process.exit(1);
  }
};

export default connectDB;
