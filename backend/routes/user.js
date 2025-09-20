import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Get all users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Add user
router.post("/", async (req, res) => {
  const newUser = new User(req.body);
  await newUser.save();
  res.json({ message: "User added!" });
});

export default router;
