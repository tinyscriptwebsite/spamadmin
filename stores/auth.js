import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    loggedIn: false,
    token: null,
    refreshToken: null,
  }),

  getters: {
    isAuthenticated: (state) => state.loggedIn && !!state.token,
    currentUser: (state) => state.user,
  },

  actions: {
    setUser(user) {
      this.user = user;
      this.loggedIn = !!user;
    },
    setToken(token) {
      this.token = token;
      // Store in cookie for persistence
      if (process.client) {
        const cookie = useCookie("spam.token", {
          maxAge: 60 * 60 * 24 * 7, // 7 days
          secure: true,
          sameSite: "strict",
        });
        cookie.value = token;
      }
    },
    setRefreshToken(refreshToken) {
      this.refreshToken = refreshToken;
      // Store in cookie for persistence
      if (process.client) {
        const cookie = useCookie("spam.refresh_token", {
          maxAge: 60 * 60 * 24 * 10, // 10 days
          secure: true,
          sameSite: "strict",
        });
        cookie.value = refreshToken;
      }
    },
    async login(credentials) {
      try {
        const { $axios } = useNuxtApp();
        const response = await $axios.post(
          "/api/v1/authentication/administrator/login",
          credentials
        );

        if (response.data.token) {
          this.setToken(response.data.token);
          if (response.data.refresh_token) {
            this.setRefreshToken(response.data.refresh_token);
          }

          // Fetch user data
          await this.fetchUser();
          return { success: true };
        }
        return { success: false, message: response.data.message };
      } catch (error) {
        return {
          success: false,
          message: error.response?.data?.message || "Login failed",
        };
      }
    },
    async fetchUser() {
      try {
        const { $axios } = useNuxtApp();
        const response = await $axios.get("/api/v1/authentication/administrator/me");
        if (response.data.data) {
          this.setUser(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
        this.logout();
      }
    },
    async logout() {
      try {
        const { $axios } = useNuxtApp();
        await $axios.get("/api/v1/authentication/logout");
      } catch (error) {
        console.error("Logout error:", error);
      } finally {
        this.user = null;
        this.loggedIn = false;
        this.token = null;
        this.refreshToken = null;
        
        // Clear cookies
        if (process.client) {
          const tokenCookie = useCookie("spam.token");
          const refreshCookie = useCookie("spam.refresh_token");
          tokenCookie.value = null;
          refreshCookie.value = null;
        }
        
        await navigateTo("/");
      }
    },
    async initAuth() {
      // Initialize auth from cookies on app start
      if (process.client) {
        const tokenCookie = useCookie("spam.token");
        const refreshCookie = useCookie("spam.refresh_token");
        
        if (tokenCookie.value) {
          this.token = tokenCookie.value;
          this.loggedIn = true;
          await this.fetchUser();
        }
      }
    },
  },
});

