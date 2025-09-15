import React from "react";
import { Routes, Route, Link } from "react-router";
import Home from "./components/Home";
import AddPost from "./components/AddPost";

function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="nav-logo">BloggingSite</Link>
        <Link to="/add" className="nav-button">Add Post +</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddPost />} />
      </Routes>
    </div>
  );
}

export default App;
