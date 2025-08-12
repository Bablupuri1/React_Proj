import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    loadProduct();
  }, [id]); // ✅ Correct dependency

  const loadProduct = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/products/${id}`);
      setProduct(res.data);
    } catch (err) {
      console.error("❌ Error fetching product:", err);
      alert("Failed to load product.");
    }
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/api/products/${id}`, product);
      alert("✅ Product updated!");
      navigate("/view-product");
    } catch (err) {
      console.error("❌ Error updating product:", err);
      alert("Update failed.");
    }
  };

  return (
    <div className="container mt-5 col-md-6">
      <h2 className="text-center mb-4">✏️ Edit Product</h2>

      <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            className="form-control"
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
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-success">
          Update
        </button>
      </form>
    </div>
  );
}

export default EditProduct;
