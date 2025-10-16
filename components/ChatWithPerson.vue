<template>
  <div>
    <img
      v-if="showingStyle === 'icon'"
      title="Chat with Driver"
      @click="drawer = true"
      :loading="loading"
      src="/images/chat-icon.svg"
      alt="complaint"
      width="16"
      height="16"
      class="mw-100 h-auto"
    />
    <v-btn
      v-else
      :loading="loading"
      style="border: 1px solid black !important"
      color="transparent"
      class="border-black border black--text rounded-lg me-1 py-5"
      depressed
      @click="drawer = true"
      title="Chat with Driver"
    >
      <img
        src="/images/chat-icon.svg"
        alt="complaint"
        width="20"
        height="19"
        class="mw-100 h-auto"
      />
    </v-btn>
    <v-navigation-drawer
      :hide-overlay="false"
      v-model="drawer"
      fixed
      right
      width="390"
      app
    >
      <div
        class="chat-slider active"
        :style="orderInformation ? 'left: 0' : 'right: 0'"
      >
        <div v-if="chatInformation" class="chat-slider-header">
          <div class="d-flex align-center justify-start">
            <div class="chat-p-dp-holder">
              <img
                v-if="chatInformation?.personInformation?.avatar"
                :src="`http://api.spamadmin.cloud/files/${chatInformation?.personInformation?.avatar}`"
                :alt="chatInformation?.personInformation?.fullName"
                width="40"
                height="40"
              />
              <img
                v-else
                src="/images/user-placeholder.webp"
                :alt="chatInformation?.personInformation?.fullName"
                width="40"
                height="40"
              />
            </div>
            <div class="d-flex align-start px-1 flex-column justify-end">
              <p class="font-weight-bold white--text">
                {{
                  chatInformation?.personInformation?.fullName +
                  " " +
                  chatInformation?.personInformation?.lastName
                }}
              </p>
              <p class="white--text text-left">{{ personState }}</p>
            </div>
          </div>
          <a class="chat-closer" @click="drawer = false" title="Close">
            <v-icon color="white">mdi-arrow-right</v-icon>
          </a>
        </div>
        <loading-card v-if="loading" />
        <div v-else class="chat-slider-body" ref="chatBody">
          <order-status-in-chat v-if="drawer" :orderId="orderId" />
          <div v-for="item in items" :key="item._id">
            <div
              :class="{
                'chat-conv-item': true,
                'chat-conv-item-sent':
                  item.creator === $auth?.user?.data?.uniqueId,
              }"
            >
              <p
                v-html="convertText(item.text)"
                class="text-break"
                style="max-width: 20rem"
              ></p>
              <p class="chat-conv-datetime">
                {{
                  new Date(item.createdAt).toLocaleDateString("ca", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hourCycle: "h12",
                  })
                }}
              </p>
            </div>
          </div>
        </div>
        <chat-footer
          v-if="chatInformation"
          :chatInformation="chatInformation"
          @update="afterSendMessage"
        />
      </div>
    </v-navigation-drawer>
    <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
  </div>
</template>

<script>
export default {
  props: {
    orderId: {
      type: String,
      default: "",
    },
    useSingleDrawer: {
      type: Boolean,
      default: false,
    },
    orderInformation: {
      type: Boolean,
      default: false,
    },
    showingStyle: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      drawer: false,
      loading: false,
      chatInformation: undefined,
      currentState: "-",
      personState: "-",
      items: [],
    };
  },
  mounted() {
    if (this.useSingleDrawer) {
      console.log(this.style);
      this.drawer = true;
    }
  },
  watch: {
    items: {
      handler() {
        this.$nextTick(() => {
          this.scrollToBottom();
        });
      },
      deep: true,
    },
    drawer(newVal) {
      if (newVal) {
        this.getChatId();
        this.$root.socket.on("typing", (msg, cb) => {
          this.personState = "typing...";
          setTimeout(() => {
            this.personState = this.currentState;
          }, 2000);
        });
        this.$root.socket.on("offline", (msg, cb) => {
          let allow = this.allowEvent(msg);
          if (allow) {
            this.currentState = "Offline";
            this.personState = "Offline";
          }
        });
        this.$root.socket.on("online", (msg, cb) => {
          let allow = this.allowEvent(msg);
          if (allow) {
            this.currentState = "Online";
            this.personState = "Online";
          }
        });
        this.$root.socket.on("message", (msg, cb) => {
          let parsedMessage = JSON.parse(msg);
          if (parsedMessage.chat === this.chatInformation.chatId) {
            this.items.push({ ...parsedMessage, createdAt: new Date() });
            this.scrollToBottom();
          }
        });
      } else if (this.useSingleDrawer) this.$emit("clearOrderId");
    },
    chatInformation(newVal) {
      if (newVal) this.getMessages();
    },
  },
  methods: {
    allowEvent(msg) {
      let message = JSON.parse(msg);
      return message._id === this.chatInformation.personId;
    },
    scrollToBottom() {
      const chatBody = this.$refs.chatBody;
      if (chatBody) {
        chatBody.scrollTop = chatBody.scrollHeight;
      }
    },
    convertText(text) {
      return text.replace(/(?:\r\n|\r|\n)/g, "<br />");
    },
    afterSendMessage(messageDocument) {
      this.items.push(messageDocument);
    },
    getChatId() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/chat/chat-id/${this.orderId}`,
        method: "get",
      })
        .then((response) => {
          // this.loading = false;
          if (response.data.status) {
            this.chatInformation = response.data.data;
            this.personState = this.chatInformation.personInformation.state;
            this.currentState = this.chatInformation.personInformation.state;
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          // this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
    getMessages() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/chat/messages/${this.chatInformation?.chatId}?fields=-room,-__v,-updatedAt&sort=createdAt&limit=50`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.items = response.data.data;
            this.scrollToBottom();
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
