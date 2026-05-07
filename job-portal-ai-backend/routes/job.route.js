import express from "express";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import {
  postJob,
  getMyJobs,
  getAllJobs,
  getJobById,
  closeJob,
  deleteJob,
} from "../controllers/job.controller.js";

const router = express.Router();

router.post("/post", isAuthenticated, postJob);
router.get("/get", getAllJobs);
router.get("/my-jobs", isAuthenticated, getMyJobs);
router.get("/get/:id", getJobById);

router.put("/close/:id", isAuthenticated, closeJob);
router.delete("/delete/:id", isAuthenticated, deleteJob);

export default router;
