import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";//import use navigate purpose we can use useNavigate hook and jump one page to another page
import Home from "./Home";
import AddUser from "./AddUser";
import ViewProduct from "./ViewProduct";//must be import without import this component how to know where this component is available
import EditProduct from "./EditProduct";
import DeleteProduct from "./DeleteProduct";

 // here need to import otherwise how react understand where is you  component

import "bootstrap/dist/css/bootstrap.min.css";//import for bootstrap which is apply some css explicitly
import "bootstrap-icons/font/bootstrap-icons.css";//import for bootstrap icon


function App() {
  return (
    <div className="bg-dark text-light min-vh-100">
      <Router>
        <Routes>
          
          <Route path="/" element={<Home />} />    
          <Route path="/add-product" element={<AddUser />} />
          <Route path="/view-product" element={<ViewProduct />} />
          <Route path="/edit-product/:id" element={<EditProduct />} /> 
          <Route path="/delete-product/:id" element={<DeleteProduct />} /> 


        </Routes>
      </Router>
    </div>
  );
}

export default App;
