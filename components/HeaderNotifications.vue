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
      <span v-if="counter > 0" class="header-noti-counter">{{ counter }}</span>
    </a>
    <v-navigation-drawer v-model="drawer" fixed right width="450" app>
      <div class="text-start pa-4">
        <div class="di-header mb-3">
          <p class="di-title-1">Notifications</p>

          <div class="d-flex align-center justify-center">
            <v-select
              v-model="selectedType"
              outlined
              hide-details
              dense
              rounded
              :items="[
                { title: 'all', value: '' },
                { title: 'Unread', value: '?hasRead=false' },
                { title: 'Read', value: '?hasRead=true' },
              ]"
              style="max-width: 140px"
              item-text="title"
              item-value="value"
              label="Select"
              class="mx-2"
              :menu-props="{
                nudgeBottom: 50 + 'px',
                zIndex: 999,
                rounded: 'xl',
              }"
            ></v-select>
            <a href="javascript:" @click="drawer = false" title="Close"
              ><i class="fas fa-times"></i
            ></a>
          </div>
        </div>
        <loading-card v-if="loading" />
        <div v-else class="my-5">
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
                  <p class="nimh-text-2">{{ new Date(item.createdAt).toDateString() }}</p>
                </div>
              </div>
              <div class="noti-item-middle-body mt-1">
                <p class="nimh-text-3">
                  {{ item.description }}
                </p>
              </div>
            </div>
            <div class="noti-item-right">
              <i class="fas fa-chevron-right"></i>
            </div>
          </a>
          <v-divider />
        </div>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  data() {
    return {
      drawer: false,
      loading: false,
      items: [],
      counter: 0,
      selectedType: "?hasRead=false",
    };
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
  },
  watch: {
    drawer(newVal) {
      if (newVal) {
        this.getData();
      }
    },
    selectedType(newVal) {
      this.getData();
    },
  },
  methods: {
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
            this.$router.push(item.metadata?.url);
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
                  this.makeAsRead(item._id);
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
