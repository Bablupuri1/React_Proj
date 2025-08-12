import React from 'react';
// Top navigation bar with a Login button

const Navbar = ({ onLoginClick }) => (
  <nav className="navbar navbar-dark bg-dark px-4">
    <span className="navbar-brand mb-0 h1">MyShop Admin</span>
    <button className="btn btn-outline-light" onClick={onLoginClick}>Login</button>
  </nav>
);

export default Navbar;
