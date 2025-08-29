export const state = () => ({
  totalUnreadCount: 0,
  chatUnreadCounts: {}, // Object to store unread counts for each chat
  isLoading: false,
  error: null
});

export const getters = {
  getTotalUnreadCount: (state) => state.totalUnreadCount,
  getChatUnreadCount: (state) => (chatId) => state.chatUnreadCounts[chatId] || 0,
  getChatUnreadCounts: (state) => state.chatUnreadCounts,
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
  markChatAsRead({ commit }, chatId) {
    commit('resetChatUnreadCount', chatId);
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
  }
};
