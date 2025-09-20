import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddTraining() {
  const [form, setForm] = useState({
    trainingId: "", topic: "", date: "", trainer: "", participants: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    // Convert participants string to array
    const payload = {...form, participants: form.participants.split(",")};
    axios.post("http://localhost:5000/api/training", payload)
      .then(() => alert("Training Added!"));
  };

  return (
    <div>
      <h2>Add Training</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Training ID" name="trainingId" onChange={handleChange} />
        <InputField label="Topic" name="topic" onChange={handleChange} />
        <InputField label="Date" name="date" type="date" onChange={handleChange} />
        <InputField label="Trainer" name="trainer" onChange={handleChange} />
        <InputField label="Participants (comma separated IDs)" name="participants" onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddTraining;
