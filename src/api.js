import axios from "axios";

// Base URL of your backend
const API = axios.create({
  baseURL: "https://skincare-website-backend-production.up.railway.app",
});

export const getProducts = () => API.get("/api/products");