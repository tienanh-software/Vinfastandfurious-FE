import axios, { type AxiosInstance } from "axios";

const baseURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9999";

export const apiClient: AxiosInstance = axios.create({
  baseURL, // Đã sửa lỗi cú pháp "baseURL" của Châu
  timeout: 300000,
  headers: {
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ✅ Interceptor xử lý Response: Xử lý 302 và 401 Unauthorized toàn cục
apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    // Xử lý lỗi 302 Redirect
    if (error.response?.status === 302) {
      const redirectUrl = error.response?.headers?.location;
      if (redirectUrl) {
        window.location.href = redirectUrl;
      }
    }

    // Xử lý lỗi 401 Unauthorized
    if (error.response?.status === 401) {
      console.log("401 Unauthorized");
      localStorage.removeItem("token");
      const currentPath = window.location.pathname;
      if (!currentPath.startsWith("/login")) {
        window.location.href =
          import.meta.env.VITE_LOGIN_URL || "http://localhost:3000/login";
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;