import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  appointmentDate: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  timeSlot: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  reason: { type: String, trim: true, maxlength: 500, default: "" },
  status: { type: String, enum: ["pending", "confirmed", "rejected", "cancelled", "completed"], default: "pending" }
}, { timestamps: true });

appointmentSchema.index({ doctor: 1, appointmentDate: 1, timeSlot: 1 }, { unique: true, partialFilterExpression: { status: { $in: ["pending", "confirmed"] } } });
export default mongoose.model("Appointment", appointmentSchema);
