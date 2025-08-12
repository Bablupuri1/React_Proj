// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import logo from '/hdfc-logo.png'; // Save logo in public/

export default function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <img src={logo} alt="HDFC Logo" width="50" className="me-3" />
      <Link className="navbar-brand fs-4" to="/">HDFC Admin Panel</Link>
      <div className="ms-auto">
        {isLoggedIn ? (
          <button className="btn btn-light" onClick={onLogout}>Logout</button>
        ) : (
          <Link to="/login" className="btn btn-light">Login</Link>
        )}
      </div>
    </nav>
  );
}
