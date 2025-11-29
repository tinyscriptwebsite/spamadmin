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
        <v-btn small color="primary" @click="openCustomPackageDialog">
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
            label="Package Amount"
            outlined
            type="number"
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
      console.log(this.productData)
      this.selectedProducts = this.productData.product._id;
      await this.loadPackages();
      if (this.productData?.package?.length > 0) {
        // Get the selected product to access packageConfig
        const selectedProduct = this.products.find(
          (p) => p._id === this.selectedProducts
        );
        
        this.selectedPackages = this.productData.package.map((pkg) => {
          // If package already has value, use it (from database)
          if (pkg.value !== undefined && pkg.value !== null) {
            // Format as "$amount (valuegm)" if not already formatted
            if (!pkg.name.includes("(")) {
              return `${pkg.name} (${pkg.value}gm)`;
            }
            return pkg.name;
          }

          // Fallback: Use packageConfig from product if available
          if (selectedProduct?.packageConfig) {
            const config = selectedProduct.packageConfig;
            if (pkg.name === "$500") {
              return `$500 (${config.p500 || 6.3}gm)`;
            }
            if (pkg.name === "$300") {
              return `$300 (${config.p300 || 3.2}gm)`;
            }
            if (pkg.name === "$100") {
              return `$100 (${config.p100 || 0.9}gm)`;
            }
            if (pkg.name === "$50") {
              return `$50 (${config.p50 || 0.4}gm)`;
            }
          }

          // Final fallback: Use static defaults
          if (pkg.name === "$500") return "$500 (6.3gm)";
          if (pkg.name === "$300") return "$300 (3.2gm)";
          if (pkg.name === "$100") return "$100 (0.9gm)";
          if (pkg.name === "$50") return "$50 (0.4gm)";

          // If already formatted or no value, use name as is
          return pkg.name;
        });

        // Add custom packages to the packages list if they don't exist
        this.selectedPackages.forEach((pkgName) => {
          if (
            !this.packages.find(
              (p) => p === pkgName || (typeof p === "string" && p === pkgName)
            )
          ) {
            // If it's a custom package (formatted string), add it to the list
            if (typeof pkgName === "string" && pkgName.includes("(")) {
              this.packages.push(pkgName);
            }
          }
        });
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

      // Use dynamic package config if available, otherwise use static defaults
      const result = calculatePackageDistribution(
        selectedProduct.totalStock,
        "create",
        selectedProduct.packageConfig || null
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

      const newPackage = `${"$" + this.customPackageName} (${
        this.customPackageWeight
      }gm)`;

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
