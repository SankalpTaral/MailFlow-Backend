
import AppError from "../AppError.js";
import crypto from "node:crypto";
import emailSchema from "../validators/emailValidator.js";
import updateJobSchema from "../validators/updateJobSchema.js";
import { sendResponse } from "../utils/response.js";
import pool from "../config/db.js";

export const createJob = async (req, res, next) => {
  try {
    const validation = emailSchema.safeParse(req.body);

    if (!validation.success) {
      return next(new AppError("Invalid email data", 400));
    }

    const { recipient , message , subject } = validation.data;

   
    const result = await pool.query(
  `INSERT INTO jobs (recipient, subject, message)
   VALUES ($1, $2, $3)
   RETURNING *`,
  [recipient, subject, message]
);

    const job = result.rows[0];


    return sendResponse(
      res,
      201,
      "Email Job is created successfully",
      job
    );
  } catch (err) {
    next(err);
  }
};
export const getAllJobs = async (req, res, next) => {
  try{
  const jobs = await pool.query("SELECT * FROM jobs")
  //pool.query() returns a result object, not an array of jobs.
  return res.status(200).json({
    success: true,
    count: jobs.rowCount,
    data: jobs.rows,
  });
}catch(err){
    next(err);
}
};

export const getJobById = async (req, res, next) => {
  const jobId = req.params.id;
const result = await pool.query(
  "SELECT * FROM jobs WHERE id = $1",
  [jobId]
);
const job = result.rows[0];

  if (result.rowCount === 0) return next(new AppError("Job not found", 404));
  return sendResponse(res, 200, "Here is the job", job);
};



export const updateJob = async (req, res, next) => {
  try {
    const jobId = req.params.id;
    const { recipient, subject, message } = req.body;

    // Ensure at least one field is provided
    if (
      recipient === undefined &&
      subject === undefined &&
      message === undefined
    ) {
      return next(new AppError("Provide at least one field to update", 400));
    }

    // Validate only provided fields
    const updates = {};

    if (recipient !== undefined) updates.recipient = recipient;
    if (subject !== undefined) updates.subject = subject;
    if (message !== undefined) updates.message = message;

    const validation = updateJobSchema.safeParse(updates);

    if (!validation.success) {
      return next(new AppError("Invalid update data", 400));
    }

    const result = await pool.query(
      `UPDATE jobs
       SET recipient = COALESCE($1, recipient),
           subject = COALESCE($2, subject),
           message = COALESCE($3, message)
       WHERE id = $4
       RETURNING *`,
      [
        recipient ?? null,
        subject ?? null,
        message ?? null,
        jobId,
      ]
    );

    if (result.rowCount === 0) {
      return next(new AppError("Job not found", 404));
    }

    const job = result.rows[0];

    return sendResponse(res, 200, "Job updated successfully", job);
  } catch (err) {
    next(err);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const jobId = req.params.id;

    const result = await pool.query(
      "DELETE FROM jobs WHERE id = $1 RETURNING *",
      [jobId]
    );

    if (result.rowCount === 0) {
      return next(new AppError("Job not found", 404));
    }

    const job = result.rows[0];

    return sendResponse(res, 200, "Job deleted successfully", job);
  } catch (err) {
    next(err);
  }
};