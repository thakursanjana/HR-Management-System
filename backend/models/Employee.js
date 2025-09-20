import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  employeeId: String,
  name: String,
  email: String,
  phone: String,
  dob: Date,
  departmentId: String,
  designation: String,
  joinDate: Date,
  salary: Number
});

export default mongoose.model("Employee", employeeSchema);
