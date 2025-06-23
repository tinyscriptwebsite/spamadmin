<template>
  <v-card flat class="rounded-4 p-3 h-100">
    <div class="card-header-1 row align-items-center">
      <div class="col-8">
        <p class="title-2">Deliveries</p>
      </div>
      <div class="col-4">
        <nuxt-link to="/deliveries/all-deliveries"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0">View All</nuxt-link>
      </div>
    </div>
    <div class="cc-body-1 mt-4">
      <apexchart v-if="!loading" :key="render" :options="options" :series="series"></apexchart>
    </div>
  </v-card>
</template>

<script>
export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      render: 1,
      loading: true,
      series: [],
      options: {
        chart: { height: 600, width: 800, type: "pie" },
        labels: [],
        colors: [],
        fill: { opacity: 1 },
        stroke: { width: 1, colors: undefined },
        yaxis: { show: false },
        legend: { show: false },
        dataLabels: {
          enabled: true,
          formatter: function (val, opts) {
            const label = opts.w.globals.labels[opts.seriesIndex] || "";
            const value = opts.w.globals.series[opts.seriesIndex];
            const total = opts.w.globals.series.reduce((acc, cur) => acc + cur, 0);

            // Avoid divide-by-zero
            if (total === 0) return `0%\n${label}`;

            const percent = ((value / total) * 100).toFixed(0);
            return `${percent}%\n${label}`;
          },

          // formatter: function (val, opts) {
          //   const label = opts.w.globals.labels[opts.seriesIndex];
          //   return `${val.toFixed(0)}%\n${label}`;
          // },
          style: {
            fontSize: "14px",
            fontWeight: "bold",
            colors: ["#ffffff"],
            textAlign: "center",
          },
          dropShadow: { enabled: true, top: 1, left: 1, blur: 1, opacity: 0.5 },
        },
        plotOptions: {
          pie: {
            dataLabels: { offset: -20, minAngleToShowLabel: 10 },
          },
        },
      },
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
      this.series = [];
      this.options.colors = [];
      this.options.labels = [];
      this.loading = true;
      try {
        const { data } = await this.$axios({
          url: `/api/v1/dashboard/deliveries${this.defaultQuery}`,
          method: "get",
        });

        if (data.status) {
          data.data.map((item) => {
            this.options.labels.push(item._id.toUpperCase());
            this.series.push(item.counter);
            switch (item._id) {
              case "pending":
                this.options.colors.push("#0000ff");
                break;

              case "inProgress":
                this.options.colors.push("#FFA500");
                break;

              case "delivered":
                this.options.colors.push("#008000");
                break;

              case "cancelled":
                this.options.colors.push("#FF0000");
                break;
            }
          });
          this.render += 1;
          this.loading = false;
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
