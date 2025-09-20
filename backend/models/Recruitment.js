import mongoose from "mongoose";

const recruitmentSchema = new mongoose.Schema({
  jobId: String,
  title: String,
  description: String,
  postDate: Date,
  status: String
});

export default mongoose.model("Recruitment", recruitmentSchema);
