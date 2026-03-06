import "./CartDrawer.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartDrawer({ cartOpen, setCartOpen }) {
  const { cartItems, totalPrice, removeFromCart } = useCart();
  const navigate = useNavigate(); // for navigation

  if (!cartOpen) return null;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setCartOpen(false); // close cart drawer
    navigate("/checkout"); // go to checkout page
  };

  return (
    <div className="cart-overlay" onClick={() => setCartOpen(false)}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>

        <div className="cart-header">
          <h2>Your Cart</h2>
          <span className="close-btn" onClick={() => setCartOpen(false)}>✕</span>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is currently empty</p>
            <button onClick={() => setCartOpen(false)}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p>Qty: {item.qty}</p>
                  </div>
                  <div className="item-price">
                    Rs. {item.price * item.qty}
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <strong>Rs. {totalPrice}</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={handleCheckout} // updated function
              >
                Checkout
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
