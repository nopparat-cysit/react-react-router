import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function CreateProductForm() {
  const navigate = useNavigate()
  const param = useParams();
  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");
  console.log(newName);
  console.log(newDescription);
  console.log(newPrice);
  console.log(newImage);
  
  const createProduct = async () => {

    try {
      await axios.post(
        `http://localhost:4001/products/`,
        {
          name: newName,
          price: newPrice,
          image: newImage,
          description: newDescription
        }
      );
      
    } catch (error) {
      console.error(error);
    }
    navigate('/')
};
  return (
    <form className="product-form">
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={(e) => setNewName(e.target.value)}
            value={newName}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={(e) => setNewImage(e.target.value)}
            value={newImage}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={(e) => setNewPrice(e.target.value)}
            value={newPrice}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={(e) => setNewDescription(e.target.value)}
            rows={4}
            cols={30}
            value={newDescription}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" onClick={()=>createProduct()}>Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;
