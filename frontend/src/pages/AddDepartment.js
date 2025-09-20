import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddDepartment() {
  const [form, setForm] = useState({
    departmentId: "", departmentName: "", managerId: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/departments", form)
      .then(() => alert("Department Added!"));
  };

  return (
    <div>
      <h2>Add Department</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Department ID" name="departmentId" onChange={handleChange} />
        <InputField label="Department Name" name="departmentName" onChange={handleChange} />
        <InputField label="Manager ID" name="managerId" onChange={handleChange} />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddDepartment;
