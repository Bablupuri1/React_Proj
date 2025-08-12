// React aur useState hook import kiya — isse component ke andar data change handle kar sakte hain
import React, { useState } from "react";

// useParams se URL ka id milta hai, aur useNavigate se dusre page pe le ja sakte hain
import { useParams, useNavigate } from "react-router-dom";

//this is used  fro edit functionality component
function EditProduct() 
{

  // URL se product ka id nikaala
  const { id } = useParams();
  const { p }= useParams();

  //use for when ProductEdit then we can   easily jump to another page(productviewpage)
  const navigate = useNavigate();

  // Sabhi product fields ke liye state banayi — naam, price, category aur description ke liye
  //this is used seprately for each field becouse this is easy to store the data temporary 
  //after that using all field create one obejct in form of json and that  varibale we can pass in api body so controller class can easily get the data


  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  // Message dikhane ke liye state banayi — success ya error ke liye
  const [message, setMessage] = useState("");

  // Ye check karega ki message error ka hai ya success ka
  const [isError, setIsError] = useState(false);

  // Jab user update button dabaye to yeh function chalega
  async function handleUpdate(e) {
    e.preventDefault(); // Form ka default refresh behavior rok diya

    // Sab updated data ko ek object me store kiya
    //but yha updateProduct variable and controller me bhi Product ka refrence vala varibale same hona chahiye

    const updatedProduct = {
      name,
      price,
      category,
      description,
    };

    try {
      // Backend ko PUT request bheji update ke liye
      //by default spring boot  does not allow this api for security purpose
      //so, in spring boot application we need to mension on controller class 
      // @CrossOrigin(origins = "http://localhost:3001") // React frontend allowed

      const res = await fetch(`http://localhost:8090/api/products/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json", // this line  telling to controller class that this is json data
        },

        body: JSON.stringify(updatedProduct), // convertig object to json then we will pass becouse in controller class we are using @RequestBody expect  json data 
      });

      //convert response to json
      const result = await res.json();
      console.log(result); // Debugging ke liye console me result print kiya

      // Agar update successful hai to success message dikhaya
      if (result.success) {
        setMessage("Product updated successfully.");
        setIsError(false); // error false kiya kyunki sab thik hua

        // 1 second baad view page pe redirect kar diya
        setTimeout(() => {
          navigate("/view-Product");
        }, 1000);
      } else {
        // Agar success false aaya to error message set kiya
        setMessage(result.message || "Update failed.");
        setIsError(true);
      }
    } catch (error) {
      // Agar server down ya koi aur error aayi to yeh block chalega
      setMessage("Server error during update."+error.message);
      setIsError(true);
    }
  }

  // Ab page ka UI start ho raha hai
  return (
    <div className="container mt-5"> {/* Bootstrap se margin top diya */}
      <h2>Edit Product</h2>
      <h3>{p/name}</h3>

      {/* Agar message hai to yeh alert dikhayega, error ya success ke hisaab se color badlega */}
      {message && (
        <div className={`alert ${isError ? "alert-danger" : "alert-success"}`} role="alert">
          {message}
        </div>
      )}

      {/* Form start ho raha hai, jisme sab fields fill karne ke liye diye gaye hain */}
      <form onSubmit={handleUpdate}>
        
        {/* Product ID ka field sirf dikhane ke liye hai, change nahi ho sakta */}
        <div className="mb-3">
          <label className="form-label">Product ID</label>
          <input type="text" className="form-control" value={id} disabled />
        </div>

        {/* Name input field, jahan user naam badal sakta hai */}
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)} // user jab type kare to state update ho
            required
          />
        </div>

        {/* Price input field */}
        <div className="mb-3">
          <label className="form-label">Product Price (₹)</label>
          <input
            type="number"
            className="form-control"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        {/* Category input field */}
        <div className="mb-3">
          <label className="form-label">Product Category</label>
          <input
            type="text"
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
        </div>

        {/* Description textarea field */}
        <div className="mb-3">
          <label className="form-label">Product Description</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            required
          ></textarea>
        </div>

        {/* Final button — dabane pe update function chalega */}
        <button type="submit" className="btn btn-success">
          Update Product
        </button>
      </form>
    </div>
  );
}

// Component ko export kiya taki dusre files me use kar sakein
export default EditProduct;
