<template>
  <v-btn icon color="red" @click="doJob" :loading="loading" class="mx-1">
    <v-icon>mdi-delete</v-icon>
  </v-btn>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
    };
  },
  methods: {
    doJob() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/product-packages/${this.id}`,
        method: "delete",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            this.$emit("update");
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
        });
    },
  },
};
</script>
