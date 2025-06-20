<template>
  <div>
    <v-row>
      <v-col cols="12" sm="6">
        <v-select v-model="selectedProducts" label="Products" :items="products" outlined class="rounded-lg mt-3"
          item-value="_id" item-text="name" hide-details :loading="loading" :menu-props="{
            nudgeBottom: 60 + 'px',
            zIndex: 999,
            rounded: 'lg',
          }"></v-select>
      </v-col>
      <v-col cols="12" sm="6">
        <v-select multiple v-model="selectedPackages" label="Packages" :items="packages" outlined
          class="rounded-lg mt-3" item-value="_id" item-text="name" hide-details :loading="loading" :menu-props="{
            nudgeBottom: 60 + 'px',
            zIndex: 999,
            rounded: 'lg',
          }"></v-select>
      </v-col>
    </v-row>
    <v-btn v-if="showRemove" @click="$emit('remove')" color="error" small class="mt-2">
      <i class="fas fa-trash me-1"></i> Remove
    </v-btn>

    <!-- <add-new-package v-if="selectedProducts" :id="selectedProducts" @update="afterCreateNewPackage" /> -->
  </div>
</template>

<!-- <script>
import { calculatePackageDistribution } from '~/utils/utils';

export default {
  props: {
    showRemove: {
      type: Boolean,
      default: false
    },
    productData: {
      type: Object,
      default: () => ({}), // Not Array!
    },
  },
  data() {
    return {
      loading: false,
      products: [],
      packages: [],
      selectedProducts: null,
      selectedPackages: null,

    };
  },
  created() {
    if (!this.isCollection) {
      this.loadProducts();
    }
  },
  watch: {
    productData: {
      immediate: true,
      handler(newVal) {
        if (newVal && newVal.product && newVal.package) {
          this.selectedProducts = newVal.product._id;
          this.selectedPackages = [newVal.package._id];
          // this.selectedPackages = [newVal.package.name];
          this.loadPackages();
        }
        console.log("newVal12", this.selectedProducts, this.selectedPackages)
      }
    },
    selectedProducts(newVal) {
      this.loadPackages();
    },
    selectedPackages(newVal) {
      if (newVal) {
        this.$emit("update", {
          package: this.selectedPackages,
          product: this.selectedProducts,
        });
      }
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
            this.products = response.data.products.filter((product) => product?.totalStock > 0.4);
            // console.log()
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
      this.loading = false;
    },
    loadPackages() {
      this.loading = true;

      const selectedProduct = this.products.find(
        (product) => product._id === this.selectedProducts
      );
      console.log("test123", this.products, this.selectedProducts, selectedProduct)
      this.packages = calculatePackageDistribution(selectedProduct?.totalStock, "create").result.filter((item) => item.name !== "Left Over")
      this.loading = false;
    },
  },
};
</script> -->


<script>
import { calculatePackageDistribution } from '~/utils/utils';

export default {
  props: {
    showRemove: {
      type: Boolean,
      default: false
    },
    productData: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      loading: false,
      products: [],
      packages: [],
      selectedProducts: null,
      selectedPackages: null,
    };
  },
  async mounted() {
    await this.loadProducts();

    // Set default product and package AFTER products are loaded
    if (this.productData?.product?._id) {
      this.selectedProducts = this.productData.product._id;
      await this.loadPackages();

      if (this.productData?.package?._id) {
        this.selectedPackages = [this.productData.package.name];
      }

      this.emitUpdate();
    }
  },
  watch: {
    selectedProducts(newVal) {
      if (newVal) {
        this.loadPackages();
      }
    },
    selectedPackages(newVal) {
      if (newVal) {
        this.emitUpdate();
      }
    },
  },
  methods: {
    emitUpdate() {
      const product = this.products.find(p => p._id === this.selectedProducts);
      const pkg = this.packages.find(p => p._id === this.selectedPackages?.[0]);

      if (product && pkg) {
        this.$emit("update", {
          product,
          package: pkg,
        });
      }
    },
    async loadProducts() {
      this.loading = true;
      try {
        const res = await this.$axios.get(`/api/v1/product?page=1&limit=100&deleted=false`);
        if (res.data.status) {
          this.products = res.data.products.filter(p => p?.totalStock > 0.4);
        } else {
          this.$root.Notification.error(res.data.message);
        }
      } catch (e) {
        this.$root.Notification.error(e?.response?.data?.message || 'Failed to load products');
      } finally {
        this.loading = false;
      }
    },
    async loadPackages() {
      const selectedProduct = this.products.find(p => p._id === this.selectedProducts);
      if (!selectedProduct || selectedProduct.totalStock == null) {
        this.packages = [];
        return;
      }

      const result = calculatePackageDistribution(selectedProduct.totalStock, "create");

      this.packages = (result?.result || []).filter(pkg => pkg.name !== "Left Over");

      // Reset selectedPackages if current one isn't valid
      if (!this.packages.find(p => p._id === this.selectedPackages?.[0])) {
        this.selectedPackages = null;
      }
    },
  },
};
</script>
