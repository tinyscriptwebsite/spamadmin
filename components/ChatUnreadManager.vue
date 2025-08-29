<template>
  <div class="chat-unread-manager">
    <!-- Unread count summary -->
    <div class="unread-summary pa-3 mb-3 rounded-lg" v-if="totalUnreadCount > 0">
      <div class="d-flex align-center justify-space-between">
        <div>
          <h4 class="mb-1">Unread Messages</h4>
          <p class="text-muted mb-0">{{ totalUnreadCount }} total unread message{{ totalUnreadCount !== 1 ? 's' : '' }}</p>
        </div>
        <div class="d-flex align-center">
          <UnreadCountBadge class="mr-2" />
          <v-btn small color="primary" @click="markAllAsRead">
            Mark All as Read
          </v-btn>
        </div>
      </div>
    </div>

    <!-- Chat list with unread counts -->
    <div class="chat-list">
      <div v-for="(count, chatId) in chatUnreadCounts" :key="chatId" 
           class="chat-item pa-3 mb-2 rounded-lg border"
           :class="{ 'unread-chat': count > 0 }">
        <div class="d-flex align-center justify-space-between">
          <div class="d-flex align-center">
            <div class="chat-avatar mr-3">
              <i class="fas fa-comments"></i>
            </div>
            <div>
              <h5 class="mb-1">Chat #{{ chatId.slice(-6) }}</h5>
              <p class="text-muted mb-0">{{ count }} unread message{{ count !== 1 ? 's' : '' }}</p>
            </div>
          </div>
          <div class="d-flex align-center">
            <UnreadCountBadge :chatId="chatId" class="mr-2" />
            <v-btn small color="primary" @click="openChat(chatId)">
              Open Chat
            </v-btn>
            <v-btn small color="secondary" @click="markChatAsRead(chatId)" class="ml-2">
              Mark Read
            </v-btn>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="Object.keys(chatUnreadCounts).length === 0" class="empty-state text-center pa-4">
      <i class="fas fa-inbox fa-3x text-muted mb-3"></i>
      <h4 class="text-muted">No unread messages</h4>
      <p class="text-muted">All your messages are up to date!</p>
    </div>

    <!-- Refresh button -->
    <div class="text-center mt-4">
      <v-btn color="primary" @click="refreshUnreadCounts" :loading="isLoading">
        <i class="fas fa-sync-alt mr-2"></i>
        Refresh Unread Counts
      </v-btn>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import UnreadCountBadge from './UnreadCountBadge.vue';

export default {
  name: 'ChatUnreadManager',
  components: {
    UnreadCountBadge
  },
  data() {
    return {
      isLoading: false
    };
  },
  computed: {
    ...mapGetters('chat', [
      'getTotalUnreadCount',
      'getChatUnreadCounts',
      'getIsLoading'
    ]),
    
    totalUnreadCount() {
      return this.getTotalUnreadCount;
    },
    
    chatUnreadCounts() {
      return this.getChatUnreadCounts;
    }
  },
  
  mounted() {
    this.refreshUnreadCounts();
  },
  
  methods: {
    ...mapActions('chat', [
      'fetchUnreadCount',
      'fetchChatUnreadCount',
      'markChatAsRead',
      'markAllAsRead'
    ]),
    
    async refreshUnreadCounts() {
      this.isLoading = true;
      try {
        await this.fetchUnreadCount();
        
        // Fetch individual chat counts for chats that have unread messages
        const chatIds = Object.keys(this.chatUnreadCounts);
        for (const chatId of chatIds) {
          await this.fetchChatUnreadCount(chatId);
        }
      } catch (error) {
        console.error('Error refreshing unread counts:', error);
        this.$root.Notification.error('Failed to refresh unread counts');
      } finally {
        this.isLoading = false;
      }
    },
    
    async markChatAsRead(chatId) {
      try {
        this.markChatAsRead(chatId);
        this.$root.Notification.success('Chat marked as read');
      } catch (error) {
        console.error('Error marking chat as read:', error);
        this.$root.Notification.error('Failed to mark chat as read');
      }
    },
    
    async markAllAsRead() {
      try {
        this.markAllAsRead();
        this.$root.Notification.success('All chats marked as read');
      } catch (error) {
        console.error('Error marking all chats as read:', error);
        this.$root.Notification.error('Failed to mark all chats as read');
      }
    },
    
    openChat(chatId) {
      // Navigate to the chat
      this.$router.push(`/messages?chat=${chatId}`);
    }
  }
};
</script>

<style scoped>
.chat-unread-manager {
  max-width: 800px;
  margin: 0 auto;
}

.unread-summary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.chat-item {
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  transition: all 0.3s ease;
}

.chat-item:hover {
  background-color: #e9ecef;
  border-color: #dee2e6;
}

.chat-item.unread-chat {
  background-color: #fff3cd;
  border-color: #ffeaa7;
}

.chat-item.unread-chat:hover {
  background-color: #ffeaa7;
  border-color: #fdcb6e;
}

.chat-avatar {
  width: 40px;
  height: 40px;
  background-color: #007bff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.empty-state {
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 2px dashed #dee2e6;
}

.border {
  border: 1px solid #dee2e6;
}
</style>
