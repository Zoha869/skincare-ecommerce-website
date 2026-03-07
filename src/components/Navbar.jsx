import { useState } from "react";
import { Link } from "react-router-dom";
import CartDrawer from "../pages/CartDrawer";
import { useCart } from "../context/CartContext";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import "./Navbar.css";

export default function Navbar() {
  const { cartItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [authModal, setAuthModal] = useState(null); // 'login' | 'signup' | null

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const openModal = (type) => {
    setAuthModal(type);
    setUserMenuOpen(false); // close dropdown
  };

  const closeModal = () => setAuthModal(null);

  return (
    <>
      <nav className="navbar">
        <div className="logo">organiclab</div>

        <ul className="nav-center">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/collections">Collections</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>

        <div className="nav-right">
          {/* Cart Icon */}
          <div className="cart-icon" onClick={() => setCartOpen(true)}>
            🛒
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>

          {/* User Icon */}
          <div
            className={`user-icon ${userMenuOpen ? "open" : ""}`}
            onClick={() => setUserMenuOpen(!userMenuOpen)}
          >
            👤
            <div className="user-dropdown">
              <button onClick={() => openModal("login")} className="dropdown-btn">
                Login
              </button>
              <button onClick={() => openModal("signup")} className="dropdown-btn">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer cartOpen={cartOpen} setCartOpen={setCartOpen} />

      {/* Auth Modal */}
      {authModal === "login" && <Login onClose={closeModal} />}
      {authModal === "signup" && <Signup onClose={closeModal} />}
    </>
  );
}
