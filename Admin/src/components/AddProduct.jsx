import React, { useState } from 'react';

const AddProduct = ({ onAdd, product = {}, isEdit = false }) => {
  const [name, setName] = useState(product.name || '');
  const [price, setPrice] = useState(product.price || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price) return;
    onAdd({ id: product.id || Date.now(), name, price });
    setName('');
    setPrice('');
  };

  return (
    <div className="container mt-4">
      <h3>{isEdit ? 'Edit' : 'Add'} Product</h3>
      <form onSubmit={handleSubmit} className="w-100 w-md-50 mx-auto">
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Price</label>
          <input className="form-control" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <button className="btn btn-success w-100" type="submit">{isEdit ? 'Update' : 'Add'} Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
