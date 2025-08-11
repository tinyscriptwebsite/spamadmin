<template>
  <v-container fluid class="pa-0 ma-0">
    <v-row class="pa-0 ma-0">
      <v-col cols="4" class="grey lighten-5">
        <v-text-field
          v-model="search"
          outlined
          label="search"
          background-color="white"
          class="rounded-lg mt-5"
          dense
        />
        <loading-card v-if="loading" />
        <div v-else style="min-height: 75vh !important; overflow: auto">
          <v-card-subtitle v-if="myChatsList.length === 0"
            >There is no item to show</v-card-subtitle
          >
          <a
            v-for="(item, index) in myChatsList"
            :key="`item_${item._id}_${index}`"
            :class="{
              'mls-item grey lighten-3 rounded-xl my-2': true,
              online: item.participants?.isLive ? true : false,
              offline: !item.participants?.isLive ? true : false,
            }"
            @click="
              activeChat = { ...item, isTyping: false };
              renderChatHeader += 1;
              getMessages();
            "
          >
            <div class="mls-item-dp-holder">
              <img
                :src="
                  item.participants?.avatar
                    ? `http://api.spamadmin.cloud/files/${item.participants?.avatar}`
                    : '/images/user-placeholder.webp'
                "
                width="48"
                height="48"
                :alt="item.participants?.fullName"
                class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
              />
            </div>
            <div class="mls-item-cntnt-holder">
              <div class="mls-item-cntnt-header">
                <div class="mlsich-left">
                  <p class="mls-username">
                    {{ item.participants?.fullName }}
                    {{ item.isTyping ? "typing..." : "" }}
                  </p>
                </div>
                <div class="mlsich-right">
                  <p class="mls-datetime">
                    {{ $timeAgo.format(new Date(item.updatedAt)) }}
                  </p>
                </div>
              </div>
              <div class="mls-item-cntnt-footer mt-2">
                <div class="mlsicf-left">
                  <p class="mls-text-1">
                    {{ item.message?.text }}
                  </p>
                </div>

                <div
                  class="mlsicf-right"
                  v-if="
                    item.message?.creator?._id === $auth?.user?.data?.uniqueId
                  "
                >
                  <svg
                    width="20"
                    height="13"
                    viewBox="0 0 20 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="d-table ms-auto"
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
                <div v-else>
                  {{ item.unRead }}
                </div>
              </div>
            </div>
          </a>
        </div>
        <contact-list @update="afterSelectContact" />
      </v-col>
      <v-col cols="8" v-if="activeChat" class="pa-0 ma-0">
        <div class="d-flex align-center justify-space-between pa-2">
          <div class="mcph-left">
            <div class="mcph-dp-holder">
              <img
                :src="
                  activeChat?.participants?.avatar
                    ? `http://api.spamadmin.cloud/files/${activeChat?.participants?.avatar}`
                    : '/images/user-placeholder.webp'
                "
                :alt="activeChat?.participants?.fullName"
                width="40"
                height="40"
                class="object-fit-cover w-100 h-100"
              />
            </div>
            <div class="mcph-userinfo-holder">
              <p class="mcph-username">
                {{ activeChat?.participants?.fullName }}
              </p>
              <p class="mcph-userstatus">
                {{
                  activeChat.isTyping
                    ? "typing ..."
                    : activeChat?.participants?.isLive
                    ? "Online"
                    : "Offline"
                }}
              </p>
            </div>
          </div>
          <chat-header-order-status
            :key="renderChatHeader"
            v-if="activeChat?.participants?.activeOrder"
            :orderId="activeChat?.participants?.activeOrder"
          />
        </div>

        <div
          style="
            max-height: 75vh !important;
            min-height: 75vh !important;
            overflow: auto;
          "
          v-if="messagesLoading"
        >
          <loading-card />
        </div>

        <div
          v-else
          class="messages-chat-popup-body px-5 py-2"
          style="
            max-height: 75vh !important;
            min-height: 75vh !important;
            overflow: auto;
          "
          ref="chatBody"
        >
          <v-card-subtitle v-if="getMessagesList.length === 0"
            >There is no item to show</v-card-subtitle
          >
          <div
            v-for="(group, groupIndex) in getMessagesList"
            :key="`group_${group}_${groupIndex}`"
          >
            <span
              class="badge text-bg-light fw-semibold mx-auto my-2 d-table"
              >{{ groupIndex }}</span
            >
            <div
              v-for="(message, messageIndex) in group"
              :key="`message_${message._id}_${messageIndex}`"
            >
              <!-- {{ !message.hasRead && message.creator !== $auth?.user?.data?.uniqueId }} -->
              <!-- <make-message-as-read
                v-if="!message.hasRead && message.creator !== $auth?.user?.data?.uniqueId"
                :id="message.creator"
              /> -->
              <div
                :class="{
                  'chat-conv-item': true,
                  'chat-conv-item-sent':
                    message.creator === $auth?.user?.data?.uniqueId,
                }"
              >
                <p
                  v-html="convertText(message.text)"
                  class="text-break"
                  style="max-width: 20rem"
                ></p>
                <p class="chat-conv-datetime">
                  {{
                    new Date(message.createdAt).toLocaleTimeString("ca", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hourCycle: "h24",
                    })
                  }}
                  <svg
                    width="20"
                    height="13"
                    v-if="message.creator === $auth?.user?.data?.uniqueId"
                    viewBox="0 0 20 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="ms-1"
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
                </p>
              </div>
            </div>
          </div>
        </div>

        <chat-footer
          :chatInformation="{
            room: activeChat.room,
            chatId: activeChat._id,
            personId: activeChat.participants._id,
          }"
          @update="afterSendMessage"
        />
      </v-col>
    </v-row>
    <event-compiler v-if="socketIsConnected" @update="afterReceivedNewEvent" />
  </v-container>
</template>

<script>
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Messages");
  },
  head() {
    return {
      title: "Messages",
      script: [],
      // renderEventCompiler :false,
    };
  },
  data() {
    return {
      renderChatHeader: 1,
      fab: false,
      loading: false,
      messagesLoading: false,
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
      return this.myChats.filter((item) =>
        item.participants?.fullName
          ?.toLowerCase()
          ?.includes(this.search.toLowerCase())
      );
    },
    socketIsConnected() {
      return this.$store.state.socket.isEnabled;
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
  },
  created() {
    this.getMyChats();
  },
  methods: {
    scrollToBottom() {
      const chatBody = this.$refs.chatBody;
      if (chatBody) {
        chatBody.scrollTop = chatBody.scrollHeight;
      }
    },
    afterReceivedNewEvent(event) {
      if (this.activeChat)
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
              setTimeout(() => {
                this.scrollToBottom();
              }, 200);
            }
            break;
        }
      else {
        if (event.type === "create_chat") this.getMyChats();
        switch (event.type) {
          case "online":
            this.myChats.map((chat) => {
              if (chat?.participants?._id === event.data._id)
                chat.participants.isLive = true;
            });
            break;
          case "offline":
            this.myChats.map((chat) => {
              if (chat?.participants?._id === event.data._id)
                chat.participants.isLive = false;
            });
            break;
          case "typing":
            this.myChats.map((chat) => {
              if (chat?.participants?._id === event.data._id) {
                chat.isTyping = true;
                setTimeout(() => {
                  chat.isTyping = false;
                }, 2000);
              }
            });
            break;

          case "message":
            this.myChats.map((item) => {
              if (event.data.chat === item._id) {
                item.message = { ...event.data, createdAt: new Date() };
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
    getMessages() {
      this.messagesLoading = true;
      this.$axios({
        url: `/api/v1/chat/messages/${this.activeChat?._id}?fields=-room,-__v,-updatedAt&sort=createdAt`,
        method: "get",
      })
        .then((response) => {
          this.messagesLoading = false;
          if (response.data.status) {
            this.messages = response.data.data;
            setTimeout(() => {
              this.scrollToBottom();
            }, 200);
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
              this.myChats.map((chat) => {
                if (chat._id === this.autoLoadChat) {
                  this.activeChat = { ...chat, isTyping: false };
                  this.renderChatHeader += 1;
                  this.getMessages();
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

<style></style>
