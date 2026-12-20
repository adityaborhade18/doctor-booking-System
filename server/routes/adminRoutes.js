import { Router } from "express";
import { listPendingDoctors, approveDoctor, adminOverview } from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
const router = Router();
router.use(protect, authorize("admin"));
router.get("/overview", adminOverview);
router.get("/doctors/pending", listPendingDoctors);
router.patch("/doctors/:id/approve", approveDoctor);
export default router;
