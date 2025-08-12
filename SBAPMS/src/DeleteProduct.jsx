import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function DeleteProduct() 
{
  const { id } = useParams();//use to store the id of the product to be deleted which is comming from url

  const navigate = useNavigate();//use to navigate one page to another page after deleted i want to naviage again viewproductpage thats why i am usimg this. this is optional

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);


  //this is used to whenevr our delete page load then based on the url  product id that product is deleted becouse inside this effect state we are calling handleDelete() method 
//   without useEffect we can not do this task if we are manually calling this handleDelete() method then call only once time when we are clicking on delete button.


  useEffect(() => {
    handleDelete();
  },);


  //here this function must be async becouse await use only inside the async function
  async function handleDelete() {
    try {
      const response = await fetch(
        `http://localhost:8090/api/products/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      //here response.ok check after  comming response what type of code is comming if code is 200 then it is ok otherwise it is not ok
      if (response.ok) {
        console.log(response.ok);//this is used for debugging purpose either response is ok or not
        console.log(response.status);//this is used for debugging purpose either response is ok or not
        const result = await response.json();//here we are getting the data in json format
        console.log(result);//this is used for debugging purpose  for viewing json data in  console and we can easily identity tha data what we are getting from server

        if (result.success) {//here success is property of ApiResponse class property which is return response true if data deleted successfully in service layer
          setMessage(result.message || "Product deleted successfully.");//here   confirmation purpose we are using one state and setmessege  which is useful for  displaying in frontend becouse without seeing this message we can not know that product is deleted or not

          setIsError(false);//once product deleted succesfully then  we   should be setError is false becouse if we are not setting this false then it will be always true and it will be always

          setTimeout(() => navigate("/view-Product", { replace: true }), 1000);



          // setTimeout(() => navigate("/view-Product"), 1000);//this is function used genrally whenever we wan to execute some portion of code after some  time then we use this function. here we are using this function to navigate to view product page after
        } 
        
        
        
        else {
          setMessage(result.message || "Product not found.");//if respose comming with product not found then this message set is into setMessage state so we can easily display in  frontend 
          setIsError(true);//becouse error is comming so we will make true , its help to genrate render html text based on condition if error is true then it will be red color otherwise it will be green color
        }


      } 
      else 
      {
        // Handle non-200 status explicitly 
        const errorData = await response.json();

        setMessage(errorData.message || "Something went wrong.");
        setIsError(true);
      }


    } catch (error) {
      setMessage("Error occurred while communicating with server."+error.message);
      setIsError(true);
    }
  }

  //here this part only displayon web page 
  //here i am using isError varibale for set the messegeerrro color based on the isError
  //if true then red becouse error is comming otherwise green becouse no error is comming


  return (
    <div className="container mt-5">
      <h2>Delete Product</h2>
      <div

        className={`alert ${isError ? "alert-danger" : "alert-success"}`}
        role="alert"
      >
        {message}
      </div>
    </div>




///////////////////



  );
}

export default DeleteProduct;
