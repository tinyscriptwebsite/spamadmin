import { defineStore } from "pinia";

export const useChatStore = defineStore("chat", {
  state: () => ({
    totalUnreadCount: 0,
    chatUnreadCounts: {}, // Object to store unread counts for each chat
    activeChatId: null, // Currently active chat ID
    isLoading: false,
    error: null,
  }),

  getters: {
    getTotalUnreadCount: (state) => state.totalUnreadCount,
    getChatUnreadCount: (state) => (chatId) => state.chatUnreadCounts[chatId] || 0,
    getChatUnreadCounts: (state) => state.chatUnreadCounts,
    getActiveChatId: (state) => state.activeChatId,
    getIsLoading: (state) => state.isLoading,
    getError: (state) => state.error,
  },

  actions: {
    setUnreadCount(count) {
      this.totalUnreadCount = count;
    },

    setChatUnreadCount({ chatId, unreadCount }) {
      this.chatUnreadCounts = {
        ...this.chatUnreadCounts,
        [chatId]: unreadCount,
      };
    },

    incrementChatUnreadCount(chatId) {
      const currentCount = this.chatUnreadCounts[chatId] || 0;
      this.chatUnreadCounts = {
        ...this.chatUnreadCounts,
        [chatId]: currentCount + 1,
      };
      this.totalUnreadCount += 1;
    },

    decrementChatUnreadCount(chatId) {
      const currentCount = this.chatUnreadCounts[chatId] || 0;
      if (currentCount > 0) {
        this.chatUnreadCounts = {
          ...this.chatUnreadCounts,
          [chatId]: currentCount - 1,
        };
        this.totalUnreadCount = Math.max(0, this.totalUnreadCount - 1);
      }
    },

    resetChatUnreadCount(chatId) {
      const currentCount = this.chatUnreadCounts[chatId] || 0;
      this.chatUnreadCounts = {
        ...this.chatUnreadCounts,
        [chatId]: 0,
      };
      this.totalUnreadCount = Math.max(0, this.totalUnreadCount - currentCount);
    },

    resetAllUnreadCounts() {
      this.totalUnreadCount = 0;
      this.chatUnreadCounts = {};
    },

    setLoading(isLoading) {
      this.isLoading = isLoading;
    },

    setError(error) {
      this.error = error;
    },

    clearError() {
      this.error = null;
    },

    setActiveChatId(chatId) {
      this.activeChatId = chatId;
    },

    // Request total unread count from server
    async fetchUnreadCount() {
      try {
        this.setLoading(true);
        this.clearError();

        const { $socket } = useNuxtApp();
        const authStore = useAuthStore();
        if (authStore.loggedIn && $socket) {
          $socket.emit("unread_count");
        }
      } catch (error) {
        this.setError(error.message);
        console.error("Error fetching unread count:", error);
      } finally {
        this.setLoading(false);
      }
    },

    // Request unread count for specific chat
    async fetchChatUnreadCount(chatId) {
      try {
        this.setLoading(true);
        this.clearError();

        const { $socket } = useNuxtApp();
        const authStore = useAuthStore();
        if (authStore.loggedIn && $socket) {
          $socket.emit("chat_unread_count", JSON.stringify({ chatId }));
        }
      } catch (error) {
        this.setError(error.message);
        console.error("Error fetching chat unread count:", error);
      } finally {
        this.setLoading(false);
      }
    },

    // Mark chat as read (reset unread count for specific chat)
    async markChatAsRead({ chatId, participantId }) {
      try {
        this.setLoading(true);
        this.clearError();

        const { $axios } = useNuxtApp();
        const authStore = useAuthStore();

        const response = await $axios({
          url: `/api/v1/chat/messages/read/${participantId}`,
          method: "GET",
          headers: {
            Authorization: `Bearer ${authStore.token}`,
            "Content-Type": "application/json",
          },
        });

        if (response.data.status) {
          this.resetChatUnreadCount(chatId);
        } else {
          throw new Error(response.data.message || "Failed to mark messages as read");
        }
      } catch (error) {
        this.setError(error.message);
        console.error("Error marking chat as read:", error);
        // Still reset locally even if API fails
        this.resetChatUnreadCount(chatId);
      } finally {
        this.setLoading(false);
      }
    },

    // Mark all chats as read
    markAllAsRead() {
      this.resetAllUnreadCounts();
    },

    // Increment unread count (when new message arrives)
    incrementUnreadCount(chatId) {
      this.incrementChatUnreadCount(chatId);
    },

    // Decrement unread count (when message is read)
    decrementUnreadCount(chatId) {
      this.decrementChatUnreadCount(chatId);
    },

    // Set active chat ID
    setActiveChat(chatId) {
      this.setActiveChatId(chatId);
    },
  },
});

