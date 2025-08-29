<template>
  <div class="unread-count-badge" v-if="showBadge">
    <span class="badge-count">{{ displayCount }}</span>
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
    }
  },
  computed: {
    ...mapGetters('chat', [
      'getTotalUnreadCount',
      'getChatUnreadCount'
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
    // Fetch unread count when component mounts
    this.fetchUnreadCount();
  },
  
  methods: {
    async fetchUnreadCount() {
      try {
        if (this.chatId) {
          // For chat-specific unread count
          if (this.$root.socket && this.$root.socket.connected) {
            this.$root.socket.emit('chat_unread_count', JSON.stringify({ chatId: this.chatId }));
          }
        } else {
          // For total unread count
          if (this.$root.socket && this.$root.socket.connected) {
            this.$root.socket.emit('unread_count');
          }
        }
      } catch (error) {
        console.error('Error fetching unread count:', error);
      }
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
}

.badge-count:empty {
  display: none;
}
</style>
