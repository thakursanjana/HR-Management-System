import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddPayroll() {
  const [form, setForm] = useState({
    payrollId: "", employeeId: "", basicSalary: "", deductions: "", netSalary: "", payDate: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/payroll", form)
      .then(() => alert("Payroll Record Added!"));
  };

  return (
    <div>
      <h2>Add Payroll</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Payroll ID" name="payrollId" onChange={handleChange} />
        <InputField label="Employee ID" name="employeeId" onChange={handleChange} />
        <InputField label="Basic Salary" name="basicSalary" type="number" onChange={handleChange} />
        <InputField label="Deductions" name="deductions" type="number" onChange={handleChange} />
        <InputField label="Net Salary" name="netSalary" type="number" onChange={handleChange} />
        <InputField label="Pay Date" name="payDate" type="date" onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddPayroll;
