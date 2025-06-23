<template>
  <div class="card rounded-4 p-3">
    <div class="card-header-1 row align-items-center">
      <div class="col-8">
        <p class="title-2">Driver Status</p>
      </div>
      <div class="col-4">
        <nuxt-link to="/staffs/drivers"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0">View All</nuxt-link>
      </div>
    </div>
    <div class="card-body-1 mt-3">
      <apexchart v-if="!loading" :key="render" :options="options" :series="series"></apexchart>
    </div>
  </div>
</template>

<script>
const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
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
      loading: false,
      totalOnline: 0,
      totalOffline: 0,
      series: [
        { name: "Online", data: [] },
        { name: "Offline", data: [] },
      ],
      options: {
        chart: {
          type: "bar",
          height: 450,
          animations: { enabled: false },
          zoom: { enabled: false },
          toolbar: { show: false },
        },
        colors: ["#00B159", "#F44336"],
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "35%",
            borderRadius: 0,
            borderRadiusApplication: "end",
          },
        },
        dataLabels: { enabled: false },
        stroke: { show: true, width: 5, colors: ["transparent"] },
        xaxis: { categories: [] },
        fill: { opacity: 1 },
        legend: {
          position: "top",
          horizontalAlign: "right",
          markers: { shape: "circle" },
          itemMargin: { horizontal: 15 },
          fontFamily: "Montserrat, serif",
          fontSize: "15px",
          fontWeight: 500,
          labels: { colors: "#3F4753" },
          formatter: (seriesName, opts) => {
            let customValues = [`(${this.totalOffline})`, `(${this.totalOnline})`];
            return `${seriesName} ${customValues[opts.seriesIndex]}`;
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
    // async getData() {
    //   this.series[0].data = [];
    //   this.series[1].data = [];
    //   // this.options.colors = [];
    //   this.options.xaxis.categories = [];
    //   this.loading = true;
    //   try {
    //     const { data } = await this.$axios({
    //       url: `/api/v1/dashboard/driver-status${this.defaultQuery}`,
    //       method: "get",
    //     });

    //     if (data.status) {
    //       // let totalOnline = 0;
    //       // let totalOffline = 0;
    //       // data.data.map((item) => {
    //       //   // online
    //       //   this.series[0].data.push(item.online);
    //       //   totalOffline += item.online;
    //       //   totalOffline += item.offline;
    //       //   // offline
    //       //   console.log("item.offline", item.offline, this.series[1].data.push(item.offline), this.series[1].data)
    //       //   this.series[1].data.push(item.offline);
    //       //   this.options.xaxis.categories.push(daysOfWeek[item._id - 1]);
    //       // });
    //       // this.totalOffline = totalOffline;
    //       // this.totalOnline = totalOnline;
    //       let totalOnline = 0;
    //       let totalOffline = 0;

    //       data.data.forEach((item) => {
    //         // Push data to chart series
    //         this.series[0].data.push(item.online);
    //         this.series[1].data.push(item.offline);

    //         // Accumulate totals correctly
    //         totalOnline += item.online;
    //         totalOffline += item.offline;

    //         // Push x-axis label
    //         this.options.xaxis.categories.push(daysOfWeek[item._id - 1]);
    //       });

    //       this.totalOnline = totalOnline;
    //       this.totalOffline = totalOffline;

    //       this.render += 1;
    //       this.loading = false;
    //     } else if (data.message) this.$root.Notification.error(response.data.message);
    //   } catch (e) {
    //     this.loading = false;
    //     if (e?.response?.data?.message)
    //       this.$root.Notification.error(e.response.data.message);
    //   }
    // },
    async getData() {
      this.series[0].data = [];
      this.series[1].data = [];
      this.options.xaxis.categories = [];
      this.loading = true;

      try {
        const { data } = await this.$axios({
          url: `/api/v1/dashboard/driver-status${this.defaultQuery}`,
          method: "get",
        });

        if (data.status) {
          let totalOnline = 0;
          let totalOffline = 0;

          // Step 1: Push only Online data and build categories
          data.data.forEach((item) => {
            this.series[0].data.push(item.online);
            totalOnline += item.online;
            this.options.xaxis.categories.push(daysOfWeek[item._id - 1]);
          });

          // Step 2: Push only Offline data
          data.data.forEach((item) => {
            this.series[1].data.push(item.offline);
            totalOffline += item.offline;
          });

          this.totalOnline = totalOnline;
          this.totalOffline = totalOffline;

          // Update legend formatter AFTER totals are set
          this.options.legend.formatter = (seriesName, opts) => {
            const values = [this.totalOnline, this.totalOffline];
            return `${seriesName} (${values[opts.seriesIndex]})`;
          };

          this.render += 1;
          this.loading = false;
        } else if (data.message) {
          this.$root.Notification.error(data.message);
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    }

  },
};
</script>
