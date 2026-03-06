import axios from "axios";

// Base URL of your backend
const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const getProducts = () => API.get("/api/products");