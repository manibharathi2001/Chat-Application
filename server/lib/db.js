import mongoose from "mongoose";

export const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not configured");
  }

  mongoose.connection.on("connected", () => console.log("Database Connected"));
  mongoose.connection.on("error", (error) =>
    console.error("Database connection error:", error.message)
  );

  await mongoose.connect(process.env.MONGO_URI, {
    dbName: "chat-app",
    serverSelectionTimeoutMS: 10000,
  });
};