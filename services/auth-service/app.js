
import express from "express";
import mongoose from "mongoose";
import authRouter from "./routes/auth.routes.js";
import {
  notFound,
  errorHandler,
} from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json({ limit: "100kb" }));

app.use("/api/auth", authRouter);

app.get("/health", (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;

  return res.status(isConnected ? 200 : 503).json({
    service: "auth-service",
    status: isConnected ? "healthy" : "unhealthy",
    database: isConnected ? "connected" : "disconnected",
  });
});

app.use(notFound);
app.use(errorHandler);

export default app;
