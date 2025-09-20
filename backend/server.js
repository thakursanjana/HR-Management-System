import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// DB Connection
mongoose.connect("mongodb://127.0.0.1:27017/hrms", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// Import Routes
import employeeRoutes from "./routes/employee.js";
import departmentRoutes from "./routes/department.js";
import attendanceRoutes from "./routes/attendance.js";
import leaveRoutes from "./routes/leave.js";
import payrollRoutes from "./routes/payroll.js";
import recruitmentRoutes from "./routes/recruitment.js";
import applicantRoutes from "./routes/applicant.js";
import trainingRoutes from "./routes/training.js";
import performanceRoutes from "./routes/performance.js";
import userRoutes from "./routes/user.js";

// Use Routes
app.use("/api/employees", employeeRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/payroll", payrollRoutes);
app.use("/api/recruitment", recruitmentRoutes);
app.use("/api/applicants", applicantRoutes);
app.use("/api/training", trainingRoutes);
app.use("/api/performance", performanceRoutes);
app.use("/api/users", userRoutes);

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
