import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

export default function OrderSuccess() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      setError("No order ID provided.");
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const res = await fetch(`https://skincare-website-backend-production.up.railway.app/api/orders/${orderId}`);
        if (!res.ok) throw new Error(`Order not found (ID: ${orderId})`);
        const data = await res.json();
        setOrder(data.order || data);
      } catch (err) {
        console.error("Failed to fetch order:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading order...</p>;
  if (error)
    return (
      <div style={{ textAlign: "center", color: "red" }}>
        <p>{error}</p>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );

  // ✅ FIXED total calculation (price × quantity)
  const total = order.items?.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="order-success">
      <h1>🎉 Order Confirmed</h1>
      <p className="order-id">Order ID: {order._id}</p>

      <div className="receipt">
        <h2>Billing Details</h2>
        <div className="billing-details">
          <p><strong>Name:</strong> {order.customer?.name}</p>
          <p><strong>Email:</strong> {order.customer?.email}</p>
          <p><strong>Phone:</strong> {order.customer?.phone}</p>
          <p><strong>Address:</strong> {order.customer?.address}</p>
        </div>

        <h2>Order Summary</h2>
        <div className="order-items">
          {order.items?.map((item, index) => (
            <div key={index} className="order-item-card">
              <h3>{item.name}</h3>
              {item.description && <p>{item.description}</p>}
              <p>
                Price: Rs. {item.price} × {item.quantity} ={" "}
                <strong>Rs. {item.price * item.quantity}</strong>
              </p>
            </div>
          ))}
        </div>

        <div className="receipt-total">
          <strong>Total Amount: Rs. {total}</strong>
        </div>

        <p className="status">Status: {order.status || "Pending"}</p>

        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
      </div>
    </div>
  );
}
