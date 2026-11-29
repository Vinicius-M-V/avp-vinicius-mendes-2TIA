import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:1938"
});

api.interceptors.request.use((config) => {
  const protectedMethod = ["post", "patch", "delete"].includes(config.method?.toLowerCase());
  if (config.url?.startsWith("/herois") && protectedMethod) {
    const tokenSecret = import.meta.env.VITE_TOKEN_SECRETO;
    if (tokenSecret) config.headers.Authorization = `Bearer ${tokenSecret}`;
  }
  return config;
});

export default api;
