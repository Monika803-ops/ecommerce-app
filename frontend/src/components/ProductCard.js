// src/components/ProductCard.js
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const card = {
    border: "1px solid #eee",
    borderRadius: 12,
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 8
  };

  const imgStyle = {
    width: "100%",
    height: 180,
    objectFit: "cover",
    borderRadius: 10,
    background: "#f8f8f8"
  };

  const btn = {
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "#fafafa",
    cursor: "pointer"
  };

  return (
    <div style={card}>
      <img src={product.image} alt={product.name} style={imgStyle} />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3 style={{ margin: 0, fontSize: 16 }}>{product.name}</h3>
        <span style={{ fontWeight: 700 }}>₹{product.price}</span>
      </div>
      <Link to={`/product/${product._id}`} style={{ textDecoration: "none" }}>
        <button style={btn}>View Details</button>
      </Link>
    </div>
  );
}
