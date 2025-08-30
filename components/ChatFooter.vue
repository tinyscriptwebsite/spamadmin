<template>
  <div class="chat-footer">
    <div class="chat-input-container">
      <!-- Emoji Picker -->
      <v-btn
        icon
        class="chat-action-btn"
        @click="toggleEmojiPicker"
        :color="showEmojiPicker ? 'primary' : 'grey'"
      >
        <i class="fas fa-smile"></i>
      </v-btn>

      <!-- File Attachment -->
      <v-btn
        v-if="false"
        icon
        class="chat-action-btn"
        @click="triggerFileUpload"
      >
        <i class="fas fa-paperclip"></i>
      </v-btn>

      <!-- Hidden file input -->
      <input
        ref="fileInput"
        type="file"
        multiple
        accept="image/*,.pdf,.doc,.docx,.txt"
        style="display: none"
        @change="handleFileUpload"
      />

      <!-- Message Input -->
      <div class="message-input-wrapper">
        <textarea
          v-model="text"
          class="message-input"
          placeholder="Type a message..."
          rows="1"
          @keydown.enter.prevent="handleEnterKey"
          @input="autoResize"
          ref="messageInput"
        ></textarea>

        <!-- Emoji Picker -->
        <div v-if="showEmojiPicker" class="emoji-picker">
          <div class="emoji-picker-header">
            <span>Emojis</span>
            <v-btn icon small @click="showEmojiPicker = false">
              <i class="fas fa-times"></i>
            </v-btn>
          </div>
          <div class="emoji-grid">
            <span
              v-for="emoji in commonEmojis"
              :key="emoji"
              class="emoji-item"
              @click="insertEmoji(emoji)"
            >
              {{ emoji }}
            </span>
          </div>
        </div>
      </div>

      <!-- Send Button -->
      <v-btn
        :disabled="!canSendMessage"
        :loading="loading"
        fab
        small
        color="primary"
        class="send-btn"
        @click="sendMessage"
      >
        <i v-if="!loading" class="fas fa-paper-plane"></i>
        <v-progress-circular
          v-else
          indeterminate
          size="20"
          color="white"
        ></v-progress-circular>
      </v-btn>
    </div>

    <!-- File Preview -->
    <div v-if="attachedFiles.length > 0" class="file-preview">
      <div
        v-for="(file, index) in attachedFiles"
        :key="index"
        class="file-preview-item"
      >
        <div class="file-info">
          <i class="fas fa-file"></i>
          <span class="file-name">{{ file.name }}</span>
          <span class="file-size">{{ formatFileSize(file.size) }}</span>
        </div>
        <v-btn icon small @click="removeFile(index)">
          <i class="fas fa-times"></i>
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    chatInformation: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  watch: {
    chatInformation: {
      handler(newVal) {
        console.log("ChatFooter received chat information:", newVal);
      },
      immediate: true,
    },
  },

  data() {
    return {
      loading: false,
      text: "",
      showEmojiPicker: false,
      attachedFiles: [],
      commonEmojis: [
        "😀",
        "😃",
        "😄",
        "😁",
        "😆",
        "😅",
        "😂",
        "🤣",
        "😊",
        "😇",
        "🙂",
        "🙃",
        "😉",
        "😌",
        "😍",
        "🥰",
        "😘",
        "😗",
        "😙",
        "😚",
        "😋",
        "😛",
        "😝",
        "😜",
        "🤪",
        "🤨",
        "🧐",
        "🤓",
        "😎",
        "🤩",
        "🥳",
        "😏",
        "😒",
        "😞",
        "😔",
        "😟",
        "😕",
        "🙁",
        "☹️",
        "😣",
        "😖",
        "😫",
        "😩",
        "🥺",
        "😢",
        "😭",
        "😤",
        "😠",
        "😡",
        "🤬",
        "👍",
        "👎",
        "👌",
        "✌️",
        "🤞",
        "🤟",
        "🤘",
        "🤙",
        "👈",
        "👉",
        "👆",
        "🖕",
        "👇",
        "☝️",
        "👋",
        "🤚",
        "🖐️",
        "✋",
        "🖖",
        "👌",
        "❤️",
        "🧡",
        "💛",
        "💚",
        "💙",
        "💜",
        "🖤",
        "🤍",
        "🤎",
        "💔",
        "❣️",
        "💕",
        "💞",
        "💓",
        "💗",
        "💖",
        "💘",
        "💝",
        "💟",
      ],
    };
  },

  computed: {
    canSendMessage() {
      const canSend = this.text.trim().length > 0;
      console.log("canSendMessage check:", {
        text: this.text,
        trimmedLength: this.text.trim().length,
        canSend: canSend,
      });
      return canSend;
    },
  },

  watch: {
    text(newVal) {
      if (newVal.trim().length > 0) {
        this.sendTypingEvent();
      }
    },
  },

  methods: {
    supportsFileField(fieldName) {
      // For now, disable file uploads to avoid backend errors
      return false;
    },

    toggleEmojiPicker() {
      this.showEmojiPicker = !this.showEmojiPicker;
    },

    insertEmoji(emoji) {
      this.text += emoji;
      this.$nextTick(() => {
        this.autoResize();
        this.$refs.messageInput.focus();
      });
    },

    triggerFileUpload() {
      this.$refs.fileInput.click();
    },

    handleFileUpload(event) {
      const files = Array.from(event.target.files);
      files.forEach((file) => {
        if (this.validateFile(file)) {
          this.attachedFiles.push(file);
        }
      });
      event.target.value = ""; // Reset input
    },

    validateFile(file) {
      const maxSize = 10 * 1024 * 1024; // 10MB
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ];

      if (file.size > maxSize) {
        this.$root.Notification.error("File size must be less than 10MB");
        return false;
      }

      if (!allowedTypes.includes(file.type)) {
        this.$root.Notification.error("File type not supported");
        return false;
      }

      return true;
    },

    removeFile(index) {
      this.attachedFiles.splice(index, 1);
    },

    formatFileSize(bytes) {
      if (bytes === 0) return "0 Bytes";
      const k = 1024;
      const sizes = ["Bytes", "KB", "MB", "GB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    },

    autoResize() {
      const textarea = this.$refs.messageInput;
      if (textarea) {
        textarea.style.height = "auto";
        textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
      }
    },

    handleEnterKey(event) {
      if (event.shiftKey) {
        // Allow new line with Shift+Enter
        return;
      }
      // Send message with Enter
      this.sendMessage();
    },

    sendTypingEvent() {
      if (this.$root.socket && this.$root.socket.connected) {
        this.$root.socket.emit(
          "typing",
          JSON.stringify({
            room: this.chatInformation.room,
          })
        );
      }
    },

    async sendMessage() {
      if (!this.canSendMessage) return;

      // Validate chat information
      if (!this.chatInformation.chatId) {
        console.error("No chat ID provided");
        this.$root.Notification.error("No chat selected");
        return;
      }

      console.log("Sending message:", {
        text: this.text.trim(),
        chatInfo: this.chatInformation,
        socketConnected: this.$root.socket?.connected,
      });

      this.loading = true;

      try {
        // Send message with only text
        const messageData = {
          text: this.text.trim(),
        };

        console.log(
          "Making API request to:",
          `/api/v1/chat/messages/${this.chatInformation.chatId}`
        );

        const response = await this.$axios({
          url: `/api/v1/chat/messages/${this.chatInformation.chatId}`,
          method: "post",
          data: messageData,
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response.data.status) {
          console.log("Message sent successfully:", response.data.data);
          this.$emit("update", response.data.data);

          // Send socket event
          console.log(
            "Sending socket message event",
            this.$root.socket,
            this.$root.socket.connected
          );
          if (this.$root.socket && this.$root.socket.connected) {
            console.log("Emitting socket message event");
            this.$root.socket.emit(
              "message",
              JSON.stringify({
                to: this.chatInformation.personId,
                room: this.chatInformation.room,
                chat: this.chatInformation.chatId,
                text: this.text.trim(),
              })
            );
          } else {
            console.warn("Socket not connected, cannot emit message event");
          }

          // Reset form
          this.text = "";
          this.attachedFiles = [];
          this.showEmojiPicker = false;
          this.autoResize();
        } else if (response.data.message) {
          console.error("API returned error:", response.data.message);
          this.$root.Notification.error(response.data.message);
        }
      } catch (error) {
        console.error("Error sending message:", error);
        this.$root.Notification.error(
          error?.response?.data?.message || "Failed to send message"
        );
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.chat-footer {
  border-top: 1px solid #e9ecef;
  background-color: white;
  padding: 16px;
}

.chat-input-container {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  position: relative;
}

.chat-action-btn {
  flex-shrink: 0;
  margin-bottom: 4px;
}

.message-input-wrapper {
  flex: 1;
  position: relative;
}

.message-input {
  width: 100%;
  min-height: 40px;
  max-height: 120px;
  padding: 12px 16px;
  border: 1px solid #e9ecef;
  border-radius: 20px;
  resize: none;
  outline: none;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;
  background-color: #f8f9fa;
  transition: all 0.3s ease;
}

.message-input:focus {
  border-color: #2196f3;
  background-color: white;
  box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.1);
}

.message-input::placeholder {
  color: #6c757d;
}

.send-btn {
  flex-shrink: 0;
  margin-bottom: 4px;
}

/* Emoji Picker */
.emoji-picker {
  position: absolute;
  bottom: 100%;
  left: 0;
  background-color: white;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  width: 300px;
  max-height: 200px;
  overflow-y: auto;
}

.emoji-picker-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-bottom: 1px solid #e9ecef;
  font-size: 14px;
  font-weight: 500;
}

.emoji-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
  padding: 8px;
}

.emoji-item {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 18px;
  transition: background-color 0.2s ease;
}

.emoji-item:hover {
  background-color: #f8f9fa;
}

/* File Preview */
.file-preview {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #e9ecef;
}

.file-preview-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background-color: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 8px;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.file-info i {
  color: #6c757d;
  font-size: 16px;
}

.file-name {
  font-size: 14px;
  color: #212529;
  font-weight: 500;
}

.file-size {
  font-size: 12px;
  color: #6c757d;
}

/* Responsive Design */
@media (max-width: 768px) {
  .chat-footer {
    padding: 12px;
  }

  .emoji-picker {
    width: 280px;
  }

  .emoji-grid {
    grid-template-columns: repeat(6, 1fr);
  }
}

/* Scrollbar for emoji picker */
.emoji-picker::-webkit-scrollbar {
  width: 4px;
}

.emoji-picker::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.emoji-picker::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 2px;
}

.emoji-picker::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
