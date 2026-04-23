import { useState } from "react";
import axios from "axios";
import "../App.css";

export default function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "" });

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/api/register", data);
      alert("Registered!");
      window.location = "/";
    } catch {
      alert("Email exists");
    }
  };

  return (
    <div className="card">
      <h2>Create Account ✨</h2>

      <input placeholder="Name" onChange={(e) => setData({ ...data, name: e.target.value })}/>
      <input placeholder="Email" onChange={(e) => setData({ ...data, email: e.target.value })}/>
      <input type="password" placeholder="Password" onChange={(e) => setData({ ...data, password: e.target.value })}/>

      <button onClick={register}>Register</button>
    </div>
  );
}