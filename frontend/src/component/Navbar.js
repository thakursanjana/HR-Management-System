import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{padding: "10px", background: "#f1f1f1"}}>
      <Link to="/">Employees</Link> | 
      <Link to="/departments">Departments</Link> | 
      <Link to="/attendance">Attendance</Link> | 
      <Link to="/leaves">Leaves</Link> | 
      <Link to="/payroll">Payroll</Link> | 
      <Link to="/recruitment">Recruitment</Link> | 
      <Link to="/applicants">Applicants</Link> | 
      <Link to="/training">Training</Link> | 
      <Link to="/performance">Performance</Link> | 
      <Link to="/users">Users</Link>
    </nav>
  );
}

export default Navbar;
