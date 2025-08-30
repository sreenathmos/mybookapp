import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setLoggedInUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      setLoggedInUser(user);
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl mb-4">Login</h2>
      <input type="email" placeholder="Email"  value={email} onChange={e => setEmail(e.target.value)} className="border p-2 w-full mb-2" />
      <input  type="password"  placeholder="Password"  value={password} onChange={e => setPassword(e.target.value)} className="border p-2 w-full mb-2" />
      <button  onClick={handleLogin} className="bg-blue-500 text-white px-4 py-2 rounded" >  Login </button> </div>
  );
}

export default Login;
