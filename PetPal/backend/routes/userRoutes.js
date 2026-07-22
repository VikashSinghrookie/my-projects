import express from "express";
import { getUserData, updateProfile, changePassword } from "../controllers/userController.js";
import userAuth from "../middleware/userAuth.js";
const router = express.Router();
router.get("/data", userAuth, getUserData);
router.put("/update", userAuth, updateProfile);
router.put("/change-password", userAuth, changePassword);
export default router;
