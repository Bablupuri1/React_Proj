import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import Navbar from './Navbar'; // if you want Navbar on this page too

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/products", product);
      alert("✅ Product Added Successfully!");
      navigate("/view-product");
    } catch (error) {
      console.error("❌ Error adding product:", error);
      alert("❌ Failed to add product!");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5 col-md-6">
        <h2 className="text-center mb-4">➕ Add New Product</h2>

        <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
          <div className="mb-3">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter product name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Price (₹)</label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter price"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter product description"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary">
            Add Product
          </button>
        </form>
      </div>
    </>
  );
}

export default AddProduct;
