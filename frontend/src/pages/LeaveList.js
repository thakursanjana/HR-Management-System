import React, { useEffect, useState } from "react";
import axios from "axios";

function LeaveList() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leaves")
      .then(res => setLeaves(res.data));
  }, []);

  return (
    <div>
      <h2>Leave Requests</h2>
      <ul>
        {leaves.map(l => (
          <li key={l._id}>{l.employeeId} | {l.type} | {l.status}</li>
        ))}
      </ul>
    </div>
  );
}

export default LeaveList;
