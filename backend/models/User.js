import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userId: String,
  username: String,
  password: String,
  role: String   // Admin / HR
});

export default mongoose.model("User", userSchema);
