import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Existing imports
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import DepartmentList from "./pages/DepartmentList";
import AddDepartment from "./pages/AddDepartment";
import AttendanceList from "./pages/AttendanceList";
import AddAttendance from "./pages/AddAttendance";
import LeaveList from "./pages/LeaveList";
import AddLeave from "./pages/AddLeave";
import PayrollList from "./pages/PayrollList";
import AddPayroll from "./pages/AddPayroll";
import RecruitmentList from "./pages/RecruitmentList";
import AddRecruitment from "./pages/AddRecruitment";

// New modules
import ApplicantList from "./pages/ApplicantList";
import AddApplicant from "./pages/AddApplicant";
import TrainingList from "./pages/TrainingList";
import AddTraining from "./pages/AddTraining";
import PerformanceList from "./pages/PerformanceList";
import AddPerformance from "./pages/AddPerformance";
import UserList from "./pages/UserList";
import AddUser from "./pages/AddUser";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Employee */}
        <Route path="/" element={<EmployeeList />} />
        <Route path="/add-employee" element={<AddEmployee />} />

        {/* Department */}
        <Route path="/departments" element={<DepartmentList />} />
        <Route path="/add-department" element={<AddDepartment />} />

        {/* Attendance */}
        <Route path="/attendance" element={<AttendanceList />} />
        <Route path="/add-attendance" element={<AddAttendance />} />

        {/* Leaves */}
        <Route path="/leaves" element={<LeaveList />} />
        <Route path="/add-leave" element={<AddLeave />} />

        {/* Payroll */}
        <Route path="/payroll" element={<PayrollList />} />
        <Route path="/add-payroll" element={<AddPayroll />} />

        {/* Recruitment */}
        <Route path="/recruitment" element={<RecruitmentList />} />
        <Route path="/add-recruitment" element={<AddRecruitment />} />

        {/* Applicant */}
        <Route path="/applicants" element={<ApplicantList />} />
        <Route path="/add-applicant" element={<AddApplicant />} />

        {/* Training */}
        <Route path="/training" element={<TrainingList />} />
        <Route path="/add-training" element={<AddTraining />} />

        {/* Performance */}
        <Route path="/performance" element={<PerformanceList />} />
        <Route path="/add-performance" element={<AddPerformance />} />

        {/* Users */}
        <Route path="/users" element={<UserList />} />
        <Route path="/add-user" element={<AddUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
