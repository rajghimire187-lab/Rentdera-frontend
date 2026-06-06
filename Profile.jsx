import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "/api";

const client = axios.create({
  baseURL: BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// ── Request: attach access token ─────────────────────────────────────────────
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Response: auto-refresh on 401 ────────────────────────────────────────────
let isRefreshing = false;
let queue = [];

const flush = (token) => queue.forEach((cb) => cb(token));
const drain = (err)   => queue.forEach((cb) => cb(null, err));

client.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          queue.push((token, err) => {
            if (err) return reject(err);
            original.headers.Authorization = `Bearer ${token}`;
            resolve(client(original));
          });
        });
      }

      isRefreshing = true;
      const rt = localStorage.getItem("refreshToken");

      try {
        const { data } = await axios.post(`${BASE}/auth/refresh`, { refreshToken: rt });
        const newToken = data.data.accessToken;
        localStorage.setItem("accessToken", newToken);
        flush(newToken);
        original.headers.Authorization = `Bearer ${newToken}`;
        return client(original);
      } catch (refreshErr) {
        drain(refreshErr);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/login";
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
        queue = [];
      }
    }

    return Promise.reject(error);
  }
);

export default client;
