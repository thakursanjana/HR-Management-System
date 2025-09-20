import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddLeave() {
  const [form, setForm] = useState({
    leaveId: "", employeeId: "", startDate: "", endDate: "", type: "", status: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/leaves", form)
      .then(() => alert("Leave Added!"));
  };

  return (
    <div>
      <h2>Add Leave Request</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Leave ID" name="leaveId" onChange={handleChange} />
        <InputField label="Employee ID" name="employeeId" onChange={handleChange} />
        <InputField label="Start Date" name="startDate" type="date" onChange={handleChange} />
        <InputField label="End Date" name="endDate" type="date" onChange={handleChange} />
        <InputField label="Type" name="type" onChange={handleChange} />
        <InputField label="Status" name="status" onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddLeave;
