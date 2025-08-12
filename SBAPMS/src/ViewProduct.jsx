import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Used to navigate without reloading page

function AllProducts() {
  // State to store product data
  const [products, setProducts] = useState([]);

  // State to store a message (success or error)
  const [message, setMessage] = useState("");

  // Boolean flag to check if an error occurred
  const [isError, setIsError] = useState(false);

  // useNavigate is like anchor tag <a>, but in React it avoids reloading the page
  const navigate = useNavigate();

  // This function fetches all products from backend API
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:8090/api/products/displayall");
      const result = await response.json();

      if (result.success) {
        setProducts(result.data); // set the products
        setMessage(" " + result.message);
        setIsError(false);
      } else {
        setMessage(" Something is wrong: " + result.message);
        setIsError(true);
      }
    } catch (error) {
      setMessage("Server error"+error.message);
      setIsError(true);
    }
  };

  // useEffect runs when the component is loaded for the first time
  useEffect(() => {
    fetchProducts(); // fetch products when page loads
  }, []);


  
  return (
    <div className="container mt-5">
      <h2>All Products</h2>

      {/* Show message if available */}

      {
      message && 
      (
        <div className={`alert ${isError ? "alert-danger" : "alert-success"}`} role="alert">
          {message}
        </div>
      )
      
      }

      {/* Table to show product list */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Price</th><th>Category</th><th>Description</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>{p.category}</td>
                <td>{p.description}</td>
                <td>
                  {/* Edit Button */}
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => navigate(`/edit-product/${p.id}`)}
                  >
                    Edit
                  </button>

                  {/* Delete Button */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => navigate(`/delete-product/${p.id}`)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">No products available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AllProducts;
