<template>
  <div
    class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
    data-id="#tmr-chart"
    @click="dialog = true"
  >
    <div v-if="loading" class="d-flex align-center justify-center">
      <v-progress-circular color="amber" indeterminate />
    </div>
    <div v-else>
      <v-dialog v-model="dialog" fullscreen>
        <v-card>
          <div class="slider-1 large-chart-slider active" id="rc-chart">
            <div class="charts-header mb-3">
              <p class="charts-title-1">{{ title }}</p>
              <a @click="dialog = false" title="Close"
                ><i class="fas fa-times"></i
              ></a>
            </div>
            <div class="large-chart-holder-1 border rounded-3 p-3">
              <div class="d-flex align-center justify-end">
                <DatePickerMap
                  :defaultItem="defaultDatePickerItem"
                  @update="afterUpdateDate"
                  @click.stop=""
                />
              </div>
              <apexchart
                id="large-chart"
                v-if="!loadingLargeOptions"
                :options="largeOptions"
                :series="largeSeries"
              ></apexchart>
            </div>
          </div>
        </v-card>
      </v-dialog>
      <div class="card-body-1 row">
        <div class="col-8 py-2 px-4">
          <p class="card-header-text-1">{{ title }}</p>
          <p class="title-1">
            {{
              isCurrency
                ? `$${total}`
                : isQuantity
                ? formatWeight(total)
                : total
            }}
          </p>
        </div>
        <div class="col-4 py-2 px-4 text-end">
          <p :class="`card-header-text-2 ${getGrowthColor(growth)}`">
            {{ growth }}%
          </p>
        </div>
        <div class="col-12">
          <div class="custom-chart-holder1">
            <apexchart 
              :key="`small-chart-${total || 0}`"
              id="small-chart" 
              :options="options" 
              :series="series"
            ></apexchart>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { calculateGrowth, formatWeight, growthColor } from "~/utils/utils";

export default {
  props: {
    defaultDatePickerItem: {
      type: Number,
      default: 2,
    },
    title: {
      type: String,
      default: "Total Clients",
    },
    isCurrency: {
      type: Boolean,
      default: false,
    },
    isQuantity: {
      type: Boolean,
      default: false,
    },
    originalStart: {
      type: Date,
    },
    originalEnd: {
      type: Date,
    },
    defaultQuery: {
      type: String,
      default: "",
    },
    colorOffset0: {
      type: String,
      default: "#FF58AA",
    },
    colorOffset100: {
      type: String,
      default: "#FF7ABB",
    },
    colors: {
      type: Array,
      default() {
        return ["#F41482"];
      },
    },
  },
  data() {
    return {
      formatWeight,
      dialog: false,
      loading: false,
      loadingLargeOptions: false,
      date: undefined,
      growth: 0,
      series: [],
      largeSeries: [],
      largeOptions: {
        chart: {
          type: "bar",
          height: 500,
          animations: { enabled: false },
          zoom: { enabled: false },
          toolbar: { show: false },
        },
        colors: this.colors,
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "55%",
            borderRadius: 0,
            borderRadiusApplication: "end",
          },
        },
        dataLabels: { enabled: false },
        stroke: { show: true, width: 2, colors: this.colors },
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
          tooltip: {
            enabled: false,
          },
        },
        yaxis: {
          title: {
            text: this.title,
            style: {
              fontSize: "13px",
              fontWeight: "600",
              fontFamily: "Montserrat, serif",
              color: "#000000",
            },
          },
        },
        fill: { opacity: 1 },
      },
      total: undefined,
      options: {
        chart: {
          type: "area",
          height: 150,
          animations: { enabled: false },
          zoom: { enabled: false },
          toolbar: { show: false },
          padding: { top: 0, right: 0, bottom: 0, left: 0 },
        },
        grid: {
          padding: { top: 0, right: -10, bottom: -10, left: -10 },
          show: false,
        },
        dataLabels: { enabled: false },
        stroke: { curve: "straight", width: 1 },
        colors: this.colors,
        fill: {
          type: "gradient",
          gradient: {
            shade: "light",
            type: "vertical",
            shadeIntensity: 0.5,
            gradientToColors: this.colors,
            inverseColors: false,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100],
            colorStops: [
              { offset: 0, color: this.colorOffset0, opacity: 1 },
              { offset: 100, color: this.colorOffset100, opacity: 1 },
            ],
          },
        },
        tooltip: { y: { formatter: (val) => val } }, // No $ prefix for clients
        labels: [],
        xaxis: {
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
          tooltip: {
            enabled: false,
          },
        },
        yaxis: {
          min: 0,
          max: 10,
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
        },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false },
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
    getGrowthColor(value) {
      return growthColor(value);
    },
    afterUpdateDate(e) {
      if (this.date?.start !== e.start && this.date?.end !== e.end) {
        this.date = e;
        this.updateLargeBar();
      }
    },

    async getData() {
      this.series = [];
      this.options.labels = [];
      this.loading = true;

      try {
        const { data } = await this.$axios({
          url: `/api/v1/dashboard${this.defaultQuery}`,
          method: "get",
        });
        if (data.status) {
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          originalStart.setHours(0, 0, 0, 0);
          originalEnd.setHours(23, 59, 59, 999);

          const filteredSeries = [];
          const filteredLabels = [];
          const previousSeries = [];

          // Calculate current period duration in days
          const daysDiff = Math.ceil(
            (originalEnd - originalStart) / (1000 * 60 * 60 * 24)
          );

          // Setup previous period range
          const previousEnd = new Date(originalStart);
          previousEnd.setDate(previousEnd.getDate() - 1);
          previousEnd.setHours(23, 59, 59, 999);

          const previousStart = new Date(previousEnd);
          previousStart.setDate(previousEnd.getDate() - (daysDiff - 1));
          previousStart.setHours(0, 0, 0, 0);

          if (Array.isArray(data.data.createdAt)) {
            data.data.createdAt.forEach((dateStr, index) => {
              const createdAt = new Date(dateStr);
              // Current period
              if (
                createdAt.getTime() >= originalStart.getTime() &&
                createdAt.getTime() <= originalEnd.getTime()
              ) {
                filteredSeries.push(data.data.series[index]);
                filteredLabels.push(data.data.labels[index]);
              }

              // Previous period
              if (
                createdAt.getTime() >= previousStart.getTime() &&
                createdAt.getTime() <= previousEnd.getTime()
              ) {
                previousSeries.push(data.data.series[index]);
              }
            });
          }
          // Compute total for current and previous
          const currentTotal = filteredSeries.reduce(
            (sum, val) => sum + val,
            0
          );
          const previousTotal = previousSeries.reduce(
            (sum, val) => sum + val,
            0
          );

          // Calculate growth
          const calculate = calculateGrowth(currentTotal, previousTotal);
          this.growth = calculate;

          // Chart binding
          this.series.push({
            name: this.title,
            data: filteredSeries,
          });
          this.options.labels = filteredLabels;
          this.options.yaxis.max = Math.max(...filteredSeries, 0);
          this.options.yaxis.min = Math.min(...filteredSeries, 0);
          this.total = currentTotal;
          this.growth = growth;
          this.loading = false;
        } else if (data.message) {
          this.$root.Notification.error(data.message);
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        }
      }
    },

    async updateLargeBar() {
      this.largeSeries = [];
      this.loadingLargeOptions = true;
      try {
        let url = this.defaultQuery.split("?")[0];
        const { data } = await this.$axios({
          url: `/api/v1/dashboard${url}?createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}`,
          method: "get",
        });

        if (data.status) {
          this.largeSeries.push({ name: this.title, data: data.data.series });
          this.largeOptions.labels = data.data.labels;
          this.largeOptions.xaxis.categories = data.data.labels;
          this.loadingLargeOptions = false;
        } else if (data.message)
          this.$root.Notification.error(response.data.message);
      } catch (e) {
        this.loadingLargeOptions = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    },
  },
};
</script>
