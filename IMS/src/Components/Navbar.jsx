import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-orange-500 dark:bg-orange-700 px-4 py-4 shadow-md flex justify-between items-center">
      <h1 className="text-2xl font-bold">Admin Panel</h1>
      <ul className="flex gap-4">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/login" className="hover:underline">Login</Link></li>
      </ul>
    </nav>
  );
}
