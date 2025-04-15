<template>
  <div class="card rounded-4 p-3">
    <div class="card-header-1 row align-items-center">
      <p class="card-header-text-1 text-dark mb-2">Total Deliveries</p>
      <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
        <!-- <v-progress-circular indeterminate v-if="loading" /> -->
        <p class="title-1">100</p>
      </div>
      <div class="card-header-cntnt-holder col-6 text-end">
        <p class="card-header-text-2 text-green-1">+ 22%</p>
      </div>
    </div>
    <div class="card-body-1 row">
      <div class="col-6">
        <a
          v-if="!loading"
          href="javascript:"
          class="text-link-1 opacity-75 ao-analytics-opener border-0"
          data-id="#td-timeline"
          ><i class="fas fa-eye me-1"></i> View</a
        >
      </div>
      <div class="col-6 text-end">
        <a
          v-if="!loading"
          href="javascript:"
          class="text-link-1 opacity-75 ao-analytics-opener border-0"
          data-id="#td-charts"
          ><i class="fas fa-chart-simple me-1"></i>
          Analytics
        </a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      data: undefined,
      counter: null,
      loading: false,
    };
  },
  // created() {
  //   this.getData();
  // },
  methods: {
    getData() {
      this.loading = true;
      this.$axios({
        url: `driver-total-deliveries/${this.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            let counter = 0;
            response.data.data.map((item) => {
              counter += item.count;
            });
            this.counter = counter;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          this.loading = false;
          this.dialog = false;
        });
    },
  },
};
</script>
