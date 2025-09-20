import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddPerformance() {
  const [form, setForm] = useState({
    reviewId: "", employeeId: "", reviewDate: "", score: "", comments: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/performance", form)
      .then(() => alert("Performance Review Added!"));
  };

  return (
    <div>
      <h2>Add Performance Review</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Review ID" name="reviewId" onChange={handleChange} />
        <InputField label="Employee ID" name="employeeId" onChange={handleChange} />
        <InputField label="Review Date" name="reviewDate" type="date" onChange={handleChange} />
        <InputField label="Score" name="score" type="number" onChange={handleChange} />
        <InputField label="Comments" name="comments" onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddPerformance;
