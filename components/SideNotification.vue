<template>
  <div>
    <!-- This component doesn't render anything visible, it just handles socket notifications -->
  </div>
</template>

<script>
export default {
  name: "SideNotification",
  data() {
    return {
      socket: null,
      notificationTimeout: 5000, // Default timeout for notifications
      isConnected: false,
    };
  },
  mounted() {
    this.initializeSocketListeners();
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
      const checkSocket = () => {
        if (this.$root.socket) {
          this.socket = this.$root.socket;
          this.setupSocketListeners();
        } else {
          setTimeout(checkSocket, 1000);
        }
      };
      checkSocket();
    },

    setupSocketListeners() {
      if (!this.socket) return;

      // Listen for general notification events
      this.socket.on("side_notification", (data) => {
        this.handleNotification(data);
      });

      // Listen for unread count events
      this.socket.on("unread_count_response", (data) => {
        this.handleUnreadCountResponse(data);
      });

      this.socket.on("unread_count_error", (data) => {
        this.handleUnreadCountError(data);
      });

      this.socket.on("chat_unread_count_response", (data) => {
        this.handleChatUnreadCountResponse(data);
      });

      this.socket.on("chat_unread_count_error", (data) => {
        this.handleChatUnreadCountError(data);
      });

      // Listen for new message events to automatically increment unread counts
      this.socket.on("message", (data) => {
        this.handleNewMessage(data);
      });

      // Request initial unread count when socket is ready
      this.requestInitialUnreadCount();
    },
    cleanupSocketListeners() {
      if (!this.socket) return;
      // Remove all listeners to prevent memory leaks
      this.socket.off("side_notification");
      this.socket.off("unread_count_response");
      this.socket.off("unread_count_error");
      this.socket.off("chat_unread_count_response");
      this.socket.off("chat_unread_count_error");
      this.socket.off("message");
    },

    handleNotification(data) {
      // Handle generic notification
      if (data.includes("reach to")) {
        this.showNotification("info", data);
      }
    },

    // Unread count handlers
    handleUnreadCountResponse(data) {
      const { userId, unreadCount, timestamp } = data;
      console.log(
        `[SideNotification] Unread count for user ${userId}: ${unreadCount}`
      );

      // Store the unread count in Vuex store or emit event for other components
      this.$store.commit("chat/setUnreadCount", unreadCount);

      // Optionally show notification if there are unread messages
      if (unreadCount > 0) {
        this.showNotification(
          "info",
          `You have ${unreadCount} unread message${unreadCount > 1 ? "s" : ""}`
        );
      }
    },

    handleUnreadCountError(data) {
      const { error, timestamp } = data;
      console.error(`[SideNotification] Unread count error: ${error}`);
      this.showNotification("error", `Failed to fetch unread count: ${error}`);
    },

    handleChatUnreadCountResponse(data) {
      const { chatId, userId, unreadCount, timestamp } = data;
      console.log(
        `[SideNotification] Chat ${chatId} unread count for user ${userId}: ${unreadCount}`
      );

      // Store the chat-specific unread count
      this.$store.commit("chat/setChatUnreadCount", { chatId, unreadCount });

      // Optionally show notification for new messages in specific chat
      if (unreadCount > 0) {
        this.showNotification(
          "info",
          `You have ${unreadCount} unread message${
            unreadCount > 1 ? "s" : ""
          } in this chat`
        );
      }
    },

    handleChatUnreadCountError(data) {
      const { error, timestamp } = data;
      console.error(`[SideNotification] Chat unread count error: ${error}`);
      this.showNotification(
        "error",
        `Failed to fetch chat unread count: ${error}`
      );
    },

    handleNewMessage(data) {
      try {
        const parsedData = typeof data === "string" ? JSON.parse(data) : data;
        const { chat, text, sender } = parsedData;

        // Increment unread count for the chat
        if (chat) {
          this.$store.dispatch("chat/incrementUnreadCount", chat);
        }

        // Show notification for new message
        const senderName = sender || "Someone";
        const messagePreview = text
          ? text.length > 50
            ? text.substring(0, 50) + "..."
            : text
          : "New message";
        this.showNotification("info", `${senderName}: ${messagePreview}`);
      } catch (error) {
        console.error("[SideNotification] Error parsing message data:", error);
        this.showNotification("info", "New message received");
      }
    },

    requestInitialUnreadCount() {
      // Request total unread count when component mounts
      if (this.socket && this.socket.connected) {
        console.log("[SideNotification] Requesting initial unread count");
        this.socket.emit("unread_count");
      }
    },
    showNotification(type, message) {
      if (!this.$root.Notification) {
        console.warn("Notification system not available");
        return;
      }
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
          this.$root.Notification.info(message);
          break;
      }

      // Log the notification for debugging
      console.log(`[SideNotification] ${type.toUpperCase()}: ${message}`);
    },
  },
};
</script>
