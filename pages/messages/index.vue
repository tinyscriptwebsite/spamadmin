<template>
  <div class="messages-page">
    <v-container fluid class="pa-0 ma-0 h-100">
      <v-row class="pa-0 ma-0 h-100">
        <!-- Chat List Sidebar -->
        <v-col cols="4" class="chat-sidebar pa-0">
          <div class="chat-sidebar-header pa-4">
            <div class="d-flex align-center justify-space-between mb-3">
              <v-btn
                v-if="hasUnreadMessages"
                small
                outlined
                color="primary"
                @click="markAllAsRead"
                :loading="markingAllAsRead"
                :disabled="markingAllAsRead"
              >
                <i class="fas fa-check-double mr-1"></i>
                Mark all read
              </v-btn>
            </div>
            <v-text-field
              v-model="search"
              outlined
              dense
              label="Search conversations"
              prepend-inner-icon="mdi-magnify"
              background-color="white"
              class="rounded-lg"
              hide-details
            />
          </div>

          <!-- Chat List -->
          <div class="chat-list-container">
            <loading-card v-if="loading" />
            <div
              v-else-if="myChatsList.length === 0"
              class="empty-state pa-4 text-center"
            >
              <i class="fas fa-comments fa-3x text-muted mb-3"></i>
              <h4 class="text-muted">No conversations yet</h4>
              <p class="text-muted">
                Start a conversation to see messages here
              </p>
            </div>
            <div v-else class="chat-list">
              <div
                v-for="(item, index) in myChatsList"
                :key="`chat_${item._id}_${index}`"
                :class="{
                  'chat-item': true,
                  'chat-item-active': activeChat?._id === item._id,
                  'chat-item-unread': item.unRead > 0,
                  'chat-item-new-message': item.hasNewMessage,
                }"
                @click="selectChat(item)"
              >
                <div class="chat-item-avatar">
                  <img
                    :src="
                      item.participants?.avatar
                        ? `http://api.spamadmin.cloud/files/${item.participants?.avatar}`
                        : '/images/user-placeholder.webp'
                    "
                    :alt="item.participants?.fullName"
                    class="avatar-image"
                  />
                  <div
                    :class="{
                      'status-indicator': true,
                      'status-online': item.participants?.isOnline,
                      'status-offline': !item.participants?.isOnline,
                    }"
                  ></div>
                </div>

                <div class="chat-item-content">
                  <div class="chat-item-header">
                    <h4 class="chat-item-name">
                      {{ item.participants?.fullName }}
                    </h4>
                    <div class="chat-item-meta">
                      <span class="chat-item-time">{{
                        $timeAgo.format(new Date(item.updatedAt))
                      }}</span>
                      <UnreadCountBadge
                        v-if="item.unRead > 0"
                        :chatId="item._id"
                        class="chat-item-badge"
                      />
                    </div>
                  </div>

                  <div class="chat-item-preview">
                    <p class="chat-item-message">
                      <span v-if="item.isTyping" class="typing-indicator">
                        typing...
                      </span>
                      <span v-else>{{
                        item.message?.text || "No messages yet"
                      }}</span>
                    </p>

                    <div class="chat-item-status">
                      <svg
                        v-if="
                          item.message?.creator?._id ===
                          $auth?.user?.data?.uniqueId
                        "
                        width="16"
                        height="12"
                        viewBox="0 0 20 13"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                          fill="#0066FF"
                        />
                        <path
                          v-if="item.message?.hasRead"
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                          fill="#0066FF"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <contact-list @update="afterSelectContact" />
        </v-col>

        <!-- Chat Area -->
        <v-col cols="8" class="chat-area pa-0">
          <div v-if="!activeChat" class="no-chat-selected">
            <div class="text-center pa-8">
              <i class="fas fa-comments fa-4x text-muted mb-4"></i>
              <h3 class="text-muted mb-2">Select a conversation</h3>
              <p class="text-muted">
                Choose a chat from the list to start messaging
              </p>
            </div>
          </div>

          <div v-else class="chat-container">
            <!-- Chat Header -->
            <div class="chat-header pa-4">
              <div class="d-flex align-center justify-space-between">
                <div class="d-flex align-center">
                  <div class="chat-header-avatar mr-3">
                    <img
                      :src="
                        activeChat?.participants?.avatar
                          ? `http://api.spamadmin.cloud/files/${activeChat?.participants?.avatar}`
                          : '/images/user-placeholder.webp'
                      "
                      :alt="activeChat?.participants?.fullName"
                      class="avatar-image"
                    />
                    <div
                      :class="{
                        'status-indicator': true,
                        'status-online': activeChat?.participants?.isOnline,
                        'status-offline': !activeChat?.participants?.isOnline,
                      }"
                    ></div>
                  </div>

                  <div class="chat-header-info">
                    <h4 class="chat-header-name mb-1">
                      {{ activeChat?.participants?.fullName }}
                    </h4>
                    <p class="chat-header-status">
                      <span v-if="activeChat.isTyping" class="typing-indicator">
                        <i class="fas fa-circle"></i>
                        <i class="fas fa-circle"></i>
                        <i class="fas fa-circle"></i>
                        typing...
                      </span>
                      <span v-else>
                        {{
                          activeChat?.participants?.isOnline
                            ? "Online"
                            : "Offline"
                        }}
                      </span>
                    </p>
                  </div>
                </div>

                <div class="chat-header-actions">
                  <chat-header-order-status
                    :key="renderChatHeader"
                    v-if="activeChat?.participants?.activeOrder"
                    :orderId="activeChat?.participants?.activeOrder"
                  />
                  <v-btn
                    icon
                    @click="markChatAsRead"
                    class="ml-2"
                    :disabled="
                      !activeChat?.unRead ||
                      activeChat?.unRead === 0 ||
                      markingAsRead
                    "
                    :loading="markingAsRead"
                    :title="
                      activeChat?.unRead > 0
                        ? 'Mark as read'
                        : 'All messages read'
                    "
                  >
                    <i v-if="!markingAsRead" class="fas fa-check-double"></i>
                  </v-btn>
                </div>
              </div>
            </div>

            <!-- Messages Area -->
            <div class="messages-container">
              <loading-card v-if="messagesLoading" />
              <div v-else class="messages-list" ref="chatBody">
                <div
                  v-if="getMessagesList.length === 0"
                  class="empty-messages text-center pa-8"
                >
                  <i class="fas fa-comment-dots fa-3x text-muted mb-3"></i>
                  <h4 class="text-muted">No messages yet</h4>
                  <p class="text-muted">
                    Start the conversation by sending a message
                  </p>
                </div>

                <div v-else>
                  <div
                    v-for="(group, groupIndex) in getMessagesList"
                    :key="`group_${groupIndex}`"
                    class="message-group"
                  >
                    <div class="message-date-divider">
                      <span class="date-badge">{{
                        formatMessageDate(groupIndex)
                      }}</span>
                    </div>

                    <div
                      v-for="(message, messageIndex) in group"
                      :key="`message_${message._id}_${messageIndex}`"
                      :class="{
                        'message-item': true,
                        'message-sent':
                          message.creator === $auth?.user?.data?.uniqueId,
                        'message-received':
                          message.creator !== $auth?.user?.data?.uniqueId,
                      }"
                    >
                      <div class="message-bubble">
                        <!-- File Attachments -->
                        <div
                          v-if="hasFileAttachments(message)"
                          class="message-attachments"
                        >
                          <MessageAttachment
                            :key="`file_${message._id}_${messageIndex}`"
                            :fileUrl="getFileAttachments(message) || ''"
                          />
                        </div>
                        <!-- Message Text -->
                        <p
                          v-else-if="getMessageText(message)"
                          class="message-text"
                          v-html="convertText(getMessageText(message))"
                        ></p>

                        <div class="message-meta">
                          <span class="message-time">
                            {{ formatMessageTime(message.createdAt) }}
                          </span>
                          <div
                            v-if="
                              message.creator === $auth?.user?.data?.uniqueId
                            "
                            class="message-status"
                          >
                            <svg
                              width="16"
                              height="12"
                              viewBox="0 0 20 13"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                                fill="#0066FF"
                              />
                              <path
                                v-if="message.hasRead"
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                                fill="#0066FF"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Message Input -->
            <chat-footer
              v-if="activeChat && activeChat._id && activeChat.participants"
              :chatInformation="{
                room: activeChat.room,
                chatId: activeChat._id,
                personId: activeChat.participants._id,
              }"
              @update="afterSendMessage"
            />
          </div>
        </v-col>
      </v-row>
    </v-container>

    <event-compiler v-if="socketIsConnected" @update="afterReceivedNewEvent" />
  </div>
</template>

<script>
import UnreadCountBadge from "~/components/UnreadCountBadge.vue";
import MessageAttachment from "~/components/MessageAttachment.vue";
import baseUrl from "~/config";

export default {
  layout: "dashboard",
  components: {
    UnreadCountBadge,
    MessageAttachment,
  },

  beforeCreate() {
    this.$store.commit("page/updateTitle", "Messages");
  },

  head() {
    return {
      title: "Messages",
      script: [],
    };
  },

  data() {
    return {
      renderChatHeader: 1,
      fab: false,
      loading: false,
      messagesLoading: false,
      markingAsRead: false,
      markingAllAsRead: false,
      myChats: [],
      messages: [],
      page: 1,
      limit: 500,
      search: "",
      activeChat: undefined,
      autoLoadChat: undefined,
      currentDay: new Date().toISOString().split("T")[0],
    };
  },

  computed: {
    myChatsList() {
      return this.myChats
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        .filter((item) =>
          item.participants?.fullName
            ?.toLowerCase()
            ?.includes(this.search.toLowerCase())
        );
    },

    socketIsConnected() {
      return (
        this.$store.state.socket.isEnabled &&
        this.$root.socket &&
        this.$root.socket.connected
      );
    },

    getMessagesList() {
      const groupedMessages = this.messages.reduce((groups, message) => {
        const date = this.getFormattedDate(message.createdAt);
        if (!groups[date]) groups[date] = [];
        groups[date].push(message);
        return groups;
      }, {});
      return groupedMessages;
    },

    hasUnreadMessages() {
      return this.myChats.some((chat) => chat.unRead > 0);
    },
  },

  watch: {
    activeChat(newChat) {
      // Clear active chat ID when no chat is selected
      if (!newChat) {
        this.$store.dispatch("chat/setActiveChat", null);
      }
    },

    $route(to, from) {
      // Clear active chat ID when navigating away from messages page
      console.log(`Navigating from ${from.name} to ${to.name}`);
      if (from.name === "messages" && to.name !== "messages") {
        this.$store.dispatch("chat/setActiveChat", null);
      }

      // Handle chat parameter changes on the same page
      if (to.name === "messages" && to.query.chat !== from.query.chat) {
        this.checkUrlForChat();
        if (this.autoLoadChat) {
          // Find and select the chat
          const chat = this.myChats.find((c) => c._id === this.autoLoadChat);
          if (chat) {
            this.selectChat(chat);
            this.autoLoadChat = undefined;
          }
        }
      }
    },
  },

  created() {
    // Check for chat parameter in URL
    this.checkUrlForChat();
    this.getMyChats();

    // Listen for global events to mark messages as read
    this.$nuxt.$on("mark-chat-as-read", this.handleMarkChatAsRead);
    this.$nuxt.$on("mark-specific-chat-as-read", this.markSpecificChatAsRead);
  },

  beforeDestroy() {
    // Clean up event listeners
    this.$nuxt.$off("mark-chat-as-read", this.handleMarkChatAsRead);
    this.$nuxt.$off("mark-specific-chat-as-read", this.markSpecificChatAsRead);

    // Clear active chat ID when leaving the page
    this.$store.dispatch("chat/setActiveChat", null);
  },

  methods: {
    checkUrlForChat() {
      // Check if there's a chat parameter in the URL
      const chatId = this.$route.query.chat;
      if (chatId) {
        console.log(`[Messages] URL contains chat parameter: ${chatId}`);
        this.autoLoadChat = chatId;
      }
    },

    async selectChat(chat) {
      this.activeChat = { ...chat, isTyping: false };
      this.renderChatHeader += 1;
      this.getMessages();

      // Set the active chat ID in the store for notification handling
      this.$store.dispatch("chat/setActiveChat", chat._id);

      // Update URL with chat ID using query parameter format
      this.$router.push(`/messages?chat=${chat._id}`);

      // Clear the new message highlight
      this.$set(chat, "hasNewMessage", false);

      // Mark chat as read when selected
      if (chat.unRead > 0) {
        await this.markChatAsRead();
      }
    },

    async markChatAsRead(forceMark = false) {
      console.log(this.activeChat);
      if (this.activeChat && (this.activeChat.unRead > 0 || forceMark)) {
        this.markingAsRead = true;
        try {
          await this.$store.dispatch("chat/markChatAsRead", {
            chatId: this.activeChat._id,
            participantId: this.activeChat.participants._id,
          });
          // Update the active chat's unread count
          this.activeChat.unRead = 0;

          // Update the chat in the list as well
          const chatIndex = this.myChats.findIndex(
            (c) => c._id === this.activeChat._id
          );
          if (chatIndex !== -1) {
            this.myChats[chatIndex].unRead = 0;
          }

          if (!forceMark) {
            this.$root.Notification.success("Messages marked as read");
          }
        } catch (error) {
          this.$root.Notification.error("Failed to mark messages as read");
        } finally {
          this.markingAsRead = false;
        }
      }
    },

    async markAllAsRead() {
      this.markingAllAsRead = true;
      try {
        const unreadChats = this.myChats.filter((chat) => chat.unRead > 0);

        // Mark each unread chat as read
        for (const chat of unreadChats) {
          try {
            await this.$store.dispatch("chat/markChatAsRead", {
              chatId: chat._id,
              participantId: chat.participants._id,
            });
            chat.unRead = 0;
          } catch (error) {
            console.error(`Failed to mark chat ${chat._id} as read:`, error);
          }
        }

        // Update active chat if it has unread messages
        if (this.activeChat && this.activeChat.unRead > 0) {
          this.activeChat.unRead = 0;
        }

        this.$root.Notification.success("All messages marked as read");
      } catch (error) {
        this.$root.Notification.error("Failed to mark all messages as read");
      } finally {
        this.markingAllAsRead = false;
      }
    },

    handleMarkChatAsRead(chatId) {
      // Find the chat and mark it as read
      const chat = this.myChats.find((c) => c._id === chatId);
      if (chat && chat.unRead > 0) {
        this.selectChat(chat);
      }
    },

    // Method to mark a specific chat as read without selecting it
    async markSpecificChatAsRead(chatId) {
      const chat = this.myChats.find((c) => c._id === chatId);
      if (chat && chat.unRead > 0) {
        try {
          await this.$store.dispatch("chat/markChatAsRead", {
            chatId: chat._id,
            participantId: chat.participants._id,
          });
          chat.unRead = 0;

          // Update active chat if it's the same
          if (this.activeChat && this.activeChat._id === chatId) {
            this.activeChat.unRead = 0;
          }
        } catch (error) {
          console.error("Failed to mark specific chat as read:", error);
        }
      }
    },

    formatMessageDate(dateString) {
      if (dateString === "Today") return "Today";
      const date = new Date(dateString);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      if (date.toDateString() === today.toDateString()) {
        return "Today";
      } else if (date.toDateString() === yesterday.toDateString()) {
        return "Yesterday";
      } else {
        return date.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      }
    },

    formatMessageTime(timestamp) {
      return new Date(timestamp).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    },

    scrollToBottom() {
      this.$nextTick(() => {
        const chatBody = this.$refs.chatBody;
        if (chatBody) {
          chatBody.scrollTop = chatBody.scrollHeight;
        }
      });
    },

    afterReceivedNewEvent(event) {
      if (this.activeChat) {
        switch (event.type) {
          case "online":
            if (event.data._id === this.activeChat?.participants?._id)
              this.activeChat.participants.isLive = true;
            break;
          case "offline":
            if (event.data._id === this.activeChat?.participants?._id)
              this.activeChat.participants.isLive = false;
            break;
          case "typing":
            if (event.data._id === this.activeChat?.participants?._id) {
              this.activeChat.isTyping = true;
              setTimeout(() => {
                this.activeChat.isTyping = false;
              }, 2000);
            }
            break;
          case "message":
            if (event.data.chat === this.activeChat._id) {
              this.messages.push({ ...event.data, createdAt: new Date() });
              this.scrollToBottom();

              // Automatically mark message as read when chat is active
              // Use forceMark=true to ensure API call happens even if unRead count is 0
              this.markChatAsRead(true);
            } else {
              // Message for a different chat while an active chat is open
              this.myChats.forEach((item) => {
                if (event.data.chat === item._id) {
                  // Update last message preview
                  this.$set(item, "message", {
                    ...event.data,
                    createdAt: new Date(),
                  });
                  // Increment unread count and global store
                  this.$set(item, "unRead", (item.unRead || 0) + 1);
                  this.$store.dispatch("chat/incrementUnreadCount", item._id);
                  // Visual highlight for new message
                  this.$set(item, "hasNewMessage", true);
                  setTimeout(() => {
                    if (item.hasNewMessage)
                      this.$set(item, "hasNewMessage", false);
                  }, 3000);
                }
              });
            }
            break;
        }
      } else {
        if (event.type === "create_chat") this.getMyChats();
        switch (event.type) {
          case "online":
            this.myChats.forEach((chat) => {
              if (chat?.participants?._id === event.data._id)
                chat.participants.isOnline = true;
            });
            break;
          case "offline":
            this.myChats.forEach((chat) => {
              if (chat?.participants?._id === event.data._id)
                chat.participants.isOnline = false;
            });
            break;
          case "typing":
            this.myChats.forEach((chat) => {
              if (chat?.participants?._id === event.data._id) {
                chat.isTyping = true;
                setTimeout(() => {
                  chat.isTyping = false;
                }, 2000);
              }
            });
            break;
          case "message":
            this.myChats.forEach((item) => {
              if (event.data.chat === item._id) {
                item.message = { ...event.data, createdAt: new Date() };
                // Update unread count if not in active chat
                if (this.activeChat?._id !== item._id) {
                  item.unRead = (item.unRead || 0) + 1;
                  this.$store.dispatch("chat/incrementUnreadCount", item._id);

                  // Add visual feedback for new message - use $set for reactivity
                  console.log(
                    `[Messages] Adding highlight to chat ${item._id} - hasNewMessage: true`
                  );
                  this.$set(item, "hasNewMessage", true);

                  // Remove the highlight after 3 seconds
                  setTimeout(() => {
                    if (item.hasNewMessage) {
                      console.log(
                        `[Messages] Removing highlight from chat ${item._id} - hasNewMessage: false`
                      );
                      this.$set(item, "hasNewMessage", false);
                    }
                  }, 3000);
                }
              }
            });
            break;
        }
      }
    },

    afterSelectContact(contact) {
      this.autoLoadChat = contact.chatId;
      this.getMyChats();
    },

    afterSendMessage(messageDocument) {
      this.messages.push(messageDocument);
      this.scrollToBottom();
    },

    getFormattedDate(timestamp) {
      const date = new Date(timestamp);
      let d = date.toISOString().split("T")[0];
      if (d === this.currentDay) return "Today";
      return date.toISOString().split("T")[0];
    },

    convertText(text) {
      return text.replace(/(?:\r\n|\r|\n)/g, "<br />");
    },

    hasFileAttachments(message) {
      // Check for file attachments in various possible fields
      if (!message.text) return false;
      return (
        message.text.endsWith(".png") ||
        message.text.endsWith(".jpg") ||
        message.text.endsWith(".jpeg") ||
        message.text.endsWith(".gif")
      );
    },

    getFileAttachments(message) {
      if (
        message.text.endsWith(".png") ||
        message.text.endsWith(".jpg") ||
        message.text.endsWith(".jpeg") ||
        message.text.endsWith(".gif")
      ) {
        return `${baseUrl}/files/${message.text}`;
      }
      return "";
    },

    getMessageText(message) {
      if (
        !message.text ||
        message.text === "" ||
        message.text.endsWith(".png") ||
        message.text.endsWith(".jpg") ||
        message.text.endsWith(".jpeg") ||
        message.text.endsWith(".gif")
      ) {
        return "";
      }

      // Remove file references if they were embedded in text
      let text = message.text;
      if (text.includes("[File:")) {
        text = text.replace(/\[File: [^\]]+\]/g, "").trim();
      }

      return text;
    },

    getMessages() {
      this.messagesLoading = true;
      this.$axios({
        url: `/api/v1/chat/messages/${this.activeChat?._id}?fields=-room,-__v,-updatedAt&sort=createdAt&limit=500`,
        method: "get",
      })
        .then((response) => {
          this.messagesLoading = false;
          if (response.data.status) {
            this.messages = response.data.data;
            this.scrollToBottom();
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.messagesLoading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },

    getMyChats() {
      this.myChats = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/chat/mine`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.myChats = response.data.data;
            if (this.autoLoadChat) {
              this.myChats.forEach((chat) => {
                if (chat._id === this.autoLoadChat) {
                  this.selectChat(chat);
                }
              });
              this.autoLoadChat = undefined;
            }
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>

<style scoped>
.messages-page {
  height: 100vh;
  background-color: #f8f9fa;
}

.h-100 {
  height: 100%;
}

/* Chat Sidebar */
.chat-sidebar {
  background-color: white;
  border-right: 1px solid #e9ecef;
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.chat-sidebar-header {
  border-bottom: 1px solid #e9ecef;
  background-color: white;
}

.header-badge {
  position: relative;
  top: 0;
  right: 0;
}

.chat-list-container {
  flex: 1;
  overflow-y: auto;
}

.empty-state {
  color: #6c757d;
}

/* Chat List */
.chat-list {
  padding: 0;
}

.chat-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f8f9fa;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.chat-item:hover {
  background-color: #f8f9fa;
}

.chat-item-active {
  background-color: #e3f2fd;
  border-left: 4px solid #2196f3;
}

.chat-item-unread {
  background-color: #fff3cd;
  border-left: 4px solid #ffc107;
}

.chat-item.chat-item-new-message {
  background-color: #e3f2fd !important;
  border-left: 4px solid #2196f3 !important;
  animation: newMessagePulse 0.5s ease-in-out;
  position: relative;
}

.new-message-indicator {
  background-color: #2196f3;
  color: white;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 10px;
  margin-left: 8px;
  animation: blink 1s infinite;
}

.chat-item-avatar {
  position: relative;
  margin-right: 12px;
}

.avatar-image {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.status-indicator {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid white;
}

.status-online {
  background-color: #28a745;
}

.status-offline {
  background-color: #6c757d;
}

.chat-item-content {
  flex: 1;
  min-width: 0;
}

.chat-item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
}

.chat-item-name {
  font-size: 16px;
  font-weight: 600;
  color: #212529;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-item-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.chat-item-time {
  font-size: 12px;
  color: #6c757d;
  white-space: nowrap;
}

.chat-item-badge {
  position: static;
}

.chat-item-preview {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.chat-item-message {
  font-size: 14px;
  color: #6c757d;
  margin: 0;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.typing-indicator {
  color: #2196f3;
  font-style: italic;
}

.typing-indicator i {
  animation: typing 1.4s infinite;
  margin-right: 2px;
}

.typing-indicator i:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-indicator i:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing {
  0%,
  60%,
  100% {
    opacity: 0.3;
  }
  30% {
    opacity: 1;
  }
}

@keyframes newMessagePulse {
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(33, 150, 243, 0.4);
  }
  50% {
    transform: scale(1.02);
    box-shadow: 0 0 0 8px rgba(33, 150, 243, 0.1);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(33, 150, 243, 0);
  }
}

@keyframes blink {
  0%,
  50% {
    opacity: 1;
  }
  51%,
  100% {
    opacity: 0.3;
  }
}

.chat-item-status {
  margin-left: 8px;
}

/* Chat Area */
.chat-area {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.no-chat-selected {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: white;
}

.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: white;
}

/* Chat Header */
.chat-header {
  border-bottom: 1px solid #e9ecef;
  background-color: white;
}

.chat-header-avatar {
  position: relative;
}

.chat-header-name {
  font-size: 18px;
  font-weight: 600;
  color: #212529;
  margin: 0;
}

.chat-header-status {
  font-size: 14px;
  color: #6c757d;
  margin: 0;
}

.chat-header-actions {
  display: flex;
  align-items: center;
}

/* Messages Container */
.messages-container {
  flex: 1;
  overflow: hidden;
  position: relative;
}

.messages-list {
  height: 100%;
  overflow-y: auto;
  width: 100%;
  padding: 16px;
}

.empty-messages {
  color: #6c757d;
}

/* Message Groups */
.message-group {
  margin-bottom: 24px;
}

.message-date-divider {
  text-align: center;
  margin: 16px 0;
}

.date-badge {
  background-color: #e9ecef;
  color: #6c757d;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

/* Message Items */
.message-item {
  margin-bottom: 8px;
  display: flex;
}

.message-sent {
  justify-content: flex-end;
}

.message-received {
  justify-content: flex-start;
}

.message-bubble {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 18px;
  position: relative;
}

.message-sent .message-bubble {
  background-color: #2196f3;
  color: white;
  border-bottom-right-radius: 4px;
}

.message-received .message-bubble {
  background-color: #f8f9fa;
  color: #212529;
  border-bottom-left-radius: 4px;
}

.message-text {
  margin: 0 0 8px 0;
  line-height: 1.4;
  word-wrap: break-word;
}

.message-attachments {
  margin-bottom: 8px;
}

.message-meta {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  margin-top: 4px;
}

.message-time {
  font-size: 11px;
  opacity: 0.7;
}

.message-status {
  display: flex;
  align-items: center;
}

/* Responsive Design */
@media (max-width: 768px) {
  .chat-sidebar {
    position: absolute;
    z-index: 1000;
    width: 100%;
    height: 100%;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .chat-sidebar.show {
    transform: translateX(0);
  }

  .chat-area {
    width: 100%;
  }
}

/* Scrollbar Styling */
.messages-list::-webkit-scrollbar,
.chat-list-container::-webkit-scrollbar {
  width: 6px;
}

.messages-list::-webkit-scrollbar-track,
.chat-list-container::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.messages-list::-webkit-scrollbar-thumb,
.chat-list-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.messages-list::-webkit-scrollbar-thumb:hover,
.chat-list-container::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
