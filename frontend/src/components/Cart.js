// src/components/Cart.js
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice
  } = useContext(CartContext);

  const row = {
    display: "grid",
    gridTemplateColumns: "80px 1fr 120px 160px 120px",
    alignItems: "center",
    gap: 12,
    padding: "12px 0",
    borderBottom: "1px solid #eee"
  };

  const btn = {
    padding: "6px 10px",
    borderRadius: 8,
    border: "1px solid #ddd",
    background: "#fafafa",
    cursor: "pointer",
    marginRight: 6
  };

  const qtyBtn = { ...btn, width: 32, textAlign: "center", padding: "6px 0" };

  if (cart.length === 0) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Your Cart</h2>
        <p>Cart is empty.</p>
        <Link to="/">Go shopping →</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <div key={item._id} style={row}>
          <img
            src={item.image}
            alt={item.name}
            style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 10, background: "#f5f5f5" }}
          />
          <div>
            <div style={{ fontWeight: 600 }}>{item.name}</div>
            <button style={btn} onClick={() => removeFromCart(item._id)}>Remove</button>
          </div>

          <div>₹{item.price}</div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button style={qtyBtn} onClick={() => decreaseQty(item._id)}>-</button>
            <div style={{ minWidth: 24, textAlign: "center" }}>{item.qty}</div>
            <button style={qtyBtn} onClick={() => increaseQty(item._id)}>+</button>
          </div>

          <div style={{ fontWeight: 700 }}>₹{item.price * item.qty}</div>
        </div>
      ))}

      <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 16 }}>
        <div>
          <button style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #ddd" }} onClick={clearCart}>
            Clear Cart
          </button>
        </div>
        <div style={{ textAlign: "right" }}>
          <div><strong>Items:</strong> {totalItems}</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>Total: ₹{totalPrice}</div>
        </div>
      </div>
    </div>
  );
}
