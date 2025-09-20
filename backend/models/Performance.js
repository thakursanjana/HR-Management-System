import mongoose from "mongoose";

const performanceSchema = new mongoose.Schema({
  reviewId: String,
  employeeId: String,
  reviewDate: Date,
  score: Number,
  comments: String
});

export default mongoose.model("Performance", performanceSchema);
