import React, { useEffect, useState } from "react";
import axios from "axios";

function RecruitmentList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/recruitment")
      .then(res => setJobs(res.data));
  }, []);

  return (
    <div>
      <h2>Job Openings</h2>
      <ul>
        {jobs.map(j => (
          <li key={j._id}>
            <strong>{j.title}</strong> | {j.description} | Status: {j.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecruitmentList;
