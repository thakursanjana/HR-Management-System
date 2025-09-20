import express from "express";
import Payroll from "../models/Payroll.js";

const router = express.Router();

// Get all payrolls
router.get("/", async (req, res) => {
  const payrolls = await Payroll.find();
  res.json(payrolls);
});

// Add payroll
router.post("/", async (req, res) => {
  const newPayroll = new Payroll(req.body);
  await newPayroll.save();
  res.json({ message: "Payroll record added!" });
});

export default router;
