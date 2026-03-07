import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // <-- added Link back
import axios from "axios";
import "./Home.css";


export default function Home() {
  const [bestSellers, setBestSellers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://skincare-website-backend-production.up.railway.app/api/products")
      .then((res) => setBestSellers(res.data.slice(0, 4))) // first 4 as best sellers
      .catch((err) => console.log(err));
  }, []);

  const categories = [
    { name: "Skincare", id: "skincare" },
    { name: "Makeup", id: "makeup" },
    { name: "Men’s Care", id: "men" },
  ];

  const handleCategoryClick = (id) => {
    navigate("/collections");
    setTimeout(() => {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="home">
      <div className="announcement">Free Delivery on Orders Above Rs. 3,000</div>
      <section className="hero-image"></section>

      <section className="categories">
        <h2>Shop By Category</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => handleCategoryClick(cat.id)}
              style={{ cursor: "pointer" }}
            >
              {cat.name}
            </div>
          ))}
        </div>
      </section>

      <section className="bestsellers">
        <h2>Best Sellers</h2>
        <div className="product-grid">
          {bestSellers.map((product) => (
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
    </div>
  );
}
