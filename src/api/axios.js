import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://192.168.39.203:5000/api",

  timeout: 10000,

  headers: {
    "Content-Type": "application/json",
  },
});

// --------------------------------------------------
// Attach the correct JWT automatically
// --------------------------------------------------

api.interceptors.request.use(
  (config) => {
    const isAdminRequest =
      window.location.pathname.startsWith("/admin");

    const token = isAdminRequest
      ? localStorage.getItem("admin-token")
      : localStorage.getItem("token");

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) =>
    Promise.reject(error)
);

// --------------------------------------------------
// Global response handler
// --------------------------------------------------

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      console.warn(
        "🔐 Unauthorized request"
      );

      const isAdminRequest =
        window.location.pathname.startsWith(
          "/admin"
        );

      if (isAdminRequest) {
        localStorage.removeItem(
          "admin-token"
        );

        localStorage.removeItem(
          "admin-user"
        );

        // Don't redirect the login page itself.
        if (
          window.location.pathname !==
          "/admin/login"
        ) {
          window.location.href =
            "/admin/login";
        }
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem(
          "campus-radio-user"
        );
      }
    }

    return Promise.reject(error);
  }
);

export default api;