import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

export default function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const orderData = {
      customer: { name, email, phone, address },
      items: cartItems.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.qty,
        // Add full URL for image
        image: item.image.startsWith("http")
          ? item.image
          : `https://skincare-website-backend-production.up.railway.app/uploads/${item.image}`
      })),
      totalAmount: totalPrice
    };

    try {
      const res = await fetch("https://skincare-website-backend-production.up.railway.app/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });

      const data = await res.json();

      clearCart();

      const orderId = data.orderId || data._id;
      if (!orderId) throw new Error("Order ID not returned from server");

      navigate(`/order-success/${orderId}`);
    } catch (err) {
      console.error("Order failed", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-container">

        {/* Billing Form */}
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <h2>Billing Details</h2>
          {error && <p className="error-message">{error}</p>}

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Shipping Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        {/* Order Summary */}
        <div className="order-summary">
          <h2>Your Order</h2>
          {cartItems.map(item => (
            <div key={item.id} className="summary-item" style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
              <img
                src={item.image.startsWith("http")
                  ? item.image
                  : `https://skincare-website-backend-production.up.railway.app/uploads/${item.image}`}
                alt={item.name}
                style={{ width: "50px", height: "50px", objectFit: "cover", marginRight: "10px" }}
              />
              <span style={{ flex: 1 }}>{item.name} × {item.qty}</span>
              <span>Rs. {item.price * item.qty}</span>
            </div>
          ))}

          <div className="summary-total">
            <strong>Total</strong>
            <strong>Rs. {totalPrice}</strong>
          </div>
        </div>

      </div>
    </div>
  );
}
