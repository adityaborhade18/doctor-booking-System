import mongoose from "mongoose";

const availabilitySchema = new mongoose.Schema({
  day: { type: String, enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], required: true },
  startTime: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  endTime: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ }
}, { _id: false });

const doctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  specialization: { type: String, required: true, trim: true },
  qualification: { type: String, required: true, trim: true },
  experience: { type: Number, min: 0, max: 70, default: 0 },
  consultationFee: { type: Number, min: 0, required: true },
  about: { type: String, maxlength: 1000, default: "" },
  clinicName: { type: String, trim: true, default: "" },
  city: { type: String, trim: true, required: true },
  availability: { type: [availabilitySchema], default: [] },
  isApproved: { type: Boolean, default: false }
}, { timestamps: true });

doctorSchema.index({ specialization: 1, city: 1, isApproved: 1 });
export default mongoose.model("Doctor", doctorSchema);
