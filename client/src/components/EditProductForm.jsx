import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditProductForm() {
  const param = useParams();
  const navigate = useNavigate()
  const [product, setProduct] = useState([]);
  const [isError, setIsError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");

  console.log(product);
  console.log(newName);

  const getProduct = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios.get(
        `http://localhost:4001/products/${param.id}`
      );
      setProduct(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
    }
  };

  const updateProduct = async () => {

    try {
      axios.put(
        `http://localhost:4001/products/${param.id}`,
        {
          name: newName,
          price: newPrice,
          image: newImage,
          description: newDescription
        }
      );
    } catch (error) {
      console.error(error);
      setIsError(true);
    }
    navigate('/')
};

  useEffect(() => {
    getProduct();
  }, [param]);

  useEffect(() => {
    product && setNewName(product.name || '');
    product && setNewImage(product.image || '');
    product && setNewDescription(product.description || '');
    product && setNewPrice(product.price || '');
  }, [product]);

  return (
    <form className="product-form">
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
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
            value={newImage}
            placeholder="Enter image url here"
            onChange={(e) => setNewImage(e.target.value)}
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
            value={newPrice}
            placeholder="Enter price here"
            onChange={(e) => setNewPrice(e.target.value)}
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
        <button type="submit" onClick={() => updateProduct() }>Update</button>
      </div>
      {isError ? <h1>Request failed</h1> : null}
      {isLoading ? <h1>Loading ....</h1> : null}
    </form>
  );
}

export default EditProductForm;
