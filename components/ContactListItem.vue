<template>
  <v-list-item class="grey lighten-5 my-1 rounded-xl" @click="selectContact()">
    <v-list-item-avatar>
      <img
        :src="
          item?.avatar
            ? `http://api.spamadmin.cloud/files/${item?.avatar}`
            : '/images/user-placeholder.webp'
        "
        width="48"
        height="48"
        :alt="item?.fullName"
        class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
      />
    </v-list-item-avatar>
    <v-list-item-content>
      <v-list-item-title class="font-weight-bold">
        {{ item?.fullname + " " + item?.lastName }}
      </v-list-item-title>
      <v-list-item-subtitle>{{ item?.role }} </v-list-item-subtitle>
    </v-list-item-content>
    <v-list-item-action-text>
      <span
        :class="{
          'font-weight-bold': item?.isLive,
          'green--text': item?.isLive,
        }"
      >
        {{ item?.isLive ? "Online" : "Offline" }}
      </span>
    </v-list-item-action-text>
    <v-list-item-action>
      <v-icon v-if="!loading">{{ mdiChevronRight }}</v-icon>
      <v-progress-circular v-else indeterminate />
    </v-list-item-action>
  </v-list-item>
</template>

<script>
import { mdiChevronRight } from "@mdi/js";
export default {
  props: {
    item: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      mdiChevronRight,
      loading: false,
    };
  },
  methods: {
    selectContact() {
      if (this.item?.chat) {
        this.$emit("update", {
          room: this.item?.chat?.room,
          chatId: this.item?.chat?._id,
          personId: this.item._id,
        });
        // this.dialog = false;
      } else {
        this.loading = true;
        this.$axios({
          url: `/api/v1/chat`,
          method: "post",
          data: {
            to: this.item._id,
          },
        })
          .then((response) => {
            this.loading = false;
            if (response.data.status) {
              this.$emit("update", {
                chatId: response.data.data._id,
                room: response.data.data.room,
                personId: this.item._id,
              });
            } else if (response.data.message)
              this.$root.Notification.error(response.data.message);
          })
          .catch((e) => {
            this.loading = false;
            if (e?.response?.data?.message)
              this.$root.Notification.error(e.response.data.message);
          });
      }
    },
  },
};
</script>
