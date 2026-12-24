
import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

const PORT = Number(process.env.PORT || 3003);

const server = app.listen(PORT, () => {
  console.log(`Product Service running on port ${PORT}`);
});

server.on("error", (error) => {
  console.error("HTTP server failed:", error.code || error.name);
  process.exit(1);
});
