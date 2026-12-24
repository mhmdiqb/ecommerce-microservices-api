
export const notFound = (req, res) => {
  return res.status(404).json({
    message: "Endpoint tidak ditemukan",
  });
};

export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Format JSON tidak valid",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "Ukuran request terlalu besar",
    });
  }

  console.error("Unhandled error:", error.name);

  return res.status(500).json({
    message: "Terjadi kesalahan pada server",
  });
};
