import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000
});

function sendSession(user, res, status = 200) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, cookieOptions());
  res.status(status).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, specialization, qualification, experience, consultationFee, city } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });
  if (password.length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters" });
  if (role && !["patient", "doctor"].includes(role)) return res.status(400).json({ message: "Invalid registration role" });
  const normalizedEmail = email.toLowerCase().trim();
  if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: "Email is already registered" });

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name: name.trim(), email: normalizedEmail, password: hashed, role: role || "patient" });
  if (user.role === "doctor") {
    if (!specialization || !qualification || !city || consultationFee === undefined) {
      await User.findByIdAndDelete(user._id);
      return res.status(400).json({ message: "Doctor specialization, qualification, city and consultation fee are required" });
    }
    await Doctor.create({ user: user._id, specialization, qualification, experience: Number(experience) || 0, consultationFee: Number(consultationFee), city });
  }
  sendSession(user, res, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email and password are required" });
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Invalid email or password" });
  sendSession(user, res);
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } });
});

export const logout = asyncHandler(async (_req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", secure: process.env.NODE_ENV === "production" });
  res.json({ message: "Logged out successfully" });
});
