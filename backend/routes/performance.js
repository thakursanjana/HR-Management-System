import express from "express";
import Performance from "../models/Performance.js";

const router = express.Router();

// Get all performance reviews
router.get("/", async (req, res) => {
  const reviews = await Performance.find();
  res.json(reviews);
});

// Add performance review
router.post("/", async (req, res) => {
  const newReview = new Performance(req.body);
  await newReview.save();
  res.json({ message: "Performance review added!" });
});

export default router;
