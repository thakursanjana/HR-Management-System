import mongoose from "mongoose";

const payrollSchema = new mongoose.Schema({
  payrollId: String,
  employeeId: String,
  basicSalary: Number,
  deductions: Number,
  netSalary: Number,
  payDate: Date
});

export default mongoose.model("Payroll", payrollSchema);
