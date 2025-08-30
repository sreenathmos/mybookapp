import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import BookSearch from "./Components/BookSearch";
import Favourites from "./Components/Favourites";
import Login from "./Components/Login";
import Register from "./Components/Register";

function App() {
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser"))
  );
  const navigate = useNavigate(); 

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    navigate("/login"); 
  };

  return (
    <div>
   <nav className="p-4 bg-gray-800 text-white flex gap-4 items-center">
   <span className="font-bold text-lg">SM Book App</span>
   <Link to="/">Search</Link>
   <Link to="/favourites">Favourites</Link>
   {loggedInUser ? ( <>
            <span className="ml-auto">Hi, {loggedInUser.email}</span>
            <button  onClick={handleLogout} className="bg-red-500 px-2 py-1 rounded ml-2"  >   Logout </button>
          </>
        ) : (
          <>
            <Link className="ml-auto" to="/login">Login</Link>
            <Link to="/register">Register</Link></>
        )}
      </nav>

      
      <Routes>
        <Route path="/" element={<BookSearch />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/login" element={<Login setLoggedInUser={setLoggedInUser} />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
