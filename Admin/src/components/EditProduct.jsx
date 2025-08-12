import React, { useState, useEffect } from 'react';

const EditProduct = ({ product, onUpdate }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price);
    }
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({ ...product, name, price: parseInt(price) });
  };

  return (
    <div className="container mt-4">
      <h3>Edit Product</h3>
      <form onSubmit={handleSubmit} className="w-100 w-md-50 mx-auto">
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Price</label>
          <input className="form-control" type='number' value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <button type='submit' className="btn btn-primary w-100">Update</button>
      </form>
    </div>
  );
};

export default EditProduct;
