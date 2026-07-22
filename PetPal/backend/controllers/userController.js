import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";

export const getUserData = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.userId).select("-password -verifyOtp -resetOtp");
    if (!user) return res.json({ success: false, message: "User not found" });
    return res.json({ success: true, userData: user });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, phone, bio, avatar } = req.body;
    const user = await userModel.findByIdAndUpdate(
      req.user.userId,
      { name, phone, bio, avatar },
      { new: true }
    ).select("-password");
    return res.json({ success: true, userData: user });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await userModel.findById(req.user.userId);
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.json({ success: false, message: "Current password is incorrect" });
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    return res.json({ success: true, message: "Password changed successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
