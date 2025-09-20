import mongoose from "mongoose";

const applicantSchema = new mongoose.Schema({
  applicantId: String,
  name: String,
  email: String,
  resume: String,
  jobId: String,
  status: String
});

export default mongoose.model("Applicant", applicantSchema);
