export const state = () => ({
  totalUnreadCount: 0,
  chatUnreadCounts: {}, // Object to store unread counts for each chat
  activeChatId: null, // Currently active chat ID
  isLoading: false,
  error: null
});

export const getters = {
  getTotalUnreadCount: (state) => state.totalUnreadCount,
  getChatUnreadCount: (state) => (chatId) => state.chatUnreadCounts[chatId] || 0,
  getChatUnreadCounts: (state) => state.chatUnreadCounts,
  getActiveChatId: (state) => state.activeChatId,
  getIsLoading: (state) => state.isLoading,
  getError: (state) => state.error
};

export const mutations = {
  setUnreadCount(state, count) {
    state.totalUnreadCount = count;
  },
  
  setChatUnreadCount(state, { chatId, unreadCount }) {
    state.chatUnreadCounts = {
      ...state.chatUnreadCounts,
      [chatId]: unreadCount
    };
  },
  
  incrementChatUnreadCount(state, chatId) {
    const currentCount = state.chatUnreadCounts[chatId] || 0;
    state.chatUnreadCounts = {
      ...state.chatUnreadCounts,
      [chatId]: currentCount + 1
    };
    state.totalUnreadCount += 1;
  },
  
  decrementChatUnreadCount(state, chatId) {
    const currentCount = state.chatUnreadCounts[chatId] || 0;
    if (currentCount > 0) {
      state.chatUnreadCounts = {
        ...state.chatUnreadCounts,
        [chatId]: currentCount - 1
      };
      state.totalUnreadCount = Math.max(0, state.totalUnreadCount - 1);
    }
  },
  
  resetChatUnreadCount(state, chatId) {
    const currentCount = state.chatUnreadCounts[chatId] || 0;
    state.chatUnreadCounts = {
      ...state.chatUnreadCounts,
      [chatId]: 0
    };
    state.totalUnreadCount = Math.max(0, state.totalUnreadCount - currentCount);
  },
  
  resetAllUnreadCounts(state) {
    state.totalUnreadCount = 0;
    state.chatUnreadCounts = {};
  },
  
  setLoading(state, isLoading) {
    state.isLoading = isLoading;
  },
  
  setError(state, error) {
    state.error = error;
  },
  
  clearError(state) {
    state.error = null;
  },

  setActiveChatId(state, chatId) {
    state.activeChatId = chatId;
  }
};

export const actions = {
  // Request total unread count from server
  async fetchUnreadCount({ commit, rootState }) {
    try {
      commit('setLoading', true);
      commit('clearError');
      
      // Get socket from root if available
      const socket = process.client ? window.$nuxt?.$root?.socket : null;
      if (rootState.auth.loggedIn && socket) {
        socket.emit('unread_count');
      }
    } catch (error) {
      commit('setError', error.message);
      console.error('Error fetching unread count:', error);
    } finally {
      commit('setLoading', false);
    }
  },
  
  // Request unread count for specific chat
  async fetchChatUnreadCount({ commit, rootState }, chatId) {
    try {
      commit('setLoading', true);
      commit('clearError');
      
      // Get socket from root if available
      const socket = process.client ? window.$nuxt?.$root?.socket : null;
      if (rootState.auth.loggedIn && socket) {
        socket.emit('chat_unread_count', JSON.stringify({ chatId }));
      }
    } catch (error) {
      commit('setError', error.message);
      console.error('Error fetching chat unread count:', error);
    } finally {
      commit('setLoading', false);
    }
  },
  
  // Mark chat as read (reset unread count for specific chat)
  async markChatAsRead({ commit, rootState }, { chatId, participantId }) {
    try {
      commit('setLoading', true);
      commit('clearError');
      
      // Use participant ID for the API call as per documentation
      const response = await this.$axios({
        url: `/api/v1/chat/messages/read/${participantId}`,
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${rootState.auth.token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.data.status) {
        commit('resetChatUnreadCount', chatId);
      } else {
        throw new Error(response.data.message || 'Failed to mark messages as read');
      }
    } catch (error) {
      commit('setError', error.message);
      console.error('Error marking chat as read:', error);
      // Still reset locally even if API fails
      commit('resetChatUnreadCount', chatId);
    } finally {
      commit('setLoading', false);
    }
  },
  
  // Mark all chats as read
  markAllAsRead({ commit }) {
    commit('resetAllUnreadCounts');
  },
  
  // Increment unread count (when new message arrives)
  incrementUnreadCount({ commit }, chatId) {
    commit('incrementChatUnreadCount', chatId);
  },
  
  // Decrement unread count (when message is read)
  decrementUnreadCount({ commit }, chatId) {
    commit('decrementChatUnreadCount', chatId);
  },

  // Set active chat ID
  setActiveChat({ commit }, chatId) {
    commit('setActiveChatId', chatId);
  }
};
