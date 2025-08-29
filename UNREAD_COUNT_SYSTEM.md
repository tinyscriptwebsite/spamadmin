# Unread Count System

This document explains the implementation of the unread message count system in the SpamFolder client application.

## Overview

The unread count system provides real-time tracking of unread messages across all chats and individual chat conversations. It uses WebSocket events to maintain accurate counts and displays them in the UI through badge components.

## Architecture

### Backend Events
- `unread_count` - Request total unread count for user
- `unread_count_response` - Response with total unread count
- `unread_count_error` - Error response for unread count request
- `chat_unread_count` - Request unread count for specific chat
- `chat_unread_count_response` - Response with chat-specific unread count
- `chat_unread_count_error` - Error response for chat unread count request

### Frontend Components
- `SideNotification.vue` - Handles socket events and notifications
- `UnreadCountBadge.vue` - Reusable badge component for displaying counts
- `store/chat.js` - Vuex store for managing unread count state

## Implementation Details

### 1. Vuex Store (`store/chat.js`)

The chat store manages the unread count state:

```javascript
// State
{
  totalUnreadCount: 0,
  chatUnreadCounts: {}, // Object to store unread counts for each chat
  isLoading: false,
  error: null
}

// Actions
- fetchUnreadCount() - Request total unread count from server
- fetchChatUnreadCount(chatId) - Request unread count for specific chat
- markChatAsRead(chatId) - Reset unread count for specific chat
- markAllAsRead() - Reset all unread counts
- incrementUnreadCount(chatId) - Increment unread count (for new messages)
- decrementUnreadCount(chatId) - Decrement unread count (for read messages)
```

### 2. SideNotification Component

Handles socket events and automatically updates the store:

```javascript
// Socket event handlers
- handleUnreadCountResponse(data) - Updates total unread count
- handleChatUnreadCountResponse(data) - Updates chat-specific unread count
- handleNewMessage(data) - Increments unread count for new messages
- handleUnreadCountError(data) - Handles error responses
```

### 3. UnreadCountBadge Component

Reusable badge component for displaying unread counts:

```vue
<template>
  <div class="unread-count-badge" v-if="showBadge">
    <span class="badge-count">{{ displayCount }}</span>
  </div>
</template>

<!-- Props -->
- chatId: String (optional) - Specific chat ID for chat-specific count
- showZero: Boolean - Whether to show badge when count is 0
- maxDisplay: Number - Maximum number to display (default: 99)
```

## Usage Examples

### 1. Display Total Unread Count

```vue
<template>
  <UnreadCountBadge />
</template>
```

### 2. Display Chat-Specific Unread Count

```vue
<template>
  <UnreadCountBadge :chatId="chatId" />
</template>
```

### 3. Programmatically Manage Unread Counts

```javascript
// In any Vue component
export default {
  methods: {
    async fetchUnreadCount() {
      await this.$store.dispatch('chat/fetchUnreadCount');
    },
    
    async fetchChatUnreadCount(chatId) {
      await this.$store.dispatch('chat/fetchChatUnreadCount', chatId);
    },
    
    markChatAsRead(chatId) {
      this.$store.dispatch('chat/markChatAsRead', chatId);
    },
    
    markAllAsRead() {
      this.$store.dispatch('chat/markAllAsRead');
    }
  }
}
```

### 4. Access Unread Counts in Components

```javascript
import { mapGetters } from 'vuex';

export default {
  computed: {
    ...mapGetters('chat', [
      'getTotalUnreadCount',
      'getChatUnreadCount'
    ]),
    
    totalUnread() {
      return this.getTotalUnreadCount;
    },
    
    chatUnread() {
      return this.getChatUnreadCount(this.chatId);
    }
  }
}
```

## Integration Points

### 1. Sidebar Messages Menu
The Messages menu item in the sidebar displays the total unread count:

```vue
<nuxt-link to="/messages" class="sidebar-link">
  <!-- Message icon -->
  <div class="sidebar-link-text-holder">
    <p class="sidebar-link-text">Messages</p>
  </div>
  <UnreadCountBadge class="sidebar-unread-badge" />
</nuxt-link>
```

### 2. Header Notifications
The header notifications icon displays the total unread count:

```vue
<a class="header-link-1" @click="drawer = true">
  <img src="/images/bell-icon-1.webp" alt="🔔" />
  <UnreadCountBadge class="header-noti-counter" />
</a>
```

### 3. Chat List Items
Individual chat items can display their specific unread counts:

```vue
<div v-for="chat in chats" :key="chat._id" class="chat-item">
  <div class="chat-info">
    <h3>{{ chat.name }}</h3>
    <p>{{ chat.lastMessage }}</p>
  </div>
  <UnreadCountBadge :chatId="chat._id" />
</div>
```

## Backend Integration

### Request Total Unread Count
```javascript
// Frontend
this.$root.socket.emit('unread_count');

// Backend Response
socket.emit('unread_count_response', {
  userId: socket.user._id,
  unreadCount: totalUnreadCount,
  timestamp: new Date()
});
```

### Request Chat-Specific Unread Count
```javascript
// Frontend
this.$root.socket.emit('chat_unread_count', JSON.stringify({ chatId }));

// Backend Response
socket.emit('chat_unread_count_response', {
  chatId: chatId,
  userId: socket.user._id,
  unreadCount: unreadCount,
  timestamp: new Date()
});
```

## Socket Event Flow

### 1. Initial Load
1. `SideNotification` component mounts
2. Socket connection established
3. `requestInitialUnreadCount()` called
4. Socket emits `unread_count` event
5. Backend processes and responds with `unread_count_response`
6. Frontend updates Vuex store with count

### 2. Real-time Updates
1. New message arrives via socket `message` event
2. `handleNewMessage()` increments unread count in store
3. Badge components automatically update via Vuex reactivity

### 3. Manual Requests
1. User clicks button or component requests count
2. Socket emits `unread_count` or `chat_unread_count`
3. Backend responds with updated count
4. Store updated and UI reflects changes

## Error Handling

The system includes comprehensive error handling:

1. **Socket Connection Errors** - Graceful fallbacks when socket is unavailable
2. **Backend Errors** - Error notifications for failed requests
3. **Data Parsing Errors** - Safe handling of malformed data
4. **Store Errors** - Error state management in Vuex

## Performance Considerations

1. **Debounced Updates** - Unread counts are updated efficiently
2. **Memory Management** - Proper cleanup of socket listeners
3. **State Optimization** - Minimal re-renders through Vuex
4. **Lazy Loading** - Badge components only fetch data when needed

## Styling

The UnreadCountBadge component includes default styling:

```css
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
```

## Best Practices

1. **Always handle errors** - Use try-catch blocks for socket operations
2. **Clean up listeners** - Remove socket listeners on component destruction
3. **Use appropriate timeouts** - Set reasonable timeouts for socket requests
4. **Validate data** - Always validate data before updating state
5. **Test edge cases** - Test with zero counts, large numbers, and error states

## Troubleshooting

### Common Issues

1. **Badge not showing** - Check if `showBadge` computed property returns true
2. **Count not updating** - Verify socket connection and event listeners
3. **Store not updating** - Check Vuex mutations and actions
4. **Styling issues** - Ensure proper CSS positioning and z-index

### Debug Commands

```javascript
// Check store state
console.log(this.$store.state.chat);

// Check socket connection
console.log(this.$root.socket?.connected);

// Manually trigger unread count fetch
this.$store.dispatch('chat/fetchUnreadCount');
```

## Future Enhancements

1. **Real-time updates** - Push notifications for new messages
2. **Chat grouping** - Group unread counts by chat categories
3. **User preferences** - Allow users to customize notification settings
4. **Offline support** - Cache unread counts for offline viewing
5. **Analytics** - Track unread count patterns and user behavior
