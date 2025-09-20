import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
  leaveId: String,
  employeeId: String,
  startDate: Date,
  endDate: Date,
  type: String,
  status: String
});

export default mongoose.model("Leave", leaveSchema);
