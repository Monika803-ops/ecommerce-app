// src/api.js
import axios from "axios";

// With CRA proxy, you can use relative paths:
const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" }
});

export const fetchProducts = () => api.get("/products");
export const fetchProductById = (id) => api.get(`/products/${id}`);
