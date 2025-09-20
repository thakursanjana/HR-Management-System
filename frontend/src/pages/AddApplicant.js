import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddApplicant() {
  const [form, setForm] = useState({
    applicantId: "", name: "", email: "", resume: "", jobId: "", status: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/applicants", form)
      .then(() => alert("Applicant Added!"));
  };

  return (
    <div>
      <h2>Add Applicant</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Applicant ID" name="applicantId" onChange={handleChange} />
        <InputField label="Name" name="name" onChange={handleChange} />
        <InputField label="Email" name="email" type="email" onChange={handleChange} />
        <InputField label="Resume Link" name="resume" onChange={handleChange} />
        <InputField label="Job ID" name="jobId" onChange={handleChange} />
        <InputField label="Status" name="status" onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddApplicant;
