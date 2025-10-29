<template>
  <v-card rounded="xl" class="p-3 h-100" flat>
    <div class="card-header-1 row">
      <div class="col-8">
        <p class="title-2">Top Selling Products</p>
      </div>
      <div class="col-4">
        <nuxt-link
          to="/inventories/product-summary"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
          >View All</nuxt-link
        >
      </div>
    </div>
    <div v-if="loading" class="h-100 d-flex align-center justify-center">
      <v-progress-circular indeterminate />
    </div>
    <div v-else>
      <!-- href="view-inventory.php" -->
      <v-card
        v-for="item in items"
        :key="item._id"
        class="tsp-item pa-1"
        flat
        rounded="xl"
      >
        <div class="tsp-item-dp-holder rounded-xl">
          <img
            src="/images/solar_box-linear.svg"
            class="mw-100 h-auto"
            width="20"
            height="20"
            alt="box"
          />
        </div>
        <div class="tsp-item-cntnt-holder-1">
          <p class="text-3 tsp-item-title-1">{{ item?.productName }}</p>
          <p class="tsp-item-title-2">{{ formatWeight(item?.soldQuantity) }}</p>
        </div>
        <div class="tsp-item-cntnt-holder-2 text-end">
          <p class="text-3 text-end">${{ item?.soldAmount }}</p>
        </div>
      </v-card>
    </div>
  </v-card>
</template>

<script>
import { filterByRange, formatWeight } from "~/utils/utils";

export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
    originalStart: {
      type: Date,
      default: "",
    },
    originalEnd: {
      type: Date,
      default: "",
    },
  },
  data() {
    return {
      formatWeight,
      loading: false,
      items: [],
      allItems: [],
    };
  },
  mounted() {
    this.getData();
  },
  watch: {
    defaultQuery(newVal) {
      this.getData();
    },
  },
  methods: {
    async getData() {
      this.items = [];
      this.loading = true;
      try {
        const { data } = await this.$axios({
          url: `/api/v1/dashboard/top-selling-products?deleted=false${this.defaultQuery}`,
          method: "get",
        });
        this.loading = false;
        if (data.status) {
          this.allItems = data.data;
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          originalStart.setHours(0, 0, 0, 0);
          originalEnd.setHours(23, 59, 59, 999);
          this.items = this.allItems.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          });
          const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);
          this.items = this.items.map((item) => {
            return {
              ...item,
              soldQuantity: sumByKey("soldQuantity", item),
              soldAmount: sumByKey("soldAmount", item),
            };
          });
        } else if (data.message)
          this.$root.Notification.error(response.data.message);
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    },
  },
};
</script>
