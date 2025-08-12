import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5 ">
      <h2 className="text-center mb-4">Admin Dashboard</h2>
      <div className="row g-4 justify-content-center">

        <div className="col-md-4 ">
          <div className="card text-center shadow  bg-dark text-white border border-primary">
            <div className="card-body">
              <i className="bi bi-person-plus display-4 text-primary mb-3"></i>
              <h5 className="card-title">Add Product</h5>
              <button className="btn btn-primary" onClick={() => navigate('/add-product')}>Go</button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow bg-dark text-white border border-primary">
            <div className="card-body">
              <i className="bi bi-people-fill display-4 text-success mb-3"></i>
              <h5 className="card-title">View Product</h5>


              <button className="btn btn-success" onClick={() => navigate('/view-Product')}>Go</button>

              
            </div>
          </div>
        </div>

       

      </div>
    </div>
  );
}

export default Home;
