import axios from "axios";
import { store } from "../redux-state/store";
import { setAccessToken } from "../redux-state/slice/accessTokenSlice";
import { setAuthError } from "../redux-state/slice/authErrorPopUpSlice";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL,
  withCredentials: true,
});

const refreshApi = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL,
  withCredentials: true,
});

let refreshPromise = null;

const forceLogout = () => {
  store.dispatch(setAccessToken(null));
  store.dispatch(setAuthError(true));
};

const refreshAccessToken = () => {
  if (!refreshPromise) {
    refreshPromise = refreshApi
      .post("/auth/refresh")
      .then((res) => {
        const token = res.data?.accessToken;
        if (!token) {
          throw new Error("No access token returned from refresh endpoint");
        }
        store.dispatch(setAccessToken(token));
        return token;
      })
      .catch((err) => {
        const errorMessage =
          err.response?.data?.message || "Failed to refresh access token";
        console.error("Error refreshing access token:", errorMessage, err);
        throw err;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

api.interceptors.request.use(
  (config) => {
    const accessToken = store.getState().authorisation.accessToken;

    if (accessToken) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (!originalRequest || !error.response) {
      return Promise.reject(error);
    }

    const url = originalRequest.url || "";
    const isAuthEndpoint =
      url.includes("/auth/refresh") || url.includes("/auth/login");

    // Do not treat failed login/refresh endpoints as an expired existing session
    if (isAuthEndpoint) {
      if (url.includes("/auth/refresh") && status === 401) {
        forceLogout();
      }
      return Promise.reject(error);
    }

    // If a request already retried once and still gets 401, force logout
    if (status === 401 && originalRequest._retry) {
      forceLogout();
      return Promise.reject(error);
    }

    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newAccessToken = await refreshAccessToken();
        originalRequest.headers = originalRequest.headers ?? {};
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        forceLogout();
        return Promise.reject(refreshError);
      }
    }

    if (status === 403) {
      console.warn("Access forbidden");
    }

    return Promise.reject(error);
  }
);

export default api;