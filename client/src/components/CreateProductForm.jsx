import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";


function CreateProductForm() {
  const navigate = useNavigate();
  const [product, setProducts] = useState({
    name:"",
    image:"",
    price:0,
    description:"",
  });
  function handleChange(e) {
  const { name, value } = e.target;

  setProducts((prevProduct) => ({
    ...prevProduct,
    [name]: value,
  }));
}

  async function handleSubmit(e){
    e.preventDefault();
    await axios.post(`http://localhost:4001/products`, product)
    navigate("/")
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={handleChange}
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
            onChange={handleChange}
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
            onChange={handleChange}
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
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;
