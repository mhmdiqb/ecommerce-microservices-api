
import { Router } from "express";
import {
  register,
  login,
  getProfile,
} from "../controllers/auth.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";
import { authorizationRoles } from "../middlewares/role.middleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authenticateToken, getProfile);

router.get(
  "/admin",
  authenticateToken,
  authorizationRoles("ADMIN"),
  (req, res) => {
    res.json({
      message: "Admin access granted",
      user: req.user,
    });
  }
);

export default router;
