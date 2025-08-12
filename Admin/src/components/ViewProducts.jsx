import React from 'react';
// Displays a list of products in a table format
// Includes edit and delete options

const ViewProducts = ({ products, onEdit, onDelete, setView }) => (
  <div className="container mt-4">
    <h3>All Products</h3>
    <table className="table table-bordered table-hover mt-3">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Price</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.price}</td>
            <td>
              <button className="btn btn-warning btn-sm me-2" onClick={() => { onEdit(p); setView('edit'); }}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => onDelete(p.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);


export default ViewProducts;