<template>
  <div class="unread-count-tester pa-4">
    <h3 class="mb-4">Unread Count System Tester</h3>
    
    <!-- Current State Display -->
    <div class="current-state mb-4 pa-3 rounded-lg" style="background-color: #f8f9fa;">
      <h4 class="mb-2">Current State</h4>
      <div class="row">
        <div class="col-md-6">
          <p><strong>Total Unread Count:</strong> {{ totalUnreadCount }}</p>
          <p><strong>Loading:</strong> {{ isLoading ? 'Yes' : 'No' }}</p>
          <p><strong>Error:</strong> {{ error || 'None' }}</p>
        </div>
        <div class="col-md-6">
          <p><strong>Socket Connected:</strong> {{ socketConnected ? 'Yes' : 'No' }}</p>
          <p><strong>Chat Counts:</strong> {{ Object.keys(chatUnreadCounts).length }} chats</p>
        </div>
      </div>
    </div>

    <!-- Test Controls -->
    <div class="test-controls mb-4">
      <h4 class="mb-3">Test Controls</h4>
      
      <div class="row">
        <div class="col-md-6">
          <div class="mb-3">
            <h5>Socket Operations</h5>
            <v-btn class="mr-2 mb-2" color="primary" @click="requestTotalUnreadCount">
              Request Total Count
            </v-btn>
            <v-btn class="mr-2 mb-2" color="secondary" @click="requestChatUnreadCount">
              Request Chat Count
            </v-btn>
            <v-btn class="mr-2 mb-2" color="info" @click="refreshAllCounts">
              Refresh All
            </v-btn>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="mb-3">
            <h5>Store Operations</h5>
            <v-btn class="mr-2 mb-2" color="success" @click="markAllAsRead">
              Mark All as Read
            </v-btn>
            <v-btn class="mr-2 mb-2" color="warning" @click="incrementTestCount">
              Increment Test
            </v-btn>
            <v-btn class="mr-2 mb-2" color="error" @click="resetAllCounts">
              Reset All
            </v-btn>
          </div>
        </div>
      </div>

      <!-- Chat-specific controls -->
      <div class="mb-3">
        <h5>Chat-Specific Operations</h5>
        <div class="d-flex align-center mb-2">
          <v-text-field
            v-model="testChatId"
            label="Test Chat ID"
            placeholder="Enter chat ID"
            class="mr-3"
            style="max-width: 200px;"
          ></v-text-field>
          <v-btn color="primary" @click="requestSpecificChatCount" class="mr-2">
            Get Chat Count
          </v-btn>
          <v-btn color="success" @click="markChatAsRead" class="mr-2">
            Mark Chat Read
          </v-btn>
          <v-btn color="warning" @click="incrementChatCount">
            Increment Chat
          </v-btn>
        </div>
      </div>
    </div>

    <!-- Chat Unread Counts Display -->
    <div class="chat-counts mb-4">
      <h4 class="mb-3">Chat Unread Counts</h4>
      <div v-if="Object.keys(chatUnreadCounts).length > 0" class="row">
        <div v-for="(count, chatId) in chatUnreadCounts" :key="chatId" class="col-md-4 mb-2">
          <div class="chat-count-item pa-2 rounded border">
            <strong>Chat #{{ chatId.slice(-6) }}:</strong> {{ count }}
            <UnreadCountBadge :chatId="chatId" class="ml-2" />
          </div>
        </div>
      </div>
      <div v-else class="text-muted">
        No chat unread counts available
      </div>
    </div>

    <!-- Log Display -->
    <div class="log-display">
      <h4 class="mb-3">Event Log</h4>
      <div class="log-container pa-3 rounded" style="background-color: #f8f9fa; max-height: 300px; overflow-y: auto;">
        <div v-for="(log, index) in eventLog" :key="index" class="log-entry mb-1">
          <small class="text-muted">{{ log.timestamp }}</small>
          <span :class="log.type">{{ log.message }}</span>
        </div>
        <div v-if="eventLog.length === 0" class="text-muted">
          No events logged yet
        </div>
      </div>
      <div class="mt-2">
        <v-btn small color="secondary" @click="clearLog">
          Clear Log
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import UnreadCountBadge from './UnreadCountBadge.vue';

export default {
  name: 'UnreadCountTester',
  components: {
    UnreadCountBadge
  },
  data() {
    return {
      testChatId: 'test-chat-123',
      eventLog: [],
      logMaxEntries: 50
    };
  },
  computed: {
    ...mapGetters('chat', [
      'getTotalUnreadCount',
      'getChatUnreadCounts',
      'getIsLoading',
      'getError'
    ]),
    
    totalUnreadCount() {
      return this.getTotalUnreadCount;
    },
    
    chatUnreadCounts() {
      return this.getChatUnreadCounts;
    },
    
    isLoading() {
      return this.getIsLoading;
    },
    
    error() {
      return this.getError;
    },
    
    socketConnected() {
      return this.$root.socket && this.$root.socket.isEnabled;
    }
  },
  
  mounted() {
    this.addLog('info', 'UnreadCountTester component mounted');
  },
  
  methods: {
    ...mapActions('chat', [
      'fetchUnreadCount',
      'fetchChatUnreadCount',
      'markChatAsRead',
      'markAllAsRead',
      'incrementUnreadCount'
    ]),
    
    addLog(type, message) {
      const timestamp = new Date().toLocaleTimeString();
      this.eventLog.unshift({ type, message, timestamp });
      
      // Keep only the last N entries
      if (this.eventLog.length > this.logMaxEntries) {
        this.eventLog = this.eventLog.slice(0, this.logMaxEntries);
      }
    },
    
    clearLog() {
      this.eventLog = [];
      this.addLog('info', 'Log cleared');
    },
    
    async requestTotalUnreadCount() {
      try {
        this.addLog('info', 'Requesting total unread count...');
        await this.fetchUnreadCount();
        this.addLog('success', 'Total unread count request sent');
      } catch (error) {
        this.addLog('error', `Error requesting total count: ${error.message}`);
      }
    },
    
    async requestChatUnreadCount() {
      try {
        this.addLog('info', 'Requesting chat unread count...');
        await this.fetchChatUnreadCount(this.testChatId);
        this.addLog('success', `Chat unread count request sent for ${this.testChatId}`);
      } catch (error) {
        this.addLog('error', `Error requesting chat count: ${error.message}`);
      }
    },
    
    async requestSpecificChatCount() {
      if (!this.testChatId) {
        this.addLog('warning', 'Please enter a chat ID');
        return;
      }
      
      try {
        this.addLog('info', `Requesting specific chat count for ${this.testChatId}...`);
        await this.fetchChatUnreadCount(this.testChatId);
        this.addLog('success', `Specific chat count request sent for ${this.testChatId}`);
      } catch (error) {
        this.addLog('error', `Error requesting specific chat count: ${error.message}`);
      }
    },
    
    async refreshAllCounts() {
      try {
        this.addLog('info', 'Refreshing all unread counts...');
        await this.fetchUnreadCount();
        
        // Refresh individual chat counts
        const chatIds = Object.keys(this.chatUnreadCounts);
        for (const chatId of chatIds) {
          await this.fetchChatUnreadCount(chatId);
        }
        
        this.addLog('success', 'All unread counts refreshed');
      } catch (error) {
        this.addLog('error', `Error refreshing counts: ${error.message}`);
      }
    },
    
    async markAllAsRead() {
      try {
        this.addLog('info', 'Marking all chats as read...');
        this.markAllAsRead();
        this.addLog('success', 'All chats marked as read');
      } catch (error) {
        this.addLog('error', `Error marking all as read: ${error.message}`);
      }
    },
    
    async markChatAsRead() {
      if (!this.testChatId) {
        this.addLog('warning', 'Please enter a chat ID');
        return;
      }
      
      try {
        this.addLog('info', `Marking chat ${this.testChatId} as read...`);
        this.markChatAsRead(this.testChatId);
        this.addLog('success', `Chat ${this.testChatId} marked as read`);
      } catch (error) {
        this.addLog('error', `Error marking chat as read: ${error.message}`);
      }
    },
    
    incrementTestCount() {
      try {
        this.addLog('info', 'Incrementing test unread count...');
        this.incrementUnreadCount('test-chat-123');
        this.addLog('success', 'Test unread count incremented');
      } catch (error) {
        this.addLog('error', `Error incrementing test count: ${error.message}`);
      }
    },
    
    incrementChatCount() {
      if (!this.testChatId) {
        this.addLog('warning', 'Please enter a chat ID');
        return;
      }
      
      try {
        this.addLog('info', `Incrementing chat ${this.testChatId} unread count...`);
        this.incrementUnreadCount(this.testChatId);
        this.addLog('success', `Chat ${this.testChatId} unread count incremented`);
      } catch (error) {
        this.addLog('error', `Error incrementing chat count: ${error.message}`);
      }
    },
    
    resetAllCounts() {
      try {
        this.addLog('info', 'Resetting all unread counts...');
        this.$store.commit('chat/resetAllUnreadCounts');
        this.addLog('success', 'All unread counts reset');
      } catch (error) {
        this.addLog('error', `Error resetting counts: ${error.message}`);
      }
    }
  }
};
</script>

<style scoped>
.unread-count-tester {
  max-width: 1200px;
  margin: 0 auto;
}

.current-state {
  border: 1px solid #dee2e6;
}

.chat-count-item {
  background-color: white;
  border: 1px solid #dee2e6;
}

.log-container {
  font-family: 'Courier New', monospace;
  font-size: 12px;
}

.log-entry {
  padding: 2px 0;
}

.log-entry .info {
  color: #007bff;
}

.log-entry .success {
  color: #28a745;
}

.log-entry .warning {
  color: #ffc107;
}

.log-entry .error {
  color: #dc3545;
}

.border {
  border: 1px solid #dee2e6;
}
</style>
