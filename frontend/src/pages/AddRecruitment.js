import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddRecruitment() {
  const [form, setForm] = useState({
    jobId: "", title: "", description: "", postDate: "", status: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/recruitment", form)
      .then(() => alert("Job Opening Added!"));
  };

  return (
    <div>
      <h2>Add Job Opening</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Job ID" name="jobId" onChange={handleChange} />
        <InputField label="Title" name="title" onChange={handleChange} />
        <InputField label="Description" name="description" onChange={handleChange} />
        <InputField label="Post Date" name="postDate" type="date" onChange={handleChange} />
        <InputField label="Status" name="status" onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddRecruitment;
