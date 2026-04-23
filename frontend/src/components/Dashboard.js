import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

export default function Dashboard() {
  const [grievances, setGrievances] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/grievances", {
      headers: { Authorization: token },
    });
    setGrievances(res.data);
  };

  const add = async () => {
    await axios.post(
      "http://localhost:5000/api/grievances",
      { title },
      { headers: { Authorization: token } }
    );
    setTitle("");
    fetchData();
  };

  const del = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/grievances/${id}`,
      { headers: { Authorization: token } }
    );
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="dashboard">
      
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Student Panel</h2>
        <button onClick={() => {
          localStorage.removeItem("token");
          window.location = "/";
        }}>
          Logout
        </button>
      </div>

      {/* Main */}
      <div className="main">
        <h2>Dashboard 📊</h2>

        <input
          placeholder="Enter grievance"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={add}>Submit</button>

        {grievances.map((g) => (
          <div key={g._id} className="grievance">
            <h4>{g.title}</h4>
            <button onClick={() => del(g._id)}>Delete</button>
          </div>
        ))}
      </div>

    </div>
  );
}