import React from 'react';

// HomeSection displays the welcome message to the admin.
// Background stretches full width using a custom div without Bootstrap container.
const HomeSection = () => (
  <div className="py-5" style={{ backgroundColor: '#f8f9fa', width: '100%' }}>
    <div className="text-center">
      <h1 className="display-4 fw-bold">Welcome to MyShop Admin Panel</h1>
      <p className="lead">Manage your products efficiently with our dashboard.</p>
    </div>
  </div>
);

export default HomeSection;
