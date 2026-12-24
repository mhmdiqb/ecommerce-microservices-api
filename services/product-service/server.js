
import dotenv from "dotenv";
import app from "./app.js";
import { validateEnv } from "./config/env.js";
import { connectDatabase } from "./config/database.js";

dotenv.config();

async function start() {
  try {
    const config = validateEnv();

    await connectDatabase(config.mongodbUri);

    const server = app.listen(config.port, () => {
      console.log(
        `Product Service running on port ${config.port}`
      );
    });

    server.on("error", (error) => {
      console.error("HTTP server failed:", error.code || error.name);
      process.exit(1);
    });
  } catch (error) {
    console.error(
      "Startup failed:",
      error.message.startsWith("Konfigurasi environment tidak valid:")
        ? error.message
        : error.name
    );

    process.exit(1);
  }
}

start();
