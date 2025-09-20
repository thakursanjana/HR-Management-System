import express from "express";
import Applicant from "../models/Applicant.js";

const router = express.Router();

// Get all applicants
router.get("/", async (req, res) => {
  const applicants = await Applicant.find();
  res.json(applicants);
});

// Add applicant
router.post("/", async (req, res) => {
  const newApplicant = new Applicant(req.body);
  await newApplicant.save();
  res.json({ message: "Applicant added!" });
});

export default router;
