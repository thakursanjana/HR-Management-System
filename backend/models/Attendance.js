import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  attendanceId: String,
  employeeId: String,
  date: Date,
  status: String
});

export default mongoose.model("Attendance", attendanceSchema);
