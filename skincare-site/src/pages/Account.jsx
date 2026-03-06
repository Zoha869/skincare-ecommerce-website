import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // Redirect to home if not logged in
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  if (!user) return null; // render nothing while loading

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>My Account</h1>

      <div style={{ marginTop: "20px", background: "#f9f9f9", padding: "20px", borderRadius: "10px" }}>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <p>{user.address || "Address not set"}, {user.country || "Country not set"}</p>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Orders</h2>
        <p>You haven't placed any orders yet.</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={handleLogout}
          style={{
            padding: "10px 20px",
            backgroundColor: "#2d7a2d",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
