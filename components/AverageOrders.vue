<template>
  <div class="col-12 mb-3">
    <div class="card rounded-4 p-3 h-100">
      <apexchart :options="options" :series="series"></apexchart>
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
  },
  data() {
    return {
      loading: true,
      series: [],
      customValue0: " (-) ",
      customValue1: " (- gm) ",
      customValue2: " ($-) ",
      options: {
        colors: ["#00B159", "#0066FF", "#FF9800"],
        chart: {
          type: "bar",
          height: 150,
          stacked: true,
          toolbar: {
            show: false,
          },
        },
        plotOptions: {
          bar: {
            horizontal: false,
            dataLabels: {
              position: "none", // Remove any bar labels
            },
          },
        },
        dataLabels: {
          enabled: false, // Completely remove data labels
        },
        yaxis: {
          labels: {
            show: true,
          },
          min: 0,
          max: 340,
          stepSize: 68,
        },
        xaxis: {
          categories: [],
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
            let customValues = [
              this.customValue0,
              this.customValue1,
              this.customValue2,
            ]; // Define your custom values
            return `${seriesName} ${customValues[opts.seriesIndex]}`;
          },
        },
        fill: {
          opacity: 1,
        },
      },
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    getData() {
      this.loading = true;
      this.series = [];
      this.options.xaxis.categories = [];
      this.$axios({
        url: `/api/v1/order/average-orders?deleted=false&${this.defaultQuery}`,
        method: "get",
      })
        .then((response) => {
          if (response.data.status) {
            this.series.push({
              name: "Average orders",
              data: response.data.data.series.seriesAverageOrders,
            });
            this.series.push({
              name: "Average Quantity",
              data: response.data.data.series.seriesAverageQuantity,
            });
            this.series.push({
              name: "Average Purchase",
              data: response.data.data.series.seriesAverageAmount,
            });
            this.options.xaxis.categories =
              response.data.data.series.categories;
            this.customValue0 = ` (${response.data.data?.totalAverage?.avgDayOfYear}) `;
            this.customValue1 = ` (${response.data.data?.totalAverage?.avgQuantity} gm) `;
            this.customValue2 = ` ($${response.data.data?.totalAverage?.avgReceivedAmount}) `;
            this.loading = false;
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
