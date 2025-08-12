import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(6);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/products/page?page=${page}&size=${size}`
      );

      const productList = res.data;
      setProducts(productList);
      setFilteredProducts(productList); // Default: show all

      // Extract unique categories
      const allCategories = productList.map((product) => product.category);
      const uniqueCategories = [...new Set(allCategories)];
      setCategories(uniqueCategories);


    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handleCategoryChange = (e) => {
    const selected = e.target.value;
    setSelectedCategory(selected);

    if (selected === "") {
      setFilteredProducts(products); // Show all
    } else {
      const filtered = products.filter((prod) => prod.category === selected);
      setFilteredProducts(filtered);
    }
  };

  const handleNext = () => setPage(page + 1);
  const handlePrev = () => setPage(Math.max(0, page - 1));

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4 text-primary">
         Products - Page {page + 1}
      </h2>





      {/* Top Layout Row: Left Dropdown + Right Product Grid */}
      
      <div className="row">
        {/* Left Sidebar Filter */}
        <div className="col-md-3 mb-4">
          <label htmlFor="categorySelect" className="form-label fw-bold">
            Filter by Category:
          </label>


          <select
            className="form-select"
            id="categorySelect"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="">-- All Categories --</option>
            {
            categories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>



        </div>

        {/* Right Product Grid */}
        <div className="col-md-9">
         <div className={`row ${filteredProducts.length <= 2 ? 'justify-content-center' : ''}`}>
  {filteredProducts.length > 0 ? (
    filteredProducts.map((prod) => (
      <div key={prod.id} className="col-md-4 col-sm-6 mb-4 d-flex justify-content-center">
        <div className="card h-100 shadow-sm" style={{ width: "100%", maxWidth: "300px" }}>
          <img
            src={prod.imageUrl}
            className="card-img-top"
            alt={prod.name}
            style={{
              height: "200px",
              objectFit: "cover",
              width: "100%",
            }}
          />
          <div className="card-body">
            <h5 className="card-title text-truncate">{prod.name}</h5>
            <h5 className="card-title text-truncate">{prod.category}</h5>
            <p className="card-text text-muted mb-1">
              {prod.description?.slice(0, 50)}...
            </p>
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-success fw-bold">₹{prod.price}</span>
              <span className="badge bg-warning text-dark">
                ⭐ {prod.rating || "N/A"}
              </span>
            </div>
          </div>
          <div className="card-footer d-flex justify-content-between small">
            <small>Qty: {prod.qty}</small>
            <small>SKU: {prod.sku}</small>
          </div>
        </div>
      </div>
    ))
  ) : (
    <div className="col-12 text-center">
      <p>No products found</p>
    </div>
  )}
</div>










        </div>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          className="btn btn-outline-primary"
          onClick={handlePrev}
          disabled={page === 0}
        >
          ⬅ Previous
        </button>
        <button
          className="btn btn-outline-success"
          onClick={handleNext}
          disabled={products.length < size}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default App;
