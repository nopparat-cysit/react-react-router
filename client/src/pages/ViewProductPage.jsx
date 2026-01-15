import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function ViewProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProducts] = useState({
    name: "",
    image: "",
    price: 0,
    description: "",
  });

  useEffect(() => {
    async function getData() {
      let res = await axios.get(`http://localhost:4001/products/${id}`);
      setProducts(res.data.data);
    }
    getData();
  }, [id]);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>{product.name}</h2>
        <p>Content</p>
        <img src={product.image} alt={product.name} width="250" height="250" />
        <p>Price: {product.price}</p>
        <p>Description: {product.description}</p>
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
