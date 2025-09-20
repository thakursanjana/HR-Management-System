import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();

// Get all employees
router.get("/", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// Add employee
router.post("/", async (req, res) => {
  const newEmployee = new Employee(req.body);
  await newEmployee.save();
  res.json({ message: "Employee added!" });
});

export default router;
