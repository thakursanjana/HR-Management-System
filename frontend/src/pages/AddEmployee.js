import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddEmployee() {
  const [form, setForm] = useState({
    employeeId: "", name: "", email: "", phone: "", designation: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/employees", form)
      .then(() => alert("Employee Added!"));
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Employee ID" name="employeeId" onChange={handleChange} />
        <InputField label="Name" name="name" onChange={handleChange} />
        <InputField label="Email" name="email" type="email" onChange={handleChange} />
        <InputField label="Phone" name="phone" onChange={handleChange} />
        <InputField label="Designation" name="designation" onChange={handleChange} />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddEmployee;
