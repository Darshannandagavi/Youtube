import express from "express";
import auth from "../middleware/auth.js";
import {
  getUsers,
  toggleBanUser,
  changeUserRole,
 
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", auth, getUsers);

router.put("/users/:id/ban", auth, toggleBanUser);
router.put("/users/:id/role", auth, changeUserRole);

export default router;
