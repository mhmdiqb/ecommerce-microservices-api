
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  const tokenMatch = /^Bearer\s+(\S+)$/i.exec(
    authHeader ?? ""
  );

  if (!tokenMatch) {
    return res.status(401).json({
      success: false,
      message: "Token autentikasi tidak ditemukan",
      error: {
        code: "UNAUTHORIZED",
      },
    });
  }

  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not configured");

    return res.status(500).json({
      success: false,
      message: "Konfigurasi server belum lengkap",
      error: {
        code: "INTERNAL_SERVER_ERROR",
      },
    });
  }

  const token = tokenMatch[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      { algorithms: ["HS256"] }
    );

    if (
      !decoded ||
      typeof decoded !== "object" ||
      typeof decoded.sub !== "string" ||
      !mongoose.isObjectIdOrHexString(decoded.sub) ||
      !["CUSTOMER", "ADMIN"].includes(decoded.role)
    ) {
      return res.status(401).json({
        success: false,
        message: "Token tidak valid",
        error: {
          code: "INVALID_TOKEN",
        },
      });
    }

    req.user = {
      id: decoded.sub,
      role: decoded.role,
    };
  } catch {
    return res.status(401).json({
      success: false,
      message: "Token tidak valid atau sudah kedaluwarsa",
      error: {
        code: "INVALID_TOKEN",
      },
    });
  }

  next();
};
