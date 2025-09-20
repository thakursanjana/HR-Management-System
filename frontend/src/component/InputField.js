import React from "react";

function InputField({ label, name, type="text", onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>{label}</label><br />
      <input name={name} type={type} onChange={onChange} required />
    </div>
  );
}

export default InputField;
