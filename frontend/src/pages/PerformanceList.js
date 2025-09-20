import React, { useEffect, useState } from "react";
import axios from "axios";

function PerformanceList() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/performance")
      .then(res => setReviews(res.data));
  }, []);

  return (
    <div>
      <h2>Performance Reviews</h2>
      <ul>
        {reviews.map(r => (
          <li key={r._id}>{r.employeeId} | Score: {r.score} | {r.comments}</li>
        ))}
      </ul>
    </div>
  );
}

export default PerformanceList;
