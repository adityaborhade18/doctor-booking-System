import Doctor from "../models/Doctor.js";
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listPendingDoctors = asyncHandler(async (_req, res) => {
  const doctors = await Doctor.find({ isApproved: false }).populate("user", "name email");
  res.json({ doctors });
});
export const approveDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.json({ doctor, message: "Doctor approved" });
});
export const adminOverview = asyncHandler(async (_req, res) => {
  const [patients, doctors, appointments] = await Promise.all([
    User.countDocuments({ role: "patient" }),
    Doctor.countDocuments(),
    Appointment.countDocuments()
  ]);
  res.json({ counts: { patients, doctors, appointments } });
});
