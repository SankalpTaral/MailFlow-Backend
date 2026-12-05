import express from "express";
import {
  createJob,
  deleteJob,
  getAllJobs,
  getJobById,
  updateJob,
} from "../controllers/job.controller.js";

const router = express.Router();

router.get("/", getAllJobs);

router.post("/", createJob);

router.get("/:id", getJobById);
router.delete("/:id", deleteJob);
router.patch("/:id", updateJob);

export default router;
