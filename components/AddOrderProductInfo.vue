<template>
  <div>
    <p class="co-title-2">Products</p>
    <v-row>
      <v-col cols="12" sm="6">
        <v-select
          v-model="selectedProducts"
          label="Products"
          :items="products"
          outlined
          class="rounded-lg mt-3"
          item-value="_id"
          item-text="name"
          hide-details
          :loading="loading"
          :menu-props="{
            nudgeBottom: 60 + 'px',
            zIndex: 999,
            rounded: 'lg',
          }"
        ></v-select>
      </v-col>
      <v-col cols="12" sm="6">
        <v-select
          v-model="selectedPackages"
          label="Packages"
          :items="packages"
          outlined
          class="rounded-lg mt-3"
          item-value="_id"
          item-text="name"
          hide-details
          :loading="loading"
          :menu-props="{
            nudgeBottom: 60 + 'px',
            zIndex: 999,
            rounded: 'lg',
          }"
        ></v-select>
      </v-col>
    </v-row>

    <add-new-package
      v-if="selectedProducts"
      :id="selectedProducts"
      @update="afterCreateNewPackage"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      products: [],
      packages: [],
      selectedProducts: undefined,
      selectedPackages: undefined,
    };
  },
  created() {
    this.loadProducts();
  },
  watch: {
    selectedProducts(newVal) {
      this.loadPackages();
    },
    selectedPackages(newVal) {
      if (newVal)
        this.$emit("update", {
          package: this.selectedPackages,
          product: this.selectedProducts,
        });
    },
  },
  methods: {
    afterCreateNewPackage() {
      this.loadPackages();
    },
    loadProducts() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/product?page=1&limit=100&deleted=false`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.products = response.data.data;
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
    loadPackages() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/product-packages?page=1&limit=100&deleted=false&product=${this.selectedProducts}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.packages = response.data.data;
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
