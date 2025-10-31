<template>
  <div class="col-12 mb-3">
    <div class="card rounded-4 p-3 h-100">
      <apexchart
        v-if="!loading"
        :options="options"
        :series="series"
        height="350"
      ></apexchart>
      <div v-else class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatWeight } from "~/utils/utils";

export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: true,
      series: [0, 0, 0],
      customValue0: " (-) ",
      customValue1: " (- gm) ",
      customValue2: " ($-) ",
      options: {
        colors: ["#00B159", "#0066FF", "#FF9800"],
        chart: {
          type: "donut",
          height: 350,
        },
        plotOptions: {
          pie: {
            donut: {
              size: "65%",
              labels: {
                show: true,
                name: {
                  show: true,
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#3F4753",
                },
                value: {
                  show: true,
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#3F4753",
                  formatter: function (val, opts) {
                    console.log(val, opts);
                    return val;
                  },
                },
                total: {
                  show: true,
                  label: "Total Averages",
                  color: "#3F4753",
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  formatter: function (w) {
                    const total = w.globals.seriesTotals.reduce(
                      (a, b) => a + b,
                      0
                    );
                    return Math.round(total * 100) / 100;
                  },
                },
              },
            },
          },
        },
        dataLabels: {
          enabled: true,
          style: {
            fontSize: "14px",
            fontFamily: "Montserrat, sans-serif",
            fontWeight: "600",
          },
          dropShadow: {
            enabled: false,
          },
          formatter: function (val, { seriesIndex, w }) {
            const labels = w.config.labels;
            const valueMap = {
              "Average Orders": w.config.series[seriesIndex],
              "Average Quantity": formatWeight(w.config.series[seriesIndex]),
              "Average Purchase": "$" + w.config.series[seriesIndex],
            };
            return `${labels[seriesIndex]} ${valueMap[labels[seriesIndex]]}`;
          },
        },
        legend: {
          position: "bottom",
          horizontalAlign: "center",
          markers: {
            shape: "circle",
            radius: 8,
          },
          itemMargin: {
            horizontal: 15,
            vertical: 8,
          },
          fontFamily: "Montserrat, sans-serif",
          fontSize: "14px",
          fontWeight: 500,
          labels: {
            colors: "#3F4753",
          },
          formatter: function (seriesName, opts) {
            const valueMap = {
              "Average Orders": opts.w.globals.series[opts.seriesIndex],
              "Average Quantity": formatWeight(
                opts.w.globals.series[opts.seriesIndex]
              ),
              "Average Purchase": "$" + opts.w.globals.series[opts.seriesIndex],
            };
            return `${seriesName} ${valueMap[seriesName]}`;
          },
        },
        tooltip: {
          enabled: true,
          y: {
            formatter: function (value, { series, seriesIndex }) {
              const labels = ["Orders", "Quantity (gm)", "Purchase ($)"];
              const customValues = [
                `Orders: ${value}`,
                `Quantity: ${formatWeight(value)}`,
                `Purchase: $${value}`,
              ];
              return customValues[seriesIndex];
            },
          },
        },
        labels: ["Average Orders", "Average Quantity", "Average Purchase"],
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                height: 300,
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    getData() {
      this.loading = true;
      this.series = [0, 0, 0];

      this.$axios({
        url: `/api/v1/order/average-orders?deleted=false&${this.defaultQuery}`,
        method: "get",
      })
        .then((response) => {
          if (response.data.status) {
            const data = response.data.data;

            // Update series data
            this.series = [
              data.series.seriesAverageOrders[0],
              data.series.seriesAverageQuantity[0],
              data.series.seriesAverageAmount[0],
            ];

            // Store custom values in globals for access in formatters
            this.customValue0 = ` (${data?.totalAverage?.avgDayOfYear}) `;
            this.customValue1 = ` (${formatWeight(
              data?.totalAverage?.avgQuantity
            )}) `;
            this.customValue2 = ` ($${data?.totalAverage?.avgReceivedAmount}) `;

            // Update globals for access in chart formatters
            this.options.chart.events = {
              mounted: (chartContext, config) => {
                chartContext.w.globals.customValue0 = this.customValue0;
                chartContext.w.globals.customValue1 = this.customValue1;
                chartContext.w.globals.customValue2 = this.customValue2;
              },
              updated: (chartContext, config) => {
                chartContext.w.globals.customValue0 = this.customValue0;
                chartContext.w.globals.customValue1 = this.customValue1;
                chartContext.w.globals.customValue2 = this.customValue2;
              },
            };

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
  watch: {
    defaultQuery: {
      handler() {
        this.getData();
      },
      deep: true,
    },
  },
};
</script>

<style scoped>
.card {
  background: #fff;
  border: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
