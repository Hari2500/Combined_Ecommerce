import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = () => {
    axios.post("http://localhost:8080/api/users/register", { name, email, password })
      .then(() => alert("Registered successfully"))
      .catch(err => console.error(err));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <input placeholder="Name" className="border p-2 mb-2 block" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" className="border p-2 mb-2 block" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" className="border p-2 mb-2 block" onChange={e => setPassword(e.target.value)} />
      <button onClick={register} className="bg-green-600 text-white px-4 py-2 rounded">Register</button>
    </div>
  );
}
