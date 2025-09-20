import React, { useEffect, useState } from "react";
import axios from "axios";

function ApplicantList() {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/applicants")
      .then(res => setApplicants(res.data));
  }, []);

  return (
    <div>
      <h2>Applicants</h2>
      <ul>
        {applicants.map(a => (
          <li key={a._id}>{a.name} | {a.email} | Status: {a.status}</li>
        ))}
      </ul>
    </div>
  );
}

export default ApplicantList;
