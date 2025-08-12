<template>
  <div class="col-4">
    <div class="di-quick-stat-col position-relative">
      <p class="di-qs-title-1">Order Quantity</p>
      <p class="di-qs-text-1 oi-oq-quantity">
        {{ formatWeight(initValue) }}<span class="oi-oq-measure"></span>
      </p>
      <div v-if="show">
        <div class="input-group">
          <v-select multiple :disabled="loading" v-model="selectedPackages" class="form-control shadow-none px-1"
            aria-label="Select packages" @change="onPackageChange" :items="availablePackages" item-value="name"
            item-text="displayText">
          </v-select>
        </div>
      </div>

      <!-- <a v-if="!show && !dataStatus" @click=" show = !show" class="oi-oq-editor"><i class="fas fa-pencil"></i></a> -->
      <!-- <v-btn v-else :disabled="dataStatus" color="blue" icon :loading="loading" @click="submit"
        class="oi-oq-editor oi-oq-submit"><i class="fas fa-check"></i></v-btn> -->
    </div>
  </div>
</template>

<script>
import { formatWeight, calculatePackageDistribution } from '~/utils/utils';

export default {
  props: {
    initValue: {
      type: Number,
      default: 0,
    },
    id: {
      type: String,
      default: "",
    },
    dataStatus: {
      type: Boolean,
      default: false,
    }
  },
  data() {
    return {
      formatWeight,
      show: false,
      loading: false,
      orderQuantityAfterEdit: 0,
      unit: "gm",
      selectedPackages: [],
      availablePackages: [],
    };
  },
  created() {
    this.orderQuantityAfterEdit = this.initValue;
    this.loadAvailablePackages();
  },
  methods: {
    loadAvailablePackages() {
      // Generate package options based on available packages
      const packages = [
        { name: "$500", cost: 500, weight: 6.3 },
        { name: "$300", cost: 300, weight: 3.2 },
        { name: "$100", cost: 100, weight: 0.9 },
        { name: "$50", cost: 50, weight: 0.4 },
      ];

      this.availablePackages = packages.map(pkg => ({
        name: pkg.name,
        value: pkg.weight,
        cost: pkg.cost,
        displayText: `(${pkg.weight}gm) - $${pkg.cost}`
      }));
    },

    onPackageChange() {
      if (this.selectedPackages && this.selectedPackages.length > 0) {
        // Calculate total weight from all selected packages
        this.orderQuantityAfterEdit = this.selectedPackages.reduce((total, pkgName) => {
          const pkg = this.availablePackages.find(p => p.name === pkgName);
          return total + (pkg ? pkg.value : 0);
        }, 0);
      } else {
        this.orderQuantityAfterEdit = 0;
      }
    },

    submit() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/quantity/${this.id}`,
        method: "patch",
        data: {
          packages: this.selectedPackages, // Send selected packages as array of strings
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$root.Notification.success(`Order quantity been updated`);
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
