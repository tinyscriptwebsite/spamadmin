<template>
  <div class="unread-count-demo-page">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="demo-header pa-4 rounded-lg text-center">
            <h1 class="mb-2">Unread Count System Demo</h1>
            <p class="text-muted">Comprehensive demonstration of the enhanced unread count system</p>
          </div>
        </div>
      </div>

      <!-- Live Demo Section -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="demo-section pa-4 rounded-lg">
            <h3 class="mb-3">Live Demo</h3>
            <div class="row">
              <div class="col-md-6">
                <div class="demo-card pa-3 rounded border">
                  <h4 class="mb-2">Unread Count Badges</h4>
                  <div class="d-flex align-center mb-3">
                    <span class="mr-3">Total:</span>
                    <UnreadCountBadge />
                  </div>
                  <div class="d-flex align-center mb-3">
                    <span class="mr-3">Chat 1:</span>
                    <UnreadCountBadge :chatId="'demo-chat-1'" />
                  </div>
                  <div class="d-flex align-center mb-3">
                    <span class="mr-3">Chat 2:</span>
                    <UnreadCountBadge :chatId="'demo-chat-2'" />
                  </div>
                  <div class="d-flex align-center">
                    <span class="mr-3">Chat 3:</span>
                    <UnreadCountBadge :chatId="'demo-chat-3'" />
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="demo-card pa-3 rounded border">
                  <h4 class="mb-2">Current State</h4>
                  <div class="state-info">
                    <p><strong>Total Unread:</strong> {{ totalUnreadCount }}</p>
                    <p><strong>Socket Connected:</strong> {{ socketConnected ? 'Yes' : 'No' }}</p>
                    <p><strong>Loading:</strong> {{ isLoading ? 'Yes' : 'No' }}</p>
                    <p><strong>Error:</strong> {{ error || 'None' }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Component Showcase -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="demo-section pa-4 rounded-lg">
            <h3 class="mb-3">Component Showcase</h3>
            
            <!-- Tabs for different components -->
            <v-tabs v-model="activeTab" background-color="transparent" color="primary" grow>
              <v-tab>Chat Manager</v-tab>
              <v-tab>Header Notifications</v-tab>
              <v-tab>Testing Tool</v-tab>
            </v-tabs>
            
            <div class="mt-4">
              <!-- Chat Manager Tab -->
              <div v-if="activeTab === 0">
                <ChatUnreadManager />
              </div>
              
              <!-- Header Notifications Tab -->
              <div v-if="activeTab === 1">
                <div class="demo-card pa-4 rounded border">
                  <h4 class="mb-3">Header Notifications Component</h4>
                  <p class="text-muted mb-3">This component is typically used in the header. Here's a preview:</p>
                  <div class="header-notifications-preview">
                    <div class="d-flex align-center justify-space-between pa-3" style="background-color: #f8f9fa;">
                      <div class="d-flex align-center">
                        <img src="/images/bell-icon-1.webp" width="20" height="21" alt="🔔" class="mr-2" />
                        <span>Notifications</span>
                      </div>
                      <UnreadCountBadge />
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Testing Tool Tab -->
              <div v-if="activeTab === 2">
                <UnreadCountTester />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Features Overview -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="demo-section pa-4 rounded-lg">
            <h3 class="mb-3">Features Overview</h3>
            <div class="row">
              <div class="col-md-4 mb-3">
                <div class="feature-card pa-3 rounded border text-center">
                  <i class="fas fa-bell fa-2x text-primary mb-2"></i>
                  <h5>Real-time Updates</h5>
                  <p class="text-muted">Live unread count updates via WebSocket</p>
                </div>
              </div>
              <div class="col-md-4 mb-3">
                <div class="feature-card pa-3 rounded border text-center">
                  <i class="fas fa-shield-alt fa-2x text-success mb-2"></i>
                  <h5>Error Handling</h5>
                  <p class="text-muted">Robust error handling with retry logic</p>
                </div>
              </div>
              <div class="col-md-4 mb-3">
                <div class="feature-card pa-3 rounded border text-center">
                  <i class="fas fa-tachometer-alt fa-2x text-warning mb-2"></i>
                  <h5>Performance</h5>
                  <p class="text-muted">Optimized for performance and memory usage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Usage Examples -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="demo-section pa-4 rounded-lg">
            <h3 class="mb-3">Usage Examples</h3>
            <div class="row">
              <div class="col-md-6">
                <div class="code-example pa-3 rounded" style="background-color: #f8f9fa;">
                  <h5 class="mb-2">Basic Usage</h5>
                  <pre><code>&lt;!-- Total unread count --&gt;
&lt;UnreadCountBadge /&gt;

&lt;!-- Chat-specific count --&gt;
&lt;UnreadCountBadge :chatId="chatId" /&gt;

&lt;!-- Custom configuration --&gt;
&lt;UnreadCountBadge 
  :chatId="chatId"
  :autoFetch="false"
  :retryAttempts="5"
  :maxDisplay="999"
/&gt;</code></pre>
                </div>
              </div>
              <div class="col-md-6">
                <div class="code-example pa-3 rounded" style="background-color: #f8f9fa;">
                  <h5 class="mb-2">Programmatic Usage</h5>
                  <pre><code>// Request unread count
await this.$store.dispatch('chat/fetchUnreadCount');

// Request chat-specific count
await this.$store.dispatch('chat/fetchChatUnreadCount', chatId);

// Mark chat as read
this.$store.dispatch('chat/markChatAsRead', chatId);

// Mark all as read
this.$store.dispatch('chat/markAllAsRead');</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="row">
        <div class="col-12">
          <div class="demo-footer pa-4 rounded-lg text-center">
            <p class="mb-2">
              <strong>Enhanced Unread Count System</strong> - Built with Vue.js and Socket.IO
            </p>
            <p class="text-muted mb-0">
              Check the documentation for more details and advanced usage examples
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import UnreadCountBadge from '~/components/UnreadCountBadge.vue';
import ChatUnreadManager from '~/components/ChatUnreadManager.vue';
import UnreadCountTester from '~/components/UnreadCountTester.vue';

export default {
  name: 'UnreadCountDemo',
  components: {
    UnreadCountBadge,
    ChatUnreadManager,
    UnreadCountTester
  },
  data() {
    return {
      activeTab: 0
    };
  },
  computed: {
    ...mapGetters('chat', [
      'getTotalUnreadCount',
      'getIsLoading',
      'getError'
    ]),
    
    totalUnreadCount() {
      return this.getTotalUnreadCount;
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
    // Set page title
    this.$store.commit('page/setTitle', 'Unread Count Demo');
    
    // Request initial unread count
    this.$store.dispatch('chat/fetchUnreadCount');
  }
};
</script>

<style scoped>
.unread-count-demo-page {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.demo-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.demo-section {
  background-color: white;
  border: 1px solid #dee2e6;
}

.demo-card {
  background-color: white;
  border: 1px solid #dee2e6;
  height: 100%;
}

.feature-card {
  background-color: white;
  border: 1px solid #dee2e6;
  height: 100%;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.code-example {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  height: 100%;
}

.code-example pre {
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
}

.demo-footer {
  background-color: #343a40;
  color: white;
}

.header-notifications-preview {
  border: 1px solid #dee2e6;
  border-radius: 4px;
}

.state-info p {
  margin-bottom: 0.5rem;
}

.border {
  border: 1px solid #dee2e6;
}
</style>
