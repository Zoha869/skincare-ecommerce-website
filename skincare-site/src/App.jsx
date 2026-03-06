import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from 'react';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
// import Products from "./data/Products"; // No longer needed
import Collections from "./pages/Collections";
import ProductDetails from "./pages/ProductDetails";
import CartDrawer from "./pages/CartDrawer";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import About from "./pages/About";
import Account from "./pages/Account"
import Contact from "./pages/Contact";
import OrderSuccess from "./pages/OrderSuccess";
import ProductsPage from "./components/ProductsPage"; // Dynamic products

function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <Navbar setCartOpen={setCartOpen} />
      <CartDrawer cartOpen={cartOpen} setCartOpen={setCartOpen} />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Use ProductsPage to fetch from backend */}
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/CartDrawer" element={<CartDrawer />} />
        <Route path="/Collections" element={<Collections />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success/:orderId" element={<OrderSuccess />} />

        <Route path="/account" element={<Account />} />

        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
