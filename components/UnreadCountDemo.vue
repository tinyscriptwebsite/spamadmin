<template>
  <div class="unread-count-demo">
    <h3>Unread Count Demo</h3>
    
    <div class="demo-section">
      <h4>Total Unread Count</h4>
      <UnreadCountBadge />
      <p>This shows the total unread messages across all chats</p>
    </div>
    
    <div class="demo-section">
      <h4>Chat-Specific Unread Count</h4>
      <div v-for="chat in demoChats" :key="chat.id" class="chat-item">
        <span>{{ chat.name }}</span>
        <UnreadCountBadge :chatId="chat.id" />
      </div>
      <p>These show unread counts for specific chats</p>
    </div>
    
    <div class="demo-section">
      <h4>Manual Controls</h4>
      <button @click="requestTotalUnreadCount" class="demo-btn">
        Request Total Unread Count
      </button>
      <button @click="requestChatUnreadCount" class="demo-btn">
        Request Chat Unread Count
      </button>
      <button @click="markAllAsRead" class="demo-btn">
        Mark All as Read
      </button>
    </div>
    
    <div class="demo-section">
      <h4>Store State</h4>
      <pre>{{ storeState }}</pre>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import UnreadCountBadge from './UnreadCountBadge.vue';

export default {
  name: 'UnreadCountDemo',
  components: {
    UnreadCountBadge
  },
  data() {
    return {
      demoChats: [
        { id: 'chat1', name: 'Support Chat' },
        { id: 'chat2', name: 'General Chat' },
        { id: 'chat3', name: 'Sales Chat' }
      ]
    };
  },
  computed: {
    ...mapGetters('chat', [
      'getTotalUnreadCount',
      'getChatUnreadCounts',
      'getIsLoading',
      'getError'
    ]),
    
    storeState() {
      return {
        totalUnreadCount: this.getTotalUnreadCount,
        chatUnreadCounts: this.getChatUnreadCounts,
        isLoading: this.getIsLoading,
        error: this.getError
      };
    }
  },
  methods: {
    requestTotalUnreadCount() {
      if (this.$root.socket && this.$root.socket.isEnabled) {
        console.log('Requesting total unread count...');
        this.$root.socket.emit('unread_count');
      } else {
        console.warn('Socket not connected');
      }
    },
    
    requestChatUnreadCount() {
      if (this.$root.socket && this.$root.socket.isEnabled) {
        const chatId = this.demoChats[0].id;
        console.log(`Requesting unread count for chat: ${chatId}`);
        this.$root.socket.emit('chat_unread_count', JSON.stringify({ chatId }));
      } else {
        console.warn('Socket not connected');
      }
    },
    
    markAllAsRead() {
      this.$store.dispatch('chat/markAllAsRead');
      console.log('Marked all chats as read');
    }
  }
};
</script>

<style scoped>
.unread-count-demo {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin: 20px 0;
}

.demo-section {
  margin: 20px 0;
  padding: 15px;
  border: 1px solid #eee;
  border-radius: 4px;
}

.chat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.chat-item:last-child {
  border-bottom: none;
}

.demo-btn {
  background: #007bff;
  color: white;
  border: none;
  padding: 8px 16px;
  margin: 5px;
  border-radius: 4px;
  cursor: pointer;
}

.demo-btn:hover {
  background: #0056b3;
}

pre {
  background: #f8f9fa;
  padding: 10px;
  border-radius: 4px;
  font-size: 12px;
  overflow-x: auto;
}
</style>
