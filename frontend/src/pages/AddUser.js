import React, { useState } from "react";
import axios from "axios";
import InputField from "../components/InputField";

function AddUser() {
  const [form, setForm] = useState({
    userId: "", username: "", password: "", role: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/users", form)
      .then(() => alert("User Added!"));
  };

  return (
    <div>
      <h2>Add User</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="User ID" name="userId" onChange={handleChange} />
        <InputField label="Username" name="username" onChange={handleChange} />
        <InputField label="Password" name="password" type="password" onChange={handleChange} />
        <InputField label="Role" name="role" onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddUser;
