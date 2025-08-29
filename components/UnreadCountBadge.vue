<template>
  <div class="unread-count-badge" v-if="showBadge">
    <span class="badge-count" :class="{ 'loading': isLoading }">
      <v-progress-circular v-if="isLoading" size="12" width="2" indeterminate color="white"></v-progress-circular>
      <span v-else>{{ displayCount }}</span>
    </span>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'UnreadCountBadge',
  props: {
    chatId: {
      type: String,
      default: null
    },
    showZero: {
      type: Boolean,
      default: false
    },
    maxDisplay: {
      type: Number,
      default: 99
    },
    autoFetch: {
      type: Boolean,
      default: true
    },
    retryAttempts: {
      type: Number,
      default: 3
    }
  },
  data() {
    return {
      isLoading: false,
      retryCount: 0,
      fetchTimeout: null
    };
  },
  computed: {
    ...mapGetters('chat', [
      'getTotalUnreadCount',
      'getChatUnreadCount',
      'getIsLoading'
    ]),
    
    count() {
      if (this.chatId) {
        return this.getChatUnreadCount(this.chatId);
      }
      return this.getTotalUnreadCount;
    },
    
    displayCount() {
      if (this.count > this.maxDisplay) {
        return `${this.maxDisplay}+`;
      }
      return this.count.toString();
    },
    
    showBadge() {
      return this.count > 0 || this.showZero;
    }
  },
  
  mounted() {
    // Wait for socket to be ready before fetching
    if (this.autoFetch) {
      this.waitForSocketAndFetch();
    }
    
    // Listen for socket connection to retry fetching
    if (this.$root.socket) {
      this.$root.socket.on('connect', () => {
        if (this.autoFetch && !this.isLoading) {
          this.waitForSocketAndFetch();
        }
      });
    }
  },
  
  beforeDestroy() {
    // Clear any pending timeouts
    if (this.fetchTimeout) {
      clearTimeout(this.fetchTimeout);
    }
    
    // Remove socket listeners
    if (this.$root.socket) {
      this.$root.socket.off('connect');
    }
  },
  
  methods: {
         waitForSocketAndFetch() {
       // Check if socket is available and connected
       if (this.$root.socket && this.$root.socket.connected) {
         this.fetchUnreadCount();
       } else {
         // Wait for socket to be ready
         const checkSocket = () => {
           if (this.$root.socket && this.$root.socket.connected) {
             this.fetchUnreadCount();
           } else {
             // Retry after 1 second
             setTimeout(checkSocket, 1000);
           }
         };
         checkSocket();
       }
     },

    async fetchUnreadCount() {
      if (this.isLoading) return; // Prevent multiple simultaneous requests
      
      try {
        this.isLoading = true;
        this.retryCount = 0;
        
        if (this.chatId) {
          // For chat-specific unread count
          await this.fetchChatUnreadCount();
        } else {
          // For total unread count
          await this.fetchTotalUnreadCount();
        }
      } catch (error) {
        console.error('Error fetching unread count:', error);
        this.handleFetchError();
      } finally {
        this.isLoading = false;
      }
    },
    
         async fetchChatUnreadCount() {
       return new Promise((resolve, reject) => {
         if (!this.$root.socket || !this.$root.socket.connected) {
           reject(new Error('Socket not connected'));
           return;
         }
        
        // Set up response handler
        const responseHandler = (data) => {
          this.$root.socket.off('chat_unread_count_response', responseHandler);
          this.$root.socket.off('chat_unread_count_error', errorHandler);
          resolve(data);
        };
        
        const errorHandler = (data) => {
          this.$root.socket.off('chat_unread_count_response', responseHandler);
          this.$root.socket.off('chat_unread_count_error', errorHandler);
          reject(new Error(data.error || 'Failed to fetch chat unread count'));
        };
        
        // Listen for response
        this.$root.socket.on('chat_unread_count_response', responseHandler);
        this.$root.socket.on('chat_unread_count_error', errorHandler);
        
        // Emit request
        this.$root.socket.emit('chat_unread_count', JSON.stringify({ chatId: this.chatId }));
        
        // Set timeout
        this.fetchTimeout = setTimeout(() => {
          this.$root.socket.off('chat_unread_count_response', responseHandler);
          this.$root.socket.off('chat_unread_count_error', errorHandler);
          reject(new Error('Request timeout'));
        }, 10000); // 10 second timeout
      });
    },
    
         async fetchTotalUnreadCount() {
       return new Promise((resolve, reject) => {
         if (!this.$root.socket || !this.$root.socket.connected) {
           reject(new Error('Socket not connected'));
           return;
         }
        
        // Set up response handler
        const responseHandler = (data) => {
          this.$root.socket.off('unread_count_response', responseHandler);
          this.$root.socket.off('unread_count_error', errorHandler);
          resolve(data);
        };
        
        const errorHandler = (data) => {
          this.$root.socket.off('unread_count_response', responseHandler);
          this.$root.socket.off('unread_count_error', errorHandler);
          reject(new Error(data.error || 'Failed to fetch unread count'));
        };
        
        // Listen for response
        this.$root.socket.on('unread_count_response', responseHandler);
        this.$root.socket.on('unread_count_error', errorHandler);
        
        // Emit request
        this.$root.socket.emit('unread_count');
        
        // Set timeout
        this.fetchTimeout = setTimeout(() => {
          this.$root.socket.off('unread_count_response', responseHandler);
          this.$root.socket.off('unread_count_error', errorHandler);
          reject(new Error('Request timeout'));
        }, 10000); // 10 second timeout
      });
    },
    
    handleFetchError() {
      this.retryCount++;
      if (this.retryCount < this.retryAttempts) {
        // Retry with exponential backoff
        const delay = Math.pow(2, this.retryCount) * 1000; // 2s, 4s, 8s...
        setTimeout(() => {
          this.waitForSocketAndFetch();
        }, delay);
      } else {
        console.warn(`Failed to fetch unread count after ${this.retryAttempts} attempts`);
        // Don't show error to user, just silently fail
      }
    },
    
    // Public method to manually refresh the count
    refresh() {
      this.fetchUnreadCount();
    }
  }
};
</script>

<style scoped>
.unread-count-badge {
  position: relative;
  display: inline-block;
}

.badge-count {
  background-color: #ff4444;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 11px;
  font-weight: bold;
  min-width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.badge-count.loading {
  background-color: #666;
}

.badge-count:empty {
  display: none;
}

/* Animation for new messages */
@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}

.badge-count:not(.loading) {
  animation: pulse 0.3s ease-in-out;
}
</style>
