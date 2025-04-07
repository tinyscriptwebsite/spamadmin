<template>
  <v-btn
    :loading="loading"
    class="blue white--text rounded-lg font-weight-bold"
    depressed
    large
    @click="submit"
    ><i class="fas fa-rotate-right me-1"></i> Reorder</v-btn
  >
</template>

<script>
export default {
  props: {
    payload: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      loading: false,
    };
  },
  methods: {
    submit() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order`,
        method: "post",
        data: this.payload,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$emit("update");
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
