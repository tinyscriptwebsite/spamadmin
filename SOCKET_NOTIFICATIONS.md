# Socket Notification System

This document explains how the socket-based notification system works in the SpamFolder client application.

## Overview

The `SideNotification` component automatically listens to socket events and displays toast notifications to users. It's integrated into both the dashboard and sign-in layouts to provide real-time notifications across the application.

## How It Works

### 1. Automatic Setup
The component is automatically included in the main layouts:
- `layouts/dashboard.vue` - For authenticated users
- `layouts/sing.vue` - For sign-in pages

### 2. Socket Event Listening
The component listens to various socket events and automatically shows appropriate notifications:

#### Standard Notification Events
- `notification` - Generic notifications
- `order_notification` - Order-related notifications
- `delivery_notification` - Delivery-related notifications
- `chat_notification` - Chat-related notifications
- `system_notification` - System notifications
- `error_notification` - Error notifications
- `success_notification` - Success notifications
- `warning_notification` - Warning notifications
- `info_notification` - Information notifications

#### Existing Socket Events (from codebase)
- `update_notification_list` - Notification list updates
- `order` - Order status updates
- `message` - New chat messages
- `typing` - Typing indicators (logged only, no notification)
- `online` - User online status
- `offline` - User offline status
- `create_chat` - New chat creation

#### Connection Events
- `connect` - Socket connected
- `disconnect` - Socket disconnected
- `connect_error` - Connection errors

## Usage

### For Backend Developers

To send notifications from the backend, emit socket events with the following structure:

```javascript
// Generic notification
socket.emit('notification', {
  type: 'success|error|warning|info',
  message: 'Your notification message',
  title: 'Optional title',
  timeout: 5000 // Optional timeout in milliseconds
});

// Order notification
socket.emit('order_notification', {
  message: 'Order status updated',
  orderId: '12345',
  status: 'DELIVERED',
  timeout: 3000
});

// Chat notification
socket.emit('chat_notification', {
  message: 'New message received',
  sender: 'John Doe',
  timeout: 4000
});
```

### For Frontend Developers

The component works automatically once included in layouts. However, you can also manually trigger notifications using the global notification system:

```javascript
// In any Vue component
this.$root.Notification.success('Success message');
this.$root.Notification.error('Error message');
this.$root.Notification.info('Info message');
```

## Configuration

### Timeout Settings
The component uses a default timeout of 5000ms (5 seconds) for notifications. This can be customized by:

1. Setting the `timeout` property in the socket event data
2. Modifying the `notificationTimeout` data property in the component

### Notification Types
The component maps notification types to the existing notification system:
- `success` → Green notification
- `error` → Red notification  
- `warning` → Blue notification (using info style)
- `info` → Blue notification

## Event Data Structure

### Generic Notification
```javascript
{
  type: 'success|error|warning|info',
  message: 'Notification message',
  title: 'Optional title',
  timeout: 5000
}
```

### Order Notification
```javascript
{
  message: 'Order update message',
  orderId: '12345',
  status: 'DELIVERED',
  timeout: 3000
}
```

### Chat Notification
```javascript
{
  message: 'Chat message',
  sender: 'User name',
  timeout: 4000
}
```

### Message Event (JSON string)
```javascript
{
  text: 'Message content',
  sender: 'Sender name',
  chat: 'chatId'
}
```

## Error Handling

The component includes robust error handling:
- Graceful fallbacks for missing notification system
- JSON parsing error handling for message events
- Socket connection error notifications
- Automatic cleanup of event listeners

## Debugging

The component logs all notifications to the console with the format:
```
[SideNotification] SUCCESS: Connected to server
[SideNotification] INFO: New message received
[SideNotification] ERROR: Connection error: Network error
```

## Best Practices

1. **Use appropriate notification types** - Don't use error notifications for informational messages
2. **Keep messages concise** - Long messages may not display well in toast notifications
3. **Set reasonable timeouts** - 3-5 seconds is usually appropriate
4. **Handle connection states** - The component automatically handles socket connection/disconnection
5. **Clean up properly** - The component automatically cleans up event listeners on destruction

## Integration with Existing Code

The component is designed to work alongside existing socket event handlers in the codebase. It doesn't interfere with existing functionality but adds notification capabilities to socket events that previously had none.
