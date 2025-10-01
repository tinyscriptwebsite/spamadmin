<template>
  <v-autocomplete
    :label="label"
    :placeholder="`Please select your client`"
    outlined
    class="rounded-lg"
    v-model="selected"
    :loading="loading"
    item-value="_id"
    clearable
    background-color="white"
    item-text="fullName"
    dense
    hide-details
    :items="list"
    :menu-props="{
      zIndex: 999,
      rounded: 'lg',
    }"
    @change="onDriverChange"
  >
    <template v-slot:item="data">
      <template>
        <v-list-item-content>
          <v-list-item-title>{{
            data.item.fullName + " " + data.item.lastName
          }}</v-list-item-title>
          <v-list-item-subtitle>
            {{ data.item.postalCode }} -
            {{ data.item.phone }}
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
      default: "&role=CLIENT",
    },
    value: {
      type: [String, Object],
      default: null,
    },
    clientList: {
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
    clientList: {
      immediate: true,
      handler(newVal) {
        if (newVal.length) {
          this.list = newVal;
        }
      },
    },
  },
  methods: {
    onDriverChange() {
      const selectedClient = this.list.find(
        (client) => client._id === this.selected
      );
      this.$emit("update", selectedClient);
    },
    async loadInfo() {
      try {
        this.loading = true;

        if (this.clientList.length) {
          this.list = this.clientList;
          this.loading = false;
          return;
        }

        const response = await this.$axios({
          url: `/api/v1/customer?page=1&limit=500&deleted=false&fields=fullName,lastName,phone,address,postalCode${this.defaultQuery}`,
          method: "get",
        });

        this.loading = false;

        if (response.data.status) {
          this.list = response.data.data;
          this.$emit("clientList", response.data.data);
        } else if (response.data.message) {
          this.$root.Notification.error(response.data.message);
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        } else {
          this.$root.Notification.error(
            "An unexpected error occurred in User Selector"
          );
        }
      }
    },
  },
  created() {
    if (!this.clientList.length) {
      this.loadInfo();
    }
  },
};
</script>
