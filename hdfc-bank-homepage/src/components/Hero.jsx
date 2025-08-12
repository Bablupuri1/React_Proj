import React from 'react';
import './Hero.css'; // Ensure this is imported

const Hero = () => {
  return (
    <div className="hero-section min-vh-100 d-flex align-items-center justify-content-center text-white text-center w-100">
      <div className="bg-dark bg-opacity-75 p-5 rounded">
        <h1 className="display-4 fw-bold">Welcome to HDFC Bank</h1>
        <p className="lead">Safe. Trusted. Anytime Banking.</p>
        <div className="mt-4">
          <button className="btn btn-danger me-3 px-4">Customer Login</button>
          <button className="btn btn-warning text-dark px-4">Admin Login</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
