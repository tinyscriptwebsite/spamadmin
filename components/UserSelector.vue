<template>
  <v-autocomplete :label="label" :placeholder="`Please select your ${label}`" outlined class="rounded-lg"
    v-model="selected" :loading="loading" item-value="_id" clearable background-color="white" item-text="fullName" dense
    hide-details :items="list" :menu-props="{
      nudgeBottom: 10 + 'px',
      zIndex: 999,
      rounded: 'lg',
    }">
    <template v-slot:item="data">
      <template>
        <v-list-item-content>
          <v-list-item-title>{{ data.item.fullName }}</v-list-item-title>
          <v-list-item-subtitle>{{ data.item.isOnline ? "Online" : "Offline" }}-
            {{ data.item.isLive ? "Connect" : "Disconnect" }}</v-list-item-subtitle>
        </v-list-item-content>
      </template>
    </template></v-autocomplete>
</template>
<script>
export default {
  props: {
    label: {
      type: String,
      default: "User",
    },
    defaultQuery: {
      type: String,
      default: "&role=DRIVER",
    },
  },
  data() {
    return {
      loading: false,
      list: [],
      selected: undefined,
    };
  },
  watch: {
    selected(newVal) {
      this.$emit("update", newVal);
      // if (newVal) {
      //   this.$router.push(`/staffs/drivers/details/${newVal}`);
      // }
    },
  },
  fetch() {
    this.loadInfo();
  },
  methods: {
    async loadInfo() {
      try {
        this.loading = true;
        const response = await this.$axios({
          url: `/api/v1/customer?page=1&limit=500&deleted=false&fields=fullName,isOnline,isLive${this.defaultQuery}`,
          method: "get",
        });
        this.loading = false;

        if (response.data.status) {
          this.list = response.data.data;
          this.$emit("driversList", response.data.data);
        } else if (response.data.message) {
          this.$root.Notification.error(response.data.message);
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        } else {
          this.$root.Notification.error("An unexpected error occurred. User Selector");
        }
      }
    },
  },
};
</script>
