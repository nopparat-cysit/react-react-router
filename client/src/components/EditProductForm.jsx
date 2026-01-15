import { useNavigate,useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function EditProductForm() {
const navigate = useNavigate();
const {id} = useParams();
const [editProduct, setEditProduct] = useState(
  {
    name:"",
    image:"",
    price:0,
    description:"",
  }
)

useEffect(() => {
  async function fetchProduct() {
    const res = await axios.get(
      `http://localhost:4001/products/${id}`
    );
    setEditProduct(res.data.data);
  }

  fetchProduct();
}, [id]);



function handleChange(e){
  const {name, value} = e.target;

  setEditProduct((prevProduct)=>
  ({
    ...prevProduct,
    [name]: value,
  }
  ))
}

async function handleSubmit(e) {
  e.preventDefault();
  await axios.put(`http://localhost:4001/products/${id}`,editProduct)
   navigate("/")
}

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={handleChange}
            value={editProduct.name}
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
            value={editProduct.image}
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
            value={editProduct.price}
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
            value={editProduct.description}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
