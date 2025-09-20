import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/users")
      .then(res => setUsers(res.data));
  }, []);

  return (
    <div>
      <h2>System Users</h2>
      <ul>
        {users.map(u => (
          <li key={u._id}>{u.username} | Role: {u.role}</li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
