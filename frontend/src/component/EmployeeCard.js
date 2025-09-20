import React from "react";

function EmployeeCard({ employee }) {
  return (
    <div style={{border: "1px solid gray", margin: "5px", padding: "10px"}}>
      <h3>{employee.name}</h3>
      <p>Email: {employee.email}</p>
      <p>Designation: {employee.designation}</p>
    </div>
  );
}

export default EmployeeCard;
