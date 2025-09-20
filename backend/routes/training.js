import express from "express";
import Training from "../models/Training.js";

const router = express.Router();

// Get all trainings
router.get("/", async (req, res) => {
  const trainings = await Training.find();
  res.json(trainings);
});

// Add training
router.post("/", async (req, res) => {
  const newTraining = new Training(req.body);
  await newTraining.save();
  res.json({ message: "Training added!" });
});

export default router;
