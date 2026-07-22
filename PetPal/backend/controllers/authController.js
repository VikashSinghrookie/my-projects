import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";
import transporter from "../config/nodemailer.js";

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.json({ success: false, message: "All fields are required" });
    if (password.length < 6)
      return res.json({ success: false, message: "Password must be at least 6 characters" });

    const existing = await userModel.findOne({ email });
    if (existing && existing.isAccountVerified)
      return res.json({ success: false, message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = existing
      ? await userModel.findByIdAndUpdate(existing._id, { name, password: hashedPassword }, { new: true })
      : await userModel.create({ name, email, password: hashedPassword });

    const token = generateToken(user._id);
    res.cookie("token", token, cookieOptions);

    try {
      await transporter.verify();
      await transporter.sendMail({
        from: process.env.SENDER_EMAIL,
        to: email,
        subject: "Welcome to PetPal 🐾",
        html: `<h2>Welcome ${name}!</h2><p>Your PetPal account has been created. Start exploring pets near you!</p>`,
      });
      return res.json({ success: true, message: "Registered successfully. Verification email sent." });
    } catch (e) { console.log("Email error:", e.message); }


    return res.json({ success: true, message: "Registered successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.json({ success: false, message: "Email and password required" });

    const user = await userModel.findOne({ email });
    if (!user) return res.json({ success: false, message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ success: false, message: "Invalid email or password" });

    const token = generateToken(user._id);
    res.cookie("token", token, cookieOptions);
    return res.json({ success: true, message: "Login successful" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token", cookieOptions);
  return res.json({ success: true, message: "Logged out" });
};

export const sendVerifyOtp = async (req, res) => {
  try {
    const { userId } = req.user;
    const user = await userModel.findById(userId);
    if (user.isAccountVerified)
      return res.json({ success: false, message: "Account already verified" });

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    user.verifyOtp = otp;
    user.verifyOtpExpiryAt = Date.now() + 10 * 60 * 1000; // 10 min
    await user.save();

    try {
      await transporter.sendMail({
        from: process.env.SENDER_EMAIL,
        to: user.email,
        subject: "Verify your PetPal account",
        html: `<h2>Your OTP: <strong>${otp}</strong></h2><p>This OTP expires in 10 minutes.</p>`,
      });
    } catch { console.log("OTP:", otp); }

    return res.json({ success: true, message: "OTP sent to your email" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { userId } = req.user;
    const { otp } = req.body;
    const user = await userModel.findById(userId);

    if (!user.verifyOtp || user.verifyOtp !== otp)
      return res.json({ success: false, message: "Invalid OTP" });
    if (user.verifyOtpExpiryAt < Date.now())
      return res.json({ success: false, message: "OTP expired. Please request a new one." });

    user.isAccountVerified = true;
    user.verifyOtp = "";
    user.verifyOtpExpiryAt = 0;
    await user.save();

    return res.json({ success: true, message: "Email verified successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const isAuthenticated = (req, res) => {
  return res.json({ success: true });
};

export const sendResetOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.json({ success: false, message: "Email is required" });

    const user = await userModel.findOne({ email });
    if (!user) return res.json({ success: false, message: "No account found with this email" });

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    user.resetOtp = otp;
    user.resetOtpExpiryAt = Date.now() + 10 * 60 * 1000;
    await user.save();

    try {
      await transporter.sendMail({
        from: process.env.SENDER_EMAIL,
        to: email,
        subject: "Reset your PetPal password",
        html: `<h2>Password Reset OTP: <strong>${otp}</strong></h2><p>Expires in 10 minutes.</p>`,
      });
    } catch { console.log("Reset OTP:", otp); }

    return res.json({ success: true, message: "Reset OTP sent to your email" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword)
      return res.json({ success: false, message: "All fields required" });

    const user = await userModel.findOne({ email });
    if (!user) return res.json({ success: false, message: "User not found" });
    if (!user.resetOtp || user.resetOtp !== otp)
      return res.json({ success: false, message: "Invalid OTP" });
    if (user.resetOtpExpiryAt < Date.now())
      return res.json({ success: false, message: "OTP expired" });

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetOtp = "";
    user.resetOtpExpiryAt = 0;
    await user.save();

    return res.json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
