<template>
  <div>
    <a class="header-link-1" @click="drawer = true">
      <img
        src="/images/bell-icon-1.webp"
        width="20"
        height="21"
        alt="🔔"
        class="d-block mw-100 h-auto"
      />
      <span v-if="totalCounter > 0" class="header-noti-counter blink-active">{{
        totalCounter
      }}</span>
    </a>
    <v-navigation-drawer v-model="drawer" fixed right width="450" app>
      <div class="text-start pa-4">
        <div class="di-header mb-3">
          <p class="di-title-1">Notifications</p>

          <div class="d-flex align-center justify-center">
            <a href="javascript:" @click="drawer = false" title="Close"
              ><i class="fas fa-times"></i
            ></a>
          </div>
        </div>

        <!-- Tabs for different notification types -->
        <v-tabs
          v-model="activeTab"
          background-color="transparent"
          color="primary"
          grow
        >
          <v-tab class="rounded-lg">General</v-tab>
          <v-tab class="rounded-lg">Messages</v-tab>
        </v-tabs>

        <loading-card v-if="loading" />

        <!-- General Notifications Tab -->
        <div v-else-if="activeTab === 0" class="my-5">
          <a
            v-for="item in items"
            :key="item._id"
            :class="{
              'noti-item': true,
              'grey lighten-4 rounded-lg py-4': item.hasRead,
            }"
            @click="updateHasReadProperty(item)"
          >
            <div class="noti-item-left">
              <img
                :src="`/images/${item.icon}`"
                alt="ETA"
                width="42"
                height="42"
                class="object-fit-cover w-100 h-100 rounded"
              />
            </div>
            <div class="noti-item-middle">
              <div class="noti-item-middle-header">
                <div class="nimh-left">
                  <p class="nimh-text-1">{{ item.title }}</p>
                </div>
                <div class="nimh-right text-end">
                  <p class="nimh-text-2">
                    {{ new Date(item.createdAt).toDateString() }}
                  </p>
                </div>
              </div>
              <div class="noti-item-middle-body mt-1">
                <p class="nimh-text-3">
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <span style="max-width: 100px" v-bind="attrs" v-on="on">
                        {{ item.description }}
                      </span>
                    </template>
                    <span>{{ item.description }}</span>
                  </v-tooltip>
                </p>
              </div>
            </div>
            <div class="noti-item-right">
              <i class="fas fa-chevron-right"></i>
            </div>
          </a>
          <v-divider />
        </div>

        <!-- Messages Tab -->
        <div v-else-if="activeTab === 1" class="my-5">
          <div
            v-if="chatUnreadCounts && Object.keys(chatUnreadCounts).length > 0"
          >
            <div
              v-for="(count, chatId) in chatUnreadCounts"
              :key="chatId"
              class="chat-notification-item d-flex align-center justify-space-between pa-3 mb-2 rounded-lg"
              :class="{ 'grey lighten-4': count === 0 }"
            >
              <div class="d-flex align-center">
                <div class="chat-icon mr-3">
                  <i class="fas fa-comments text-primary"></i>
                </div>
                <div>
                  <p class="font-weight-medium mb-1">
                    Chat #{{ chatId.slice(-6) }}
                  </p>
                  <p class="text-caption text-muted">
                    {{ count }} unread message{{ count !== 1 ? "s" : "" }}
                  </p>
                </div>
              </div>
              <div class="d-flex align-center">
                <UnreadCountBadge :chatId="chatId" class="mr-2" />
                <v-btn small color="primary" @click="goToChat(chatId)">
                  View
                </v-btn>
              </div>
            </div>
          </div>
          <div v-else class="text-center pa-4">
            <i class="fas fa-inbox fa-2x text-muted mb-2"></i>
            <p class="text-muted">No unread messages</p>
          </div>
        </div>
      </div>
    </v-navigation-drawer>
    <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
    <order-information
      v-if="id && orderId"
      :key="id"
      :useSingleDrawer="true"
      :id="id"
      :text="orderId"
      @close="clearOrderInfo"
      :driverId="driverId"
      @open-chat="OpenExternalChat"
    />

    <external-chat
      v-model="showExternalChat"
      :orderId="currentChatOrderId"
      :driverName="currentChatDriverName"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import UnreadCountBadge from "./UnreadCountBadge.vue";

export default {
  components: {
    UnreadCountBadge,
  },
  data() {
    return {
      drawer: false,
      loading: false,
      items: [],
      counter: 0,
      selectedType: "",
      activeTab: 0,
      id: null,
      orderId: null,
      driverId: null,
      showExternalChat: false,
      currentChatOrderId: "",
      currentChatDriverName: "",
    };
  },
  computed: {
    ...mapGetters("chat", ["getTotalUnreadCount", "getChatUnreadCounts"]),

    chatUnreadCounts() {
      return this.getChatUnreadCounts;
    },

    chatCounter() {
      return this.getTotalUnreadCount;
    },

    totalCounter() {
      return this.counter + this.chatCounter;
    },
  },
  created() {
    this.getData();
  },
  mounted() {
    setTimeout(() => {
      this.$root.socket.on("update_notification_list", (msg, cb) => {
        this.getData();
      });
    }, 3000);

    // Request initial unread count when component mounts
    this.requestUnreadCount();
  },
  watch: {
    drawer(newVal) {
      if (newVal) {
        this.getData();
        this.requestUnreadCount();
        // Also request chat-specific unread counts
        this.requestChatUnreadCounts();
      }
    },
    selectedType(newVal) {
      this.getData();
    },
  },
  methods: {
    requestUnreadCount() {
      // Request total unread count
      if (this.$root.socket && this.$root.socket.connected) {
        this.$root.socket.emit("unread_count");
      }
    },

    requestChatUnreadCounts() {
      // Request chat-specific unread counts
      if (this.$root.socket && this.$root.socket.connected) {
        // Get existing chat IDs from the store and request their unread counts
        const existingChatIds = Object.keys(
          this.$store.state.chat.chatUnreadCounts
        );
        existingChatIds.forEach((chatId) => {
          this.$root.socket.emit(
            "chat_unread_count",
            JSON.stringify({ chatId })
          );
        });
      }
    },
    OpenExternalChat(payload) {
      this.currentChatOrderId = payload?._id;
      this.currentChatDriverName = payload?.driverName;
      this.showExternalChat = true;
    },
    clearOrderInfo() {
      this.id = null;
      this.orderId = null;
      this.driverId = null;
    },
    goToChat(chatId) {
      this.$router.push(`/messages?chat=${chatId}`);
      this.drawer = false;
    },

    updateHasReadProperty(item) {
      this.$axios({
        url: `/api/v1/panel-notification/${item._id}`,
        method: "patch",
        data: {
          hasRead: true,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            if (!item.metadata?.url.startsWith("/orders"))
              this.$router.push(item.metadata?.url);
            else if (item.title.includes("minutes Delivery in progress")) {
              this.$router.push(
                "/deliveries/all-deliveries?driverId=" + item.metadata?.driverId
              );
            } else {
              this.id = item.metadata?._id;
              this.orderId = item.metadata?.orderId;
              this.driverId = item.metadata?.driverId;
            }
            this.drawer = false;
            this.getData();
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          this.loading = false;
        });
    },
    async makeAsRead(_id) {
      await this.$axios({
        url: `/api/v1/panel-notification/${_id}`,
        method: "patch",
        data: {
          hasRead: true,
        },
      });
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/panel-notification${this.selectedType}`,
        method: "get",
      })
        .then(async (response) => {
          this.loading = false;
          if (response.data.status) {
            this.items = response.data.data;
            this.counter = 0;

            await Promise.all(
              this.items.map(async (item) => {
                if (!item.hasRead) {
                  this.counter += 1;
                  // this.makeAsRead(item._id);
                }
              })
            );
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          this.loading = false;
        });
    },
  },
};
</script>

<style scoped>
.chat-notification-item {
  border: 1px solid #e0e0e0;
  transition: all 0.3s ease;
}

.chat-notification-item:hover {
  background-color: #f5f5f5;
  border-color: #d0d0d0;
}

.chat-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f0f0f0;
  border-radius: 50%;
}
</style>
