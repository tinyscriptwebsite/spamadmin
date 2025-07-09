<template>
  <v-card flat class="rounded-4 p-3">
    <div class="card-header-1">
      <p class="title-2">Average Orders</p>
    </div>
    <div class="card-body-1 mt-3">
      <loading-card v-if="loading" />
      <apexchart v-else :options="options" :series="series"></apexchart>
    </div>
  </v-card>
</template>

<script>
import { formatWeight } from '~/utils/utils';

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
      date: undefined,
      loading: true,
      formatWeight,
      series: [],
      customValue0: " (-) ",
      customValue1: " (- gm) ",
      customValue2: " ($-) ",
      options: {
        colors: ["#00B159", "#0066FF", "#FF9800"],
        chart: {
          type: "bar",
          height: 450,
          stacked: true,
          animations: { enabled: false },
          toolbar: { show: false },
        },
        plotOptions: {
          bar: {
            horizontal: false,
            dataLabels: { position: "none" },
          },
        },
        dataLabels: { enabled: false },
        yaxis: {
          labels: { show: true },
          min: 0,
          max: 340,
          stepSize: 68,
        },
        xaxis: {
          categories: [],
          title: {
            text: "Days",
            style: {
              fontSize: "13px",
              fontWeight: "600",
              fontFamily: "Montserrat, serif",
              color: "#000000",
            },
          },
        },
        legend: {
          position: "top", // Top position
          horizontalAlign: "right", // Align to the right
          markers: {
            shape: "circle", // Circular legend markers
          },
          itemMargin: {
            horizontal: 15,
          },
          fontFamily: "Montserrat, serif",
          fontSize: "15px", // Custom font size
          fontWeight: 500, // Custom font weight
          labels: {
            colors: "#3F4753", // Custom font color
          },
          formatter: (seriesName, opts) => {
            // Append custom text to each series name
            let customValues = [this.customValue0, this.customValue1, this.customValue2]; // Define your custom values
            return `${seriesName} ${customValues[opts.seriesIndex]}`;
          },
        },
        fill: {
          opacity: 1,
        },
      },
    };
  },
  watch: {
    defaultQuery(newVal) {
      this.getData();
    },
  },
  created() {
    this.getData();
  },

  methods: {
    getData() {
      this.loading = true;
      this.series = [];
      this.options.xaxis.categories = [];

      this.$axios({
        url: `/api/v1/dashboard/average-orders${this.defaultQuery}`,
        method: "get",
      })
        .then((response) => {
          if (response.data.status) {
            const originalStart = new Date(this.originalStart);
            const originalEnd = new Date(this.originalEnd);
            originalStart.setHours(0, 0, 0, 0);
            originalEnd.setHours(23, 59, 59, 999);

            const seriesSpending = [];
            const seriesQuantity = [];
            const seriesCollection = [];
            const categories = [];

            // ✅ Use correct field: dailyAverages
            const dailyAverages = response.data.data.dailyAverages || [];

            dailyAverages.forEach((entry) => {
              const createdAt = new Date(entry.createdDate);
              if (createdAt >= originalStart && createdAt <= originalEnd) {
                seriesSpending.push(entry.paidCollection);
                seriesQuantity.push(entry.avgQuantity);
                seriesCollection.push(entry.unpaidCollection);
                categories.push(entry.createdDate);
              }
            });

            // Push filtered series
            this.series.push({ name: "Spending", data: seriesSpending });
            this.series.push({ name: "Quantity", data: seriesQuantity });
            this.series.push({ name: "Collection", data: seriesCollection });
            this.options.xaxis.categories = categories;

            const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);
            let totalPaidCollection = sumByKey("paidCollection", dailyAverages);
            let totalAvgQuantity = sumByKey("avgQuantity", dailyAverages);
            let totalUnpaidCollection = sumByKey("unpaidCollection", dailyAverages);
            // Set legend totals
            this.customValue0 = `(${totalPaidCollection.toFixed(2)})`;
            this.customValue1 = `(${formatWeight(totalAvgQuantity)})`;
            this.customValue2 = `($${totalUnpaidCollection})`;

            this.loading = false;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message) {
            this.$root.Notification.error(e.response.data.message);
          }
        });
    },

  },
};
</script>
