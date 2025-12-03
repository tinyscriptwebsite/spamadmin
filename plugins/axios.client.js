import axios from "axios";

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  const apiAddress = config.public.apiAddress || "http://localhost:7010";

  // Create axios instance
  const axiosInstance = axios.create({
    baseURL: apiAddress,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor - Add auth token
  axiosInstance.interceptors.request.use(
    (config) => {
      const authStore = useAuthStore();
      if (authStore.token) {
        config.headers.Authorization = `Bearer ${authStore.token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor - Handle errors and token refresh
  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      const originalRequest = error.config;

      // If 401 and not already retrying, try to refresh token
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        const authStore = useAuthStore();
        
        try {
          // Try to refresh token
          const refreshAxios = axios.create({ baseURL: apiAddress });
          const response = await refreshAxios.post(
            `/api/v1/authentication/refresh`,
            {
              refresh_token: authStore.refreshToken,
            }
          );

          if (response.data.token) {
            authStore.setToken(response.data.token);
            if (response.data.refresh_token) {
              authStore.setRefreshToken(response.data.refresh_token);
            }

            // Retry original request with new token
            originalRequest.headers.Authorization = `Bearer ${response.data.token}`;
            return axiosInstance(originalRequest);
          }
        } catch (refreshError) {
          // Refresh failed, logout user
          authStore.logout();
          await navigateTo("/");
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  // Make axios available globally
  nuxtApp.vueApp.config.globalProperties.$axios = axiosInstance;
  nuxtApp.provide("axios", axiosInstance);
});

