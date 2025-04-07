<template>
  <div class="col-12 mb-3">
    <div class="card rounded-4 p-3 h-100">
      <div class="d-flex align-center justify-space-between">
        <p class="cc-header-title-1">Average Orders</p>
        <datepicker-component id="avg_datepicker" @update="afterUpdateDate" />
      </div>
      <div class="cc-body-1 ad-to-table-holder mt-5">
        <loading-card v-if="loading" />
        <apexchart v-else :options="options" :series="series"></apexchart>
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
  },
  data() {
    return {
      date: undefined,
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
          categories: [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
          ],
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
  methods: {
    afterUpdateDate(e) {
      this.date = e;
      this.getData();
    },
    getData() {
      this.loading = true;
      this.series = [];
      this.options.xaxis.categories = [];
      this.$axios({
        url: `/api/v1/order/average-orders?createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}${this.defaultQuery}`,
        method: "get",
      })
        .then((response) => {
          if (response.data.status) {
            console.log(response.data.data.series.seriesAverageOrders);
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
            this.options.xaxis.categories = response.data.data.series.categories;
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
