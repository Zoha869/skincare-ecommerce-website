import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Fetch single product by ID from backend
    axios
      .get(`https://skincare-website-backend-production.up.railway.app/api/products`)
      .then((res) => {
        const found = res.data.find((p) => p._id === id);
        setProduct(found);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Loading...
      </p>
    );

  if (!product)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Product not found
      </p>
    );

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    alert(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    addToCart({ ...product, quantity });
    navigate("/checkout");
  };

  return (
    <div className="product-detail">
      <div className="product-detail-container">
        <div className="product-image">
          <img
            src={`https://skincare-website-backend-production.up.railway.app/uploads/${product.image}`}
            alt={product.name}
          />
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <div className="rating">
            ★★★★☆ <span>(4.5)</span>
          </div>
          <p className="price">Rs. {product.price}</p>

          <ul className="benefits">
            <li>✔ Improves skin texture</li>
            <li>✔ Dermatologically tested</li>
            <li>✔ Suitable for all skin types</li>
            <li>✔ Free from parabens & sulfates</li>
          </ul>

          {/* Quantity Selector */}
          <div className="quantity-box">
            <button onClick={decreaseQty}>−</button>
            <span>{quantity}</span>
            <button onClick={increaseQty}>+</button>
          </div>

          <div className="action-buttons">
            <button className="add-cart" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="buy-now" onClick={handleBuyNow}>
              Buy It Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
