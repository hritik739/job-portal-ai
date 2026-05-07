import express from "express";
import multer from "multer";
import {
  applyJob,
  checkEligibility,
  getApplicantsForRecruiter,
  updateApplicationStatus,
  getMyApplications,
} from "../controllers/application.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/apply/:id", isAuthenticated, upload.single("resume"), applyJob);

router.get("/eligibility/:id", isAuthenticated, checkEligibility);

router.get("/my-applications", isAuthenticated, getMyApplications);

router.get("/recruiter/applicants", isAuthenticated, getApplicantsForRecruiter);

router.put("/status/:id", isAuthenticated, updateApplicationStatus);

export default router;
