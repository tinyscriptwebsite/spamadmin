# Socket Implementation Documentation

This document provides a comprehensive overview of the socket-related functionality in the SpamFolder client application. The application uses Socket.IO for real-time communication, primarily for chat functionality, notifications, and unread message tracking.

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Socket Configuration](#socket-configuration)
3. [Store Management](#store-management)
4. [Component Implementation](#component-implementation)
5. [Event Handling](#event-handling)
6. [API Integration](#api-integration)
7. [Error Handling](#error-handling)
8. [Best Practices](#best-practices)

## Architecture Overview

The socket implementation follows a centralized pattern with the following key components:

- **Socket Store** (`store/socket.js`) - Manages socket connection state
- **Chat Store** (`store/chat.js`) - Handles chat-related state and unread counts
- **Layout Integration** (`layouts/dashboard.vue`) - Establishes socket connection
- **Component Handlers** - Various components handle specific socket events
- **Event Compiler** (`components/EventCompiler.vue`) - Centralized event processing

## Socket Configuration

### Nuxt Configuration (`nuxt.config.js`)

```javascript
io: {
  server: {
    cors: {
      credentials: true,
      origin: [_API_ADDRESS],
    },
  },
  warnings: false,
  sockets: [
    {
      name: "/",
      url: _API_ADDRESS,
      default: true,
    },
  ],
}
```

### Connection Setup (`layouts/dashboard.vue`)

```javascript
async createWebSocketConnection() {
  try {
    this.$store.commit("socket/setSocket", false);
    this.$root.socket = await this.$nuxtSocket({
      channel: "/",
      transports: ["websocket"],
      agent: false,
      upgrade: false,
      withCredentials: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 2000,
      reconnectionDelayMax: 10000,
      randomizationFactor: 0.5,
      auth: { token: this.$auth.strategy.token.get() },
    });
    this.socket = this.$root.socket;
    this.$root.socket.emit("join");
    this.$root.Notification.success("websocket connection created successfully");
  } catch (error) {
    this.$store.commit("socket/setSocket", false);
  }
}
```

## Store Management

### Socket Store (`store/socket.js`)

Manages the basic socket connection state:

```javascript
export const state = () => ({
  isEnabled: false,
});

export const getters = {
  getSocket(state) {
    return state.isEnabled;
  },
};

export const mutations = {
  setSocket(state, value) {
    state.isEnabled = value;
  },
};
```

### Chat Store (`store/chat.js`)

Handles comprehensive chat state management:

**State:**
- `totalUnreadCount` - Global unread message count
- `chatUnreadCounts` - Per-chat unread counts
- `activeChatId` - Currently active chat
- `isLoading` - Loading states
- `error` - Error handling

**Key Actions:**
- `fetchUnreadCount()` - Request total unread count from server
- `fetchChatUnreadCount(chatId)` - Request specific chat unread count
- `markChatAsRead({chatId, participantId})` - Mark chat as read via API
- `incrementUnreadCount(chatId)` - Increment unread count locally
- `decrementUnreadCount(chatId)` - Decrement unread count locally
- `resetChatUnreadCount(chatId)` - Reset specific chat unread count
- `resetAllUnreadCounts()` - Reset all unread counts

## Component Implementation

### SideNotification Component (`components/SideNotification.vue`)

Central component for handling socket events and notifications:

**Key Features:**
- Automatic socket listener setup and cleanup
- Handles multiple socket events (notifications, unread counts, messages)
- Smart retry logic for connection issues
- Event handler cleanup to prevent memory leaks

**Socket Events Handled:**
- `side_notification` - Generic notifications
- `unread_count_response` - Total unread count updates
- `unread_count_error` - Unread count error handling
- `chat_unread_count_response` - Per-chat unread count updates
- `chat_unread_count_error` - Chat-specific unread count errors
- `message` - New message notifications
- `connect` - Socket connection events
- `disconnect` - Socket disconnection events
- `reconnect` - Socket reconnection events

### ExternalChat Component (`components/ExternalChat.vue`)

Handles real-time chat functionality:

**Socket Events:**
- `typing` - Typing indicators
- `offline` - User offline status
- `online` - User online status
- `message` - New messages

**Methods:**
- `setupSocketListeners()` - Initialize socket listeners
- `teardownSocketListeners()` - Clean up socket listeners
- `allowEvent(msg)` - Filter events for specific chat

### ChatFooter Component (`components/ChatFooter.vue`)

Handles message sending and typing indicators:

**Socket Events Emitted:**
- `typing` - When user is typing
- `message` - When sending a message

**Features:**
- Real-time typing indicators
- Message sending with socket events
- Emoji picker integration
- File upload support (currently disabled)

### Messages Page (`pages/messages/index.vue`)

Main chat interface with comprehensive socket integration:

**Features:**
- Real-time message updates
- Typing indicators
- Online/offline status
- Unread count management
- Automatic message marking as read
- Event-driven chat list updates

## Event Handling

### Event Compiler (`components/EventCompiler.vue`)

Centralized event processing system that handles:

- **Online/Offline Events**: User presence updates
- **Typing Events**: Real-time typing indicators
- **Message Events**: New message handling
- **Chat Creation**: New chat notifications

### Event Types

1. **Connection Events**
   - `connect` - Socket connected
   - `disconnect` - Socket disconnected
   - `reconnect` - Socket reconnected

2. **Chat Events**
   - `message` - New message received
   - `typing` - User typing indicator
   - `online` - User came online
   - `offline` - User went offline

3. **Notification Events**
   - `side_notification` - General notifications
   - `unread_count_response` - Unread count updates
   - `chat_unread_count_response` - Chat-specific unread counts

## API Integration

### Socket Events to API Calls

The application uses a hybrid approach combining socket events with REST API calls:

**Socket Events (Real-time):**
- Message notifications
- Typing indicators
- Online/offline status
- Unread count updates

**REST API Calls:**
- Message sending (`POST /api/v1/chat/messages/{chatId}`)
- Marking messages as read (`GET /api/v1/chat/messages/read/{participantId}`)
- Fetching chat list (`GET /api/v1/chat/mine`)
- Fetching messages (`GET /api/v1/chat/messages/{chatId}`)

### Authentication

Socket connections are authenticated using JWT tokens:

```javascript
auth: { token: this.$auth.strategy.token.get() }
```

## Error Handling

### Connection Management

- **Automatic Reconnection**: Up to 10 attempts with exponential backoff
- **Connection State Tracking**: Visual indicators for connection status
- **Graceful Degradation**: Fallback to polling when socket fails

### Error Recovery

- **Retry Logic**: Automatic retry for failed operations
- **State Synchronization**: Server state sync on reconnection
- **User Feedback**: Clear error messages and loading states

### Event Handler Cleanup

```javascript
cleanupSocketListeners() {
  if (!this.socket) return;
  
  // Remove all registered handlers
  this.eventHandlers.forEach((handler, event) => {
    this.socket.off(event, handler);
  });
  this.eventHandlers.clear();
}
```

## Best Practices

### 1. Event Handler Management

- Always clean up event handlers in `beforeDestroy()`
- Use bound methods to maintain context
- Store handlers in a Map for easy cleanup

### 2. Connection State Management

- Check socket connection before emitting events
- Implement fallback mechanisms for offline scenarios
- Provide user feedback for connection issues

### 3. State Synchronization

- Sync local state with server on reconnection
- Handle race conditions in rapid state changes
- Implement optimistic updates with rollback capability

### 4. Performance Optimization

- Debounce typing indicators
- Limit message history loading
- Implement virtual scrolling for large chat lists

### 5. Security Considerations

- Validate all socket event data
- Implement rate limiting for socket events
- Use secure WebSocket connections (WSS) in production

## Configuration Files

### Chat Configuration (`config/chat-config.js`)

```javascript
export default {
  fileUpload: {
    enabled: false,
    maxSize: 10 * 1024 * 1024,
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    fieldNames: ['files', 'attachments', 'fileUrls']
  },
  message: {
    maxLength: 1000,
    enableEmoji: true,
    enableTypingIndicator: true
  },
  realtime: {
    enableSocket: true,
    reconnectAttempts: 5,
    reconnectDelay: 1000
  }
};
```

## Troubleshooting

### Common Issues

1. **Socket Connection Failures**
   - Check authentication token validity
   - Verify server socket configuration
   - Check network connectivity

2. **Event Handler Memory Leaks**
   - Ensure proper cleanup in component destruction
   - Use event handler maps for tracking
   - Remove listeners before adding new ones

3. **State Synchronization Issues**
   - Implement proper reconnection logic
   - Sync state on socket reconnect
   - Handle offline/online transitions

4. **Performance Issues**
   - Limit concurrent socket events
   - Implement debouncing for frequent events
   - Use pagination for large datasets

### Debug Tools

- Browser DevTools Network tab for WebSocket monitoring
- Console logging for socket events
- Vue DevTools for state inspection
- Socket.IO client debugging tools

## Future Enhancements

1. **File Upload Support**
   - Enable file attachments in chat
   - Implement file preview functionality
   - Add file type validation

2. **Advanced Features**
   - Message reactions
   - Message editing/deletion
   - Voice messages
   - Video calls

3. **Performance Improvements**
   - Message pagination
   - Virtual scrolling
   - Message caching
   - Offline support

4. **Security Enhancements**
   - End-to-end encryption
   - Message retention policies
   - Audit logging
   - Rate limiting

This documentation provides a comprehensive guide to the socket implementation in the SpamFolder client application. For specific implementation details, refer to the individual component files mentioned throughout this document.
