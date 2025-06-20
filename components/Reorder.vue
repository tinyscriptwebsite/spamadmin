<template>
  <v-btn :loading="loading" class="blue white--text rounded-lg font-weight-bold" depressed large @click="submit"><i
      class="fas fa-rotate-right me-1"></i> Reorder</v-btn>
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
  watch: {
    payload() {
      console.log(payload)
    },
  },
  methods: {
    submit() {
      this.loading = true;
      console.log(this.payload)
      delete this.payload.client._id
      delete this.payload.client.createdAt
      const product = this.payload.product.map(p => {
        return {
          product: p._id,
          package: this.payload.package.map((ppackage) => {
            const isPackage = p._id === ppackage.product
            if (isPackage)
              return ppackage.name
          })
        }
      });

      this.$axios({
        url: `/api/v1/order`,
        method: "post",
        data: {
          product,
          clientDocument: this.payload.client,
          driver: this.payload.driver._id,
          payingCollection: 0
        },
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
