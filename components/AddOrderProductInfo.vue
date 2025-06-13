<template>
  <div>
    <p class="co-title-2">Products</p>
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

    <!-- <add-new-package v-if="selectedProducts" :id="selectedProducts" @update="afterCreateNewPackage" /> -->
  </div>
</template>

<script>
import { calculatePackageDistribution } from '~/utils/utils';

export default {
  props: {
    initialProduct: {
      type: String, // expecting product._id
      default: null
    },
    initialPackage: {
      type: [Array, Object],
      default: () => []
    },
    isCollection: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      loading: false,
      products: [],
      packages: [],
      selectedProducts: this.initialProduct || null,
      selectedPackages: this.initialPackage || null,

    };
  },
  created() {
    if (!this.isCollection) {
      this.loadProducts();
    } else {
      console.log("isCollection", this.isCollection)
      // Set directly if isCollection is true
      this.selectedProducts = this.initialProduct?._id || this.initialProduct;
      this.selectedPackages = this.initialPackage;
    }
  },

  // created() {
  //   this.loadProducts();
  // },
  watch: {
    initialProduct(newVal) {
      console.log("newVal", newVal)
      this.selectedProducts = newVal;
    },
    initialPackage(newVal) {
      this.selectedPackages = newVal;
    },
    selectedProducts(newVal) {
      this.loadPackages();
    },
    selectedPackages(newVal) {
      console.log("newVal12", newVal)
      if (newVal) {
        this.$emit("update", {
          package: this.selectedPackages,
          product: this.selectedProducts,
        });
      }
    },
  },

  // watch: {
  //   initialProduct(newVal) {
  //     console.log("newVal", newVal)
  //     this.selectedProducts = newVal;
  //   },
  //   initialPackage(newVal) {
  //     this.selectedPackages = newVal;
  //   },
  //   selectedProducts(newVal) {
  //     this.loadPackages();
  //   },
  //   selectedPackages(newVal) {
  //     if (newVal) {
  //       this.$emit("update", {
  //         package: this.selectedPackages,
  //         product: this.selectedProducts,
  //       });
  //     }
  //   },
  // },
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
            this.products = response.data.products.filter((product) => product.totalStock > 0.4);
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
      this.packages = calculatePackageDistribution(selectedProduct.totalStock, "create").result.filter((item) => item.name !== "Left Over")
      this.loading = false;
    },
  },
};
</script>
