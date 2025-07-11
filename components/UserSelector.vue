<!-- <template>
  <v-autocomplete :label="label" :placeholder="`Please select your ${label}`" outlined class="rounded-lg"
    v-model="selected" :loading="loading" item-value="_id" clearable background-color="white" item-text="fullName" dense
    hide-details :items="list" :menu-props="{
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
    value: {
      type: [String, Object],
      default: null,
    },
    driversList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      loading: false,
      list: [],
      selected: this.value,
    };
  },
  watch: {
    selected(newVal) {
      this.$emit("update", newVal);
    },
    value(val) {
      this.selected = val;
    },
  },
  fetch() {
    this.loadInfo();
  },
  methods: {
    async loadInfo() {
      try {
        this.loading = true;
        // If driversList is passed, use it directly
        if (this.driversList.length) {
          this.list = this.driversList;
          this.loading = false;
          return;
        }
        const response = await this.$axios({
          url: `/api/v1/customer?page=1&limit=500&deleted=false&fields=fullName,isOnline,isLive,activeOrder${this.defaultQuery}`,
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
</script> -->


<template>
  <v-autocomplete :label="label" :placeholder="`Please select your ${label}`" outlined class="rounded-lg"
    v-model="selected" :loading="loading" item-value="_id" clearable background-color="white" item-text="fullName" dense
    hide-details :items="list" :menu-props="{
      zIndex: 999,
      rounded: 'lg',
    }" @change="onDriverChange">
    <template v-slot:item="data">
      <template>
        <v-list-item-content>
          <v-list-item-title>{{ data.item.fullName }}</v-list-item-title>
          <v-list-item-subtitle>
            {{ data.item.isOnline ? "Online" : "Offline" }} -
            {{ data.item.isLive ? "Connected" : "Disconnected" }}
          </v-list-item-subtitle>
        </v-list-item-content>
      </template>
    </template>
  </v-autocomplete>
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
    value: {
      type: [String, Object],
      default: null,
    },
    driversList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      loading: false,
      list: [],
      selected: this.value,
    };
  },
  watch: {
    value(val) {
      this.selected = val;
    },
    driversList: {
      immediate: true,
      handler(newVal) {
        if (newVal.length) {
          this.list = newVal;
        }
      }
    }
  },
  methods: {
    onDriverChange() {
      const selectedDriver = this.list.find(driver => driver._id === this.selected);
      this.$emit("update", selectedDriver);
    },
    async loadInfo() {
      try {
        this.loading = true;

        if (this.driversList.length) {
          this.list = this.driversList;
          this.loading = false;
          return;
        }

        const response = await this.$axios({
          url: `/api/v1/customer?page=1&limit=500&deleted=false&fields=fullName,isOnline,isLive,activeOrder${this.defaultQuery}`,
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
          this.$root.Notification.error("An unexpected error occurred in User Selector");
        }
      }
    },
  },
  created() {
    if (!this.driversList.length) {
      this.loadInfo();
    }
  },
};
</script>