import React, { useEffect, useState } from "react";
import axios from "axios";

function DepartmentList() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/departments")
      .then(res => setDepartments(res.data));
  }, []);

  return (
    <div>
      <h2>Departments</h2>
      <ul>
        {departments.map(d => (
          <li key={d._id}>{d.departmentName} (Manager: {d.managerId})</li>
        ))}
      </ul>
    </div>
  );
}

export default DepartmentList;
