<template>
  <v-select
    v-model="product"
    :loading="loading"
    outlined
    dense
    hide-details
    persistent-placeholder
    placeholder="Please select/add your product"
    class="rounded-lg mt-1"
    :items="items"
    :menu-props="{
      nudgeBottom: 40 + 'px',
      zIndex: 999,
      rounded: 'lg',
    }"
  >
    <template v-slot:item="{ item }">
      <v-list-item ripple>
        <v-list-item-content>
          <v-list-item-title> {{ item.name }} </v-list-item-title>
        </v-list-item-content>
      </v-list-item>
      <v-divider class="mt-2"></v-divider>
    </template>
    <template v-slot:selection="{ item }">
      <span class="text-grey text-caption align-self-center">
        {{ item.name }}
      </span>
    </template>
  </v-select>
</template>

<script>
export default {
  data() {
    return {
      product: undefined,
      loading: false,
      items: [],
    };
  },
  mounted() {
    this.loadInfo();
  },
  watch: {
    product(newVal) {
      if (newVal) this.$emit("update", this.product);
    },
  },
  methods: {
    loadInfo() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/product`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.items = response.data.products;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          else {
            this.dialog = false;
          }
        });
    },
  },
};
</script>
