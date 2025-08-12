import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ViewProduct() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // 🔁 Fetch products on component mount
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("❌ Error fetching products:", err);
      alert("Failed to load products.");
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8080/api/products/${id}`);
      alert("✅ Product deleted!");
      loadProducts(); // 🔄 Refresh product list
    } catch (err) {
      console.error("❌ Error deleting product:", err);
      alert("Failed to delete product.");
    }
  };

  const editProduct = (id) => {
    navigate(`/edit-product/${id}`);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">All Products</h2>

      <table className="table table-bordered shadow text-center">
        <thead className="table-dark">
          <tr>
            <th>Sr No.</th>
            <th>Name</th>
            <th>Price (₹)</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((prod, index) => (
            <tr key={prod.id}>
              <td>{index + 1}</td>
              <td>{prod.name}</td>
              <td>{prod.price}</td>
              <td>{prod.description}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => editProduct(prod.id)}>
                  ✏️ Edit
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteProduct(prod.id)}>
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan="5">No products available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewProduct;
