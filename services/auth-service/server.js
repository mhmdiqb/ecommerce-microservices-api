import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/health", (req, res) => {
  res.json({
    service: "auth-service",
    status: "healthy",
    database: mongoose.connection.readyState === 1
      ? "connected"
      : "disconnected",
  });
});

async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    app.listen(process.env.PORT, () => {
      console.log(`Auth Service running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
}

start();