import express from "express";
import multer from "multer";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import {
  checkResumeATS,
  improveResume,
  generateInterviewQuestions,
  evaluateAnswer,
} from "../controllers/ai.controller.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post(
  "/resume-ats/:jobId",
  isAuthenticated,
  upload.single("resume"),
  checkResumeATS,
);

router.post("/improve-resume", isAuthenticated, improveResume);

router.get("/interview/:jobId", isAuthenticated, generateInterviewQuestions);

router.post("/evaluate-answer", isAuthenticated, evaluateAnswer);

export default router;
