import { Router } from "express";
import { listDoctors, getDoctor, myDoctorProfile, updateDoctorProfile } from "../controllers/doctorController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
const router = Router();
router.get("/", listDoctors);
router.get("/me/profile", protect, authorize("doctor"), myDoctorProfile);
router.put("/me/profile", protect, authorize("doctor"), updateDoctorProfile);
router.get("/:id", getDoctor);
export default router;
