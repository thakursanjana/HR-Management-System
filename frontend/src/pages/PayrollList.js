import React, { useEffect, useState } from "react";
import axios from "axios";

function PayrollList() {
  const [payrolls, setPayrolls] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/payroll")
      .then(res => setPayrolls(res.data));
  }, []);

  return (
    <div>
      <h2>Payroll Records</h2>
      <ul>
        {payrolls.map(p => (
          <li key={p._id}>{p.employeeId} | Net Salary: {p.netSalary}</li>
        ))}
      </ul>
    </div>
  );
}

export default PayrollList;
