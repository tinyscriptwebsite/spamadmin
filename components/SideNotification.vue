<template>
  <div></div>
</template>

<script>
export default {
  name: "SideNotification",
  data() {
    return {
      socket: null,
      notificationTimeout: 5000, // Default timeout for notifications
      isConnected: false,
      reconnectAttempts: 0,
      maxReconnectAttempts: 5,
      reconnectDelay: 1000,
      eventHandlers: new Map(), // Store event handlers for cleanup
      retryCount: 0,
      maxRetryAttempts: 10, // Limit retry attempts
    };
  },
  mounted() {
    this.initializeSocketListeners();
  },

  watch: {
    "socket.connected"(newVal) {
      if (newVal) {
        this.requestInitialUnreadCount();
      }
    },
  },
  beforeDestroy() {
    this.cleanupSocketListeners();
  },
  methods: {
    initializeSocketListeners() {
      // Wait for socket to be available
      this.$nextTick(() => {
        if (this.$root.socket) {
          this.socket = this.$root.socket;
          this.setupSocketListeners();
        } else {
          // If socket is not immediately available, wait for it
          this.waitForSocket();
        }
      });
    },

    waitForSocket() {
      let attempts = 0;
      const maxAttempts = 30; // Wait up to 30 seconds

      const checkSocket = () => {
        attempts++;
        if (this.$root.socket) {
          this.socket = this.$root.socket;
          this.setupSocketListeners();
        } else if (attempts < maxAttempts) {
          setTimeout(checkSocket, 1000);
        } else {
          console.warn(
            "[SideNotification] Socket not available after 30 seconds"
          );
        }
      };
      checkSocket();
    },

    setupSocketListeners() {
      if (!this.socket) return;

      // Store handlers for cleanup
      const handlers = {
        side_notification: this.handleNotification.bind(this),
        unread_count_response: this.handleUnreadCountResponse.bind(this),
        unread_count_error: this.handleUnreadCountError.bind(this),
        chat_unread_count_response:
          this.handleChatUnreadCountResponse.bind(this),
        chat_unread_count_error: this.handleChatUnreadCountError.bind(this),
        message: this.handleNewMessage.bind(this),
        connect: this.handleSocketConnect.bind(this),
        disconnect: this.handleSocketDisconnect.bind(this),
        reconnect: this.handleSocketReconnect.bind(this),
      };

      // Register all handlers
      Object.entries(handlers).forEach(([event, handler]) => {
        this.socket.on(event, handler);
        this.eventHandlers.set(event, handler);
      });

      // Request initial unread count when socket is ready
      this.requestInitialUnreadCount();
    },

    cleanupSocketListeners() {
      if (!this.socket) return;

      // Remove all registered handlers
      this.eventHandlers.forEach((handler, event) => {
        this.socket.off(event, handler);
      });
      this.eventHandlers.clear();
    },

    handleSocketConnect() {
      this.isConnected = true;
      this.reconnectAttempts = 0;
      this.requestInitialUnreadCount();
    },

    handleSocketDisconnect() {
      this.isConnected = false;
    },

    handleSocketReconnect() {
      this.isConnected = true;
      this.reconnectAttempts = 0;
      this.requestInitialUnreadCount();
    },

    handleNotification(data) {
      // Handle generic notification
      if (data.includes("reach to")) {
        this.showNotification("info", data);
      } else if (data.includes("minutes away for Order")) {
        this.showNotification("info", data);
      }
    },

    // Unread count handlers
    handleUnreadCountResponse(data) {
      try {
        // Parse data if it's a string, otherwise use as is
        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const { userId, unreadCount, timestamp } = parsedData;

        // Validate data
        if (typeof unreadCount !== "number" || unreadCount < 0) {
          console.warn(
            "[SideNotification] Invalid unread count received:",
            parsedData
          );
          return;
        }

        // Store the unread count in Vuex store
        this.$store.commit("chat/setUnreadCount", unreadCount);
        console.log(`[SideNotification] Updated total unread count: ${unreadCount}`);
      } catch (error) {
        console.error(
          "[SideNotification] Error handling unread count response:",
          error
        );
      }
    },

    handleUnreadCountError(data) {
      try {
        // Parse data if it's a string, otherwise use as is
        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const { error, timestamp } = parsedData;
        console.error(`[SideNotification] Unread count error: ${error}`);
        // Retry after a delay
        setTimeout(() => {
          this.requestInitialUnreadCount();
        }, 5000);
      } catch (error) {
        console.error(
          "[SideNotification] Error handling unread count error:",
          error
        );
      }
    },

    handleChatUnreadCountResponse(data) {
      try {
        // Parse data if it's a string, otherwise use as is
        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const { chatId, userId, unreadCount, timestamp } = parsedData;
        // Validate data
        if (!chatId || typeof unreadCount !== "number" || unreadCount < 0) {
          console.warn(
            "[SideNotification] Invalid chat unread count received:",
            parsedData
          );
          return;
        }

        // Store the chat-specific unread count
        this.$store.commit("chat/setChatUnreadCount", { chatId, unreadCount });
        console.log(`[SideNotification] Updated chat ${chatId} unread count: ${unreadCount}`);
      } catch (error) {
        console.error(
          "[SideNotification] Error handling chat unread count response:",
          error
        );
      }
    },

    handleChatUnreadCountError(data) {
      try {
        // Parse data if it's a string, otherwise use as is
        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const { error, timestamp } = parsedData;
        console.error(`[SideNotification] Chat unread count error: ${error}`);
      } catch (error) {
        console.error(
          "[SideNotification] Error handling chat unread count error:",
          error
        );
      }
    },

    handleNewMessage(data) {
      try {
        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const { chat, text, sender } = parsedData;
        // Validate required fields
        if (!chat) {
          console.warn(
            "[SideNotification] New message received without chat ID:",
            data
          );
          return;
        }

        // If we're on the messages page, let the messages page handle updates to avoid double count
        const isOnMessagesPage = this.$nuxt?.$route?.name === "messages";
        if (isOnMessagesPage) {
          // Optionally: if the currently active chat is this chat, ask page to mark as read
          const activeChatId = this.$nuxt?.$store?.state?.chat?.activeChatId;
          if (activeChatId && activeChatId === chat && this.$nuxt && typeof this.$nuxt.$emit === "function") {
            this.$nuxt.$emit("mark-specific-chat-as-read", chat);
          }
          return; // Avoid incrementing unread here to prevent double counting
        }

        // Check if the chat is currently active/open (not on messages page will always be false)
        const isChatActive = this.isChatCurrentlyActive(chat);
        console.log(`[SideNotification] Chat ${chat} active: ${isChatActive}`);
        
        if (!isChatActive) {
          // Chat is not active: increment unread count and show notification
          this.$store.dispatch("chat/incrementUnreadCount", chat);
          
          if (sender && text) {
            this.showNotification(
              "info",
              `New message from ${sender}: ${text}`
            );
          } else {
            this.showNotification("info", "New message received");
          }
        } else {
          // Chat is active: trigger marking this chat as read immediately
          // Messages page listens to this event and will handle API + state updates
          if (this.$nuxt && typeof this.$nuxt.$emit === "function") {
            this.$nuxt.$emit("mark-specific-chat-as-read", chat);
          }
        }
      } catch (error) {
        console.error("[SideNotification] Error parsing message data:", error);
        this.showNotification("info", "New message received");
      }
    },

    requestInitialUnreadCount() {
      // Request total unread count when socket is ready
      if (this.socket && this.socket.connected) {
        this.socket.emit("unread_count");
        this.retryCount = 0; // Reset retry count on success
      } else {
        this.retryCount++;
        if (this.retryCount < this.maxRetryAttempts) {
          console.warn(
            `[SideNotification] Socket not connected, cannot request unread count (attempt ${this.retryCount}/${this.maxRetryAttempts})`
          );
          // Retry after a delay if socket is not ready
          setTimeout(() => {
            this.requestInitialUnreadCount();
          }, 2000);
        } else {
          console.warn(
            "[SideNotification] Max retry attempts reached, stopping retries"
          );
        }
      }
    },

    showNotification(type, message) {
      if (!this.$root.SmallNotification) {
        console.warn("Notification system not available");
        return;
      }

      try {
        // Map notification types to the existing notification methods
        switch (type) {
          case "success":
            this.$root.SmallNotification.success(message);
            break;
          case "error":
            this.$root.SmallNotification.error(message);
            break;
          case "warning":
            this.$root.SmallNotification.info(message); // Using info for warning since there's no warning method
            break;
          case "info":
          default:
            this.$root.SmallNotification.info(message);
            break;
        }

        // Log the notification for debugging
      } catch (error) {
        console.error("[SideNotification] Error showing notification:", error);
      }
    },

    // Public method to manually request unread count
    refreshUnreadCount() {
      this.requestInitialUnreadCount();
    },

    // Public method to request chat-specific unread count
    requestChatUnreadCount(chatId) {
      if (this.socket && this.socket.connected && chatId) {
        this.socket.emit("chat_unread_count", JSON.stringify({ chatId }));
      }
    },

    // Check if a chat is currently active/open
    isChatCurrentlyActive(chatId) {
      try {
        // Check if we're on the messages page
        const isOnMessagesPage = this.$nuxt.$route?.name === "messages";
        console.log(
          `[SideNotification] Checking if chat ${chatId} is active. Current route: ${this.$nuxt.$route?.name}, Full path: ${this.$nuxt.$route?.fullPath}`
        );
        
        if (!isOnMessagesPage) {
          return false; // Not on messages page, so no chat is active
        }

        // Check if there's a global active chat ID stored
        const activeChatId = this.$nuxt.$store.state.chat.activeChatId;
        const isActive = activeChatId === chatId;

        console.log(
          `[SideNotification] Chat ${chatId} active check: ${isActive} (Active chat ID: ${activeChatId})`
        );

        return isActive;
      } catch (error) {
        console.error(
          "[SideNotification] Error checking if chat is active:",
          error
        );
        return false;
      }
    },
  },
};
</script>
