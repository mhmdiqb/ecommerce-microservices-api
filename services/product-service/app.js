
import express from "express";

const app = express();

app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
  return res.status(200).json({
    service: "product-service",
    message: "Product Service berjalan",
  });
});

export default app;
