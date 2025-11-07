<template>
  <div>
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
          :error="hasError && !selectedProducts"
          :error-messages="
            hasError && !selectedProducts ? 'Product is required' : ''
          "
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
          multiple
          v-model="selectedPackages"
          label="Packages"
          :items="packages"
          outlined
          class="rounded-lg mt-3"
          item-value="_id"
          item-text="name"
          :error="
            hasError && (!selectedPackages || selectedPackages.length === 0)
          "
          :error-messages="
            hasError && (!selectedPackages || selectedPackages.length === 0)
              ? 'Package is required'
              : ''
          "
          no-data-text="Please select a product first."
          :loading="loading"
          :menu-props="{
            zIndex: 999,
            rounded: 'lg',
          }"
        ></v-select>
        <!-- Add Custom Package Button -->
        <v-btn
          small
          color="primary"
          @click="openCustomPackageDialog"
        >
          <v-icon left>mdi-plus</v-icon>
          Add Custom Package
        </v-btn>
      </v-col>
    </v-row>
    <a
      class="btn-bordered-1 me-2 black--text d-inline-block"
      small
      v-if="showRemove"
      @click="$emit('remove')"
    >
      <i class="fas fa-trash me-1"></i> Remove</a
    >
    <!-- Custom Package Dialog -->
    <v-dialog v-model="showCustomDialog" max-width="400px">
      <v-card>
        <v-card-title class="text-h6">Add Custom Package</v-card-title>
        <v-card-text>
          <v-text-field
            v-model="customPackageName"
            label="Package Name (e.g. $200)"
            outlined
            dense
          ></v-text-field>
          <v-text-field
            v-model.number="customPackageWeight"
            label="Package Weight (in gm)"
            type="number"
            outlined
            dense
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text color="error" @click="showCustomDialog = false"
            >Cancel</v-btn
          >
          <v-btn color="primary" @click="addCustomPackage">Add</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { calculatePackageDistribution } from "~/utils/utils";

export default {
  props: {
    showRemove: {
      type: Boolean,
      default: false,
    },
    productData: {
      type: Object,
      default: () => ({}),
    },
    dialog: {
      type: Boolean,
      default: false,
    },
    hasError: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      loading: false,
      products: [],
      packages: [],
      selectedProducts: null,
      selectedPackages: null,
      showCustomDialog: false,
      customPackages: [],
      customPackageName: "",
      customPackageWeight: null,
    };
  },
  async mounted() {
    await this.loadProducts();

    // Set default product and package AFTER products are loaded
    if (this.productData?.product?._id) {
      this.selectedProducts = this.productData.product._id;
      await this.loadPackages();
      if (this.productData?.package?.length > 0) {
        this.selectedPackages = this.productData.package.map((pkg) =>
          pkg.name === "$500"
            ? "$500 (6.3gm)"
            : pkg.name === "$300"
            ? "$300 (3.2gm)"
            : pkg.name === "$100"
            ? "$100 (0.9gm)"
            : pkg.name === "$50"
            ? "$50 (0.4gm)"
            : pkg.name
        ); // or pkg._id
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
    dialog(newVal) {
      if (newVal) {
        this.loadProducts();
        this.selectedProducts = null;
        this.selectedPackages = null;
      } else {
        this.$emit("close");
      }
    },
  },
  methods: {
    resetSelections() {
      this.selectedProducts = null;
      this.selectedPackages = null;
    },
    emitUpdate() {
      const product = this.products.find(
        (p) => p._id === this.selectedProducts
      );
      const pkg = this.selectedPackages;
      if (product && pkg) {
        this.$emit("update", {
          product: product._id,
          package: pkg,
        });
      }
    },
    async loadProducts() {
      this.loading = true;
      try {
        const res = await this.$axios.get(
          `/api/v1/product?page=1&limit=100&deleted=false`
        );
        if (res.data.status) {
          this.products = res.data.products.filter((p) => p?.totalStock >= 0.4);
        } else {
          this.$root.Notification.error(res.data.message);
        }
      } catch (e) {
        this.$root.Notification.error(
          e?.response?.data?.message || "Failed to load products"
        );
      } finally {
        this.loading = false;
      }
    },
    async loadPackages() {
      const selectedProduct = this.products.find(
        (p) => p._id === this.selectedProducts
      );
      if (!selectedProduct || selectedProduct.totalStock == null) {
        this.packages = [];
        return;
      }

      const result = calculatePackageDistribution(
        selectedProduct.totalStock,
        "create"
      );

      this.packages = (result?.result || []).filter(
        (pkg) => pkg.name !== "Left Over"
      );

      // Reset selectedPackages if current one isn't valid
      if (!this.packages.find((p) => p._id === this.selectedPackages?.[0])) {
        this.selectedPackages = null;
      }
    },
    // Custom Package Logic
    openCustomPackageDialog() {
      this.customPackageName = "";
      this.customPackageWeight = null;
      this.showCustomDialog = true;
    },
    addCustomPackage() {
      if (!this.customPackageName || !this.customPackageWeight) {
        this.$root.Notification.error("Please enter name and weight");
        return;
      }

      const newPackage = `${this.customPackageName} (${this.customPackageWeight}gm)`;

      this.customPackages.push(newPackage);
      this.customPackageName = "";
      this.customPackageWeight = null;

      this.packages.push(newPackage);
      this.selectedPackages = [...(this.selectedPackages || []), newPackage];
      this.showCustomDialog = false;
    },
  },
};
</script>
