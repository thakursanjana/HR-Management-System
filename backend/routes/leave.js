import express from "express";
import Leave from "../models/Leave.js";

const router = express.Router();

// Get all leave requests
router.get("/", async (req, res) => {
  const leaves = await Leave.find();
  res.json(leaves);
});

// Add leave request
router.post("/", async (req, res) => {
  const newLeave = new Leave(req.body);
  await newLeave.save();
  res.json({ message: "Leave request added!" });
});

export default router;
