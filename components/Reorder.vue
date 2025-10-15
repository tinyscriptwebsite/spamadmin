<template>
  <v-btn
    :loading="loading"
    style="border: 1px solid black !important"
    color="transparent"
    class="rounded-lg font-weight-bold py-5"
    title="Reorder"
    depressed
    @click="submit"
    ><i class="fas fa-rotate-right fa-xl"></i>
    <!-- <span class="font-weight-medium"> Reorder</span> -->
  </v-btn>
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
      delete this.payload.client?._id;
      delete this.payload.client?.createdAt;
      delete this.payload?.client?.creator;
      const product = this.payload.product.map((p) => {
        return {
          product: p._id,
          package: this.payload.package.map((ppackage) => {
            const isPackage = p._id === ppackage.product;
            if (isPackage) return ppackage.name;
          }),
        };
      });

      this.$axios({
        url: `/api/v1/order`,
        method: "post",
        data: {
          product,
          clientDocument: {
            ...this.payload?.client,
            location: this.payload.destinationLocation,
          },
          driver: this.payload.driver?._id,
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
