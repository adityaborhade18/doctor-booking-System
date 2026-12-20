import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createAppointment = asyncHandler(async (req, res) => {
  const { doctorId, appointmentDate, timeSlot, reason = "" } = req.body;
  if (!doctorId || !appointmentDate || !timeSlot) return res.status(400).json({ message: "Doctor, date and time slot are required" });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(timeSlot)) return res.status(400).json({ message: "Invalid date or time format" });
  if (appointmentDate < new Date().toISOString().slice(0, 10)) return res.status(400).json({ message: "Past dates cannot be booked" });
  const doctor = await Doctor.findOne({ _id: doctorId, isApproved: true });
  if (!doctor) return res.status(404).json({ message: "Approved doctor not found" });
  const day = new Date(`${appointmentDate}T12:00:00`).toLocaleDateString("en-US", { weekday: "long" });
  const available = doctor.availability.some(a => a.day === day && timeSlot >= a.startTime && timeSlot < a.endTime);
  if (!available) return res.status(400).json({ message: "Doctor is not available at this time" });
  try {
    const appointment = await Appointment.create({ patient: req.user._id, doctor: doctor._id, appointmentDate, timeSlot, reason });
    res.status(201).json({ appointment, message: "Appointment request submitted" });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "This slot has already been booked" });
    throw error;
  }
});

export const myAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ patient: req.user._id }).populate({ path: "doctor", populate: { path: "user", select: "name email" } }).sort({ appointmentDate: 1, timeSlot: 1 });
  res.json({ appointments });
});

export const doctorAppointments = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findOne({ user: req.user._id });
  if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });
  const appointments = await Appointment.find({ doctor: doctor._id }).populate("patient", "name email").sort({ appointmentDate: 1, timeSlot: 1 });
  res.json({ appointments });
});

export const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findOne({ user: req.user._id });
  if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });
  const { status } = req.body;
  if (!["confirmed", "rejected", "completed"].includes(status)) return res.status(400).json({ message: "Invalid appointment status" });
  const appointment = await Appointment.findOneAndUpdate({ _id: req.params.id, doctor: doctor._id }, { status }, { new: true, runValidators: true });
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  res.json({ appointment });
});

export const cancelAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findOne({ _id: req.params.id, patient: req.user._id });
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  if (["completed", "cancelled"].includes(appointment.status)) return res.status(400).json({ message: "This appointment cannot be cancelled" });
  appointment.status = "cancelled";
  await appointment.save();
  res.json({ appointment, message: "Appointment cancelled" });
});
