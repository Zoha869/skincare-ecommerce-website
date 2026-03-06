import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { CartProvider } from "./context/CartContext";
import { UserProvider } from "./context/UserContext"; // <-- import UserProvider

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UserProvider>          {/* <-- Wrap with UserProvider */}
      <CartProvider>        {/* <-- Keep CartProvider inside */}
        <App />
      </CartProvider>
    </UserProvider>
  </React.StrictMode>
);
