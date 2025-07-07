<template>
  <div class="card rounded-4 p-3">
    <div class="card-header-1 row align-items-center">
      <div class="col-8">
        <p class="title-2">Order Health</p>
      </div>
      <div class="col-4">
        <nuxt-link to="/orders/all-orders"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0">View All</nuxt-link>
      </div>
    </div>
    <div class="card-body-1 row row-cols-md-5 mt-3">
      <div class="col flex-grow-1 text-center">
        <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
          Amount
        </p>
        <p class="co-title-2 text-center">
          ${{ Number(data?.amount).toLocaleString("en") }}
        </p>
      </div>
      <div class="col flex-grow-1 text-center">
        <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
          Delivered
        </p>
        <p class="co-title-2 text-center">{{ data?.delivered }}</p>
      </div>
      <div class="col flex-grow-1 text-center">
        <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
          Pending
        </p>
        <p class="co-title-2 text-center">{{ data?.pending }}</p>
      </div>
      <div class="col flex-grow-1 text-center">
        <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
          Cancelled
        </p>
        <p class="co-title-2 text-center">{{ data?.cancelled }}</p>
      </div>
      <div class="col flex-grow-1 text-center">
        <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
          In-Progress
        </p>
        <p class="co-title-2 text-center">{{ data?.in_progress }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
    originalStart: {
      type: [String, Date],
      required: true,
    },
    originalEnd: {
      type: [String, Date],
      required: true,
    },
  },
  data() {
    return {
      loading: false,
      data: [],
      allData: [],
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
      this.data = undefined;
      this.loading = true;
      try {
        const { data } = await this.$axios({
          url: `/api/v1/dashboard/order-health${this.defaultQuery}`,
          method: "get",
        });
        this.loading = false;
        if (data.status) {
          this.allData = data.data;
          console.log("Order Health Data", this.allData);
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          originalStart.setHours(0, 0, 0, 0);
          originalEnd.setHours(23, 59, 59, 999);
          this.data = this.allData.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          });
          const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);
          this.data = {
            amount: sumByKey("amount", this.data),
            delivered: sumByKey("delivered", this.data),
            pending: sumByKey("pending", this.data),
            cancelled: sumByKey("cancelled", this.data),
            in_progress: sumByKey("in_progress", this.data),
          };
        } else if (data.message) this.$root.Notification.error(response.data.message);
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    },
  },
};
</script>

<style></style>
