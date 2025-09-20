import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  departmentId: String,
  departmentName: String,
  managerId: String
});

export default mongoose.model("Department", departmentSchema);
