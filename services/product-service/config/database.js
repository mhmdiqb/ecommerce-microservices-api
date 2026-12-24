
import mongoose from "mongoose";

export const connectDatabase = async (mongodbUri) => {
  await mongoose.connect(mongodbUri, {
    serverSelectionTimeoutMS: 5000,
  });

  console.log(
    `MongoDB connected: ${mongoose.connection.name}`
  );
};
