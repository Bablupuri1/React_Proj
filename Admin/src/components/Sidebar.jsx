// Sidebar for admin panel navigation
// setView is a function prop to switch views (add/view products)
import React from 'react';

const Sidebar = ({ setView }) => (
  <div className="bg-light border-end p-3" style={{ width: '200px' }}>
    <h5>Admin Menu</h5>
    <ul className="nav flex-column">
      <li className="nav-item">
        <button className="btn btn-link nav-link" onClick={() => setView('add')}>Add Product</button>
      </li>
      <li className="nav-item">
        <button className="btn btn-link nav-link" onClick={() => setView('view')}>View Products</button>
      </li>
    </ul>
  </div>
);


export default Sidebar;
