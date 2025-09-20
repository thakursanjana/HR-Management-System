import React, { useEffect, useState } from "react";
import axios from "axios";

function AttendanceList() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/attendance")
      .then(res => setRecords(res.data));
  }, []);

  return (
    <div>
      <h2>Attendance Records</h2>
      <ul>
        {records.map(r => (
          <li key={r._id}>{r.employeeId} - {r.date.substring(0,10)} - {r.status}</li>
        ))}
      </ul>
    </div>
  );
}

export default AttendanceList;
