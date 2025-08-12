import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';


function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Welcome to Admin Dashboard</h2>

      <div className="row justify-content-center">
        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <i className="bi bi-plus-square-fill" style={{ fontSize: '2rem' }}></i>
              <h5 className="card-title mt-2">Add Product</h5>
              <button className="btn btn-success w-100" onClick={() => navigate('/add-product')}>
                Add
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <i className="bi bi-eye-fill" style={{ fontSize: '2rem' }}></i>
              <h5 className="card-title mt-2">View Products</h5>
              <button className="btn btn-primary w-100" onClick={() => navigate('/view-product')}>
                View
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
