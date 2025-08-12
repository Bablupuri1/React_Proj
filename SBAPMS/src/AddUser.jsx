import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();//use to prevent default page loading i think this is default behavior of form

    const product = { name, price, category, description };


    try {


      
      const response = await fetch(
        "http://localhost:8090/api/products/insert",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(product),
        }
      );

      //here this is not proper error handling

      // if (response.ok) {
      //   setMessage("Product added successfully!");
      //   setIsError(false);
      //   setName("");
      //   setPrice("");
      //   setDescription("");
      // } else {
      //   const errorText = await response.text();
      //   setMessage(`Error: ${errorText}`);
      //   setIsError(true);
      // }


      //first of all we need to consume that respose in form of json object so we can easily check success or not becouse  in service layer in spring boot 
      //return new ApiResponse(true, "Product Added Successfully.", HttpStatus.OK.value(), savedProduct);

      //here true is actually success field in Entity class


      const result = await response.json();
      console.log(result);

      if (result.success) {
        setMessage(result.message);
        setIsError(false);
        setName("");
        setPrice("");
        setDescription("");
      } else {
        setMessage(result.message);
        setIsError(true);
      }
    } catch (error) {
      setMessage(`Exception: ${error.message}`);
      setIsError(true);
    }
  };
  

  return (
    <div className="container mt-5">
      <div className="row justify-content-center bg-dark text-white border border-primary">
        <div className="col-md-6">
          <div className="card shadow-lg p-4 rounded-4 bg-dark text-white border border-primary">
            <h3 className="text-center mb-4">Add New Product</h3>

            {
              //here we are using state to store data and then we are passing that data to form component


            message && (
              <div
                className={`alert ${
                  isError ? "alert-danger" : "alert-success"
                }`}
                role="alert"
              >
                {message}
              </div>
            )}




            <form onSubmit={handleSubmit}>
              <div className="mb-3   ">
                <label className="form-label">Product Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter product name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Price (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  placeholder="Enter description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary btn-lg">
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;
