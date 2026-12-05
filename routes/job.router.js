import express from 'express'
import jobs from "../data/job.js";
import AppError from '../AppError.js';
import crypto from "node:crypto";
import emailSchema from '../validators/emailValidator.js';
import { sendResponse } from '../utils/response.js';
import updateJobSchema from '../validators/updateJobSchema.js';
updateJobSchema
const router = express.Router();

router.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    count: jobs.length,
    data: jobs,
  });
});

router.post("/", (req, res, next) => {
  const validation = emailSchema.safeParse(req.body);
  if (!validation.success) {
    return next(new AppError("Invalid email data", 400));
  }

  const job = {
    id: crypto.randomUUID(),
    recipient: validation.data.recipient,
    subject: validation.data.subject,
    message: validation.data.message,
    status: "queued",
    createdAt: new Date(),
  };

  jobs.push(job);

  return sendResponse(res, 201,"Email Job is created successfully", job);
});

router.get("/:id", (req, res, next) => {
  console.log("GET BY ID ROUTE HIT");
  const jobId = req.params.id;
  const job = jobs.find((job) => job.id === jobId);
  if (!job) return next(new AppError("Job not found", 404));
  return sendResponse(res, 200 ,"Here is the job", job);
});
router.delete("/:id", (req, res, next) => {
  const jobId = req.params.id;

  const index = jobs.findIndex((job) => job.id === jobId);

  if (index === -1) {
    return next(new AppError("Job not found", 404));
  }

  jobs.splice(index, 1);

  return sendResponse(res, 200, `Job with id ${jobId} deleted successfully`,{id : jobId});
});

router.patch("/:id", (req, res, next) => {
  const jobId = req.params.id;

  const job = jobs.find((job) => job.id === jobId);

  if (!job) {
    return next(new AppError("Job not found", 404));
  }

const validation = updateJobSchema.safeParse(req.body);

if (!validation.success) {
    return next(new AppError("Invalid update data", 400));
}

Object.assign(job, validation.data);

return sendResponse(res,200 ,"Job updated successfully", job);

  


});



export default router;
