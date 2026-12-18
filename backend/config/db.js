import mongoose from "mongoose";

/**
 * Connects to MongoDB using MONGO_URI from environment variables.
 * Never hardcodes database credentials.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI environment variable is not defined.");
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName: "Coxfuture",
    serverSelectionTimeoutMS: 5000,
  });

  console.log(
    `MongoDB connected: ${conn.connection.host}/${conn.connection.name}`,
  );
  return conn;
};

export default connectDB;
