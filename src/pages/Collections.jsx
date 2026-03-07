import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Collections.css";

export default function Collections() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://skincare-website-backend-production.up.railway.app/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Correct category keys to match your product data
  const categories = [
    { key: "skincare", label: "Skincare Products" },
    { key: "makeup", label: "Makeup Products" },
    { key: "men", label: "Men’s Skincare" } // <- fixed
  ];

  return (
    <div className="collections">
      {categories.map((cat) => (
        <section key={cat.key} id={cat.key}>
          <h2>{cat.label}</h2>
          <div className="product-grid">
            {products
              .filter((p) => p.category === cat.key)
              .map((product) => (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                  className="product-card"
                >
                  <img
                    src={`https://skincare-website-backend-production.up.railway.app/uploads/${product.image}`}
                    alt={product.name}
                  />
                  <h3>{product.name}</h3>
                  <p>Rs. {product.price}</p>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
