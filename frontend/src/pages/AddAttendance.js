import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddAttendance() {
  const [form, setForm] = useState({
    attendanceId: "", employeeId: "", date: "", status: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/attendance", form)
      .then(() => alert("Attendance Recorded!"));
  };

  return (
    <div>
      <h2>Add Attendance</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Attendance ID" name="attendanceId" onChange={handleChange} />
        <InputField label="Employee ID" name="employeeId" onChange={handleChange} />
        <InputField label="Date" name="date" type="date" onChange={handleChange} />
        <InputField label="Status" name="status" onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddAttendance;
