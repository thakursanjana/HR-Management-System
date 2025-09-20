import mongoose from "mongoose";

const trainingSchema = new mongoose.Schema({
  trainingId: String,
  topic: String,
  date: Date,
  trainer: String,
  participants: [String]
});

export default mongoose.model("Training", trainingSchema);
