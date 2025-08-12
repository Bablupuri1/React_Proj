import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      
      {/* Navbar Section */}
      <header className="bg-white border-bottom shadow-sm py-3">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <img src="/images/hdfc-logo.png" alt="Logo" width="40" className="me-2" />
            <h4 className="mb-0 text-primary fw-bold">HDFC Admin Panel</h4>
          </div>
          <Link to="/login" className="btn btn-outline-primary">Login</Link>
        </div>
      </header>

   

      {/* Features Section */}
      <div className="container my-5 flex-grow-1">
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <img src="/images/account1.jpeg" className="mb-3 rounded" alt="Open Accounts" width="100" />
            <h5 className="fw-bold">Open Accounts</h5>
            <p>Create bank accounts instantly with one click.</p>
          </div>
          <div className="col-md-4 mb-4">
            <img src="/images/secure.png" className="mb-3 rounded" alt="Secure Banking" width="100" />
            <h5 className="fw-bold">Secure Banking</h5>
            <p>Encrypted access for secure transactions and data.</p>
          </div>
          <div className="col-md-4 mb-4">
            <img src="/images/track.png" className="mb-3 rounded" alt="Track Customers" width="100" />
            <h5 className="fw-bold">Track Customers</h5>
            <p>Monitor and manage customer activities and reports.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        &copy; 2025 HDFC Bank. All Rights Reserved.
      </footer>
    </div>
  );
}
