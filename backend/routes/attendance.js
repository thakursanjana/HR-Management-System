import express from "express";
import Attendance from "../models/Attendance.js";

const router = express.Router();

// Get all attendance records
router.get("/", async (req, res) => {
  const records = await Attendance.find();
  res.json(records);
});

// Add attendance
router.post("/", async (req, res) => {
  const newRecord = new Attendance(req.body);
  await newRecord.save();
  res.json({ message: "Attendance recorded!" });
});

export default router;
