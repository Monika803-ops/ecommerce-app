// src/components/Navbar.js
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
// optional if you later add a separate css

export default function Navbar() {
  const { totalItems } = useContext(CartContext);

  const navStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px",
    borderBottom: "1px solid #eee",
    position: "sticky",
    top: 0,
    background: "#fff",
    zIndex: 10
  };

  const linkStyle = { textDecoration: "none", color: "#333", marginRight: 12 };

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/" style={{ ...linkStyle, fontWeight: 700, fontSize: 18 }}>
          🛍️ Simple Shop
        </Link>
      </div>
      <div>
        <Link to="/" style={linkStyle}>Products</Link>
        <Link to="/cart" style={linkStyle}>Cart ({totalItems})</Link>
      </div>
    </nav>
  );
}
