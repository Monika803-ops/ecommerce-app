// src/components/ProductList.js
import { useEffect, useState } from "react";
import { fetchProducts } from "../api";
import Loading from "./Loading";
import Error from "./Error";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const [data, setData] = useState({ loading: true, error: "", products: [] });

  useEffect(() => {
    let isMounted = true;
    fetchProducts()
      .then((res) => {
        if (!isMounted) return;
        setData({ loading: false, error: "", products: res.data });
      })
      .catch((e) => {
        if (!isMounted) return;
        setData({ loading: false, error: e.message || "Failed to load", products: [] });
      });
    return () => (isMounted = false);
  }, []);

  if (data.loading) return <Loading />;
  if (data.error) return <Error message={data.error} />;

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 16,
    padding: 16
  };

  return (
    <div>
      <h2 style={{ padding: "16px 16px 0 16px" }}>Products</h2>
      <div style={grid}>
        {data.products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
