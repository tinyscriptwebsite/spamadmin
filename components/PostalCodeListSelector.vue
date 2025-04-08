<template>
  <v-autocomplete
    label="Postal Code"
    placeholder="Please select your postal code"
    outlined
    class="rounded-lg"
    v-model="selected"
    :loading="loading"
    clearable
    background-color="white"
    dense
    hide-details
    :items="list"
    :menu-props="{
      nudgeBottom: 10 + 'px',
      zIndex: 999,
      rounded: 'lg',
    }"
  >
    <template v-slot:item="data">
      <template>
        <v-list-item-content>
          <v-list-item-title>{{ data.item }}</v-list-item-title>
        </v-list-item-content>
      </template>
    </template></v-autocomplete
  >
</template>
<script>
export default {
  data() {
    return {
      loading: false,
      list: [],
      selected: undefined,
    };
  },
  watch: {
    selected(newVal) {
      console.log(newVal);
      this.$emit("update", newVal);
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
          url: `/api/v1/order/postal-codes`,
          method: "get",
        });
        this.loading = false;

        if (response.data.status) {
          this.list = response.data.data;
        } else if (response.data.message) {
          this.$root.Notification.error(response.data.message);
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        } else {
          this.$root.Notification.error("An unexpected error occurred. Postal Code");
        }
      }
    },
  },
};
</script>
