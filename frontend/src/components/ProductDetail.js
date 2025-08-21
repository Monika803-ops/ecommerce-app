// src/components/ProductDetail.js
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../api";
import Loading from "./Loading";
import Error from "./Error";
import { CartContext } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [state, setState] = useState({
    loading: true,
    error: "",
    product: null
  });

  useEffect(() => {
    let isMounted = true;
    fetchProductById(id)
      .then((res) => {
        if (!isMounted) return;
        setState({ loading: false, error: "", product: res.data });
      })
      .catch((e) => {
        if (!isMounted) return;
        setState({ loading: false, error: e.message || "Failed to load", product: null });
      });
    return () => (isMounted = false);
  }, [id]);

  if (state.loading) return <Loading />;
  if (state.error) return <Error message={state.error} />;
  if (!state.product) return <Error message="Product not found." />;

  const p = state.product;

  const wrap = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 24,
    padding: 16
  };

  const img = {
    width: "100%",
    maxHeight: 400,
    objectFit: "cover",
    borderRadius: 12,
    background: "#f8f8f8"
  };

  const btn = {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "#111",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600
  };

  return (
    <div style={wrap}>
      <img src={p.image} alt={p.name} style={img} />
      <div>
        <h2 style={{ marginTop: 0 }}>{p.name}</h2>
        <p>{p.description}</p>
        <p><strong>Brand:</strong> {p.brand}</p>
        <p><strong>Category:</strong> {p.category}</p>
        <h3>Price: ₹{p.price}</h3>
        <p>In stock: {p.countInStock}</p>
        <button onClick={() => addToCart(p)} style={btn}>Add to Cart</button>
      </div>
    </div>
  );
}
