import { useState } from "react";
import axios from "axios";

export default function Login({ setUserId }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    axios.post("http://localhost:8080/api/users/login", { email, password })
      .then(res => {
        alert(res.data);
        setUserId(1); // simple hardcoded userId for demo
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <input placeholder="Email" className="border p-2 mb-2 block" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" className="border p-2 mb-2 block" onChange={e => setPassword(e.target.value)} />
      <button onClick={login} className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
    </div>
  );
}
