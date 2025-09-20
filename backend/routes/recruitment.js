import express from "express";
import Recruitment from "../models/Recruitment.js";

const router = express.Router();

// Get all job openings
router.get("/", async (req, res) => {
  const jobs = await Recruitment.find();
  res.json(jobs);
});

// Add job opening
router.post("/", async (req, res) => {
  const newJob = new Recruitment(req.body);
  await newJob.save();
  res.json({ message: "Job opening added!" });
});

export default router;
