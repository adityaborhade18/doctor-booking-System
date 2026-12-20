import Doctor from "../models/Doctor.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listDoctors = asyncHandler(async (req, res) => {
  const { search = "", specialization = "", city = "", maxFee } = req.query;
  const filter = { isApproved: true };
  if (specialization) filter.specialization = new RegExp(specialization, "i");
  if (city) filter.city = new RegExp(city, "i");
  if (maxFee && Number.isFinite(Number(maxFee))) filter.consultationFee = { $lte: Number(maxFee) };
  const doctors = await Doctor.find(filter).populate("user", "name email").sort({ createdAt: -1 });
  const result = doctors.filter(d => !search || `${d.user.name} ${d.specialization} ${d.city}`.toLowerCase().includes(search.toLowerCase()));
  res.json({ doctors: result });
});

export const getDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findOne({ _id: req.params.id, isApproved: true }).populate("user", "name email");
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.json({ doctor });
});

export const myDoctorProfile = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findOne({ user: req.user._id }).populate("user", "name email");
  if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });
  res.json({ doctor });
});

export const updateDoctorProfile = asyncHandler(async (req, res) => {
  const allowed = ["specialization", "qualification", "experience", "consultationFee", "about", "clinicName", "city", "availability"];
  const updates = {};
  for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
  const doctor = await Doctor.findOneAndUpdate({ user: req.user._id }, { $set: updates, $setOnInsert: {} }, { new: true, runValidators: true });
  if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });
  res.json({ doctor, message: "Profile updated. Admin approval may be required for public listing." });
});
