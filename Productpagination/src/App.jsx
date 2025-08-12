import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(8);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/products/page?page=${page}&size=${size}`
      );

      console.log(res);
      console.log(res.data);
      console.log(res.data.length);
      setProducts(res.data); // ✅ FIXED LINE
      setTotalPages(res.data.length); // ✅ Keep this as-is

    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handlePageClick = (pageNo) => {
    setPage(pageNo);
  };

  // ✅ Pre-created array of page numbers
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i);

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4 text-primary">
        🛒 Products - Page {page + 1}
      </h2>

      <div className="row">
        {products.length > 0 ? (
          products.map((prod) => (
            <div key={prod.id} className="col-md-3 col-sm-6 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={prod.image}
                  className="card-img-top"
                  alt={prod.name}
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body">
                  <h5 className="card-title text-truncate">{prod.name}</h5>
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
            <p>No products available</p>
          </div>
        )}
      </div>

      {/* ✅ Pagination rendered using pre-created array */}

      
      <div className="d-flex justify-content-center gap-2 mt-4">
        {pageNumbers.map((pageNo) => (
          <button
            key={pageNo}
            className={`btn ${
              page === pageNo ? "btn-primary" : "btn-outline-secondary"
            }`}
            onClick={() => handlePageClick(pageNo)}
          >
            {pageNo + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
