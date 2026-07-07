import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/franzor-resume-builder";
    await mongoose.connect(uri);
    console.log("MongoDB connected:", mongoose.connection.host);
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    console.error("Tip: if using MongoDB Atlas and you're getting SRV/DNS errors locally, swap the SRV string for a direct connection string (mongodb://host1,host2,host3/db?ssl=true&replicaSet=...) in your .env, and keep the SRV string for production.");
    process.exit(1);
  }
};
