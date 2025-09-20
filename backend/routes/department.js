import express from "express";
import Department from "../models/Department.js";

const router = express.Router();

// Get all departments
router.get("/", async (req, res) => {
  const departments = await Department.find();
  res.json(departments);
});

// Add department
router.post("/", async (req, res) => {
  const newDept = new Department(req.body);
  await newDept.save();
  res.json({ message: "Department added!" });
});

export default router;
