
import axios from "axios";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/$/, "");

axios.interceptors.request.use((config) => {

  // Replace localhost URL with deployed backend URL
  if (
    typeof config.url === "string" &&
    config.url.startsWith("http://localhost:8080")
  ) {
    config.url =
      API_URL + config.url.substring("http://localhost:8080".length);
  }

  // Attach JWT token to authenticated requests
  const token = localStorage.getItem("token");

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
