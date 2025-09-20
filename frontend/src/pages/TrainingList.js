import React, { useEffect, useState } from "react";
import axios from "axios";

function TrainingList() {
  const [trainings, setTrainings] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/training")
      .then(res => setTrainings(res.data));
  }, []);

  return (
    <div>
      <h2>Training Programs</h2>
      <ul>
        {trainings.map(t => (
          <li key={t._id}>{t.topic} | Trainer: {t.trainer} | Date: {t.date.substring(0,10)}</li>
        ))}
      </ul>
    </div>
  );
}

export default TrainingList;
