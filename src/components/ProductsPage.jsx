import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Products.css";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://skincare-website-backend-production.up.railway.app/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="products-page">
      <h2>All Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <Link key={product._id} to={`/product/${product._id}`} className="product-card">
            <img src={`https://skincare-website-backend-production.up.railway.app/uploads/${product.image}`} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Rs. {product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
