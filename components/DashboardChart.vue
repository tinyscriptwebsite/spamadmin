<template>
  <v-card
    max-height="180"
    height="180"
    flat
    @click="dialog = true"
    class="rounded-4 overflow-hidden text-decoration-none slider-1-opener d-flex align-center justify-center"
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
              <a @click="dialog = false" title="Close"><i class="fas fa-times"></i></a>
            </div>
            <div class="large-chart-holder-1 border rounded-3 p-3">
              <div class="d-flex align-center justify-end">
                <datepicker-component
                  :defaultItem="defaultDatePickerItem"
                  @update="afterUpdateDate"
                />
              </div>
              <apexchart
                id="lo"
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
          <p class="title-1">{{ total }}</p>
        </div>
        <!-- <div class="col-4 py-2 px-4 text-end">
        <p class="card-header-text-2 text-red-1">-22%</p>
      </div> -->
        <div class="col-12">
          <div class="custom-chart-holder1">
            <apexchart v-if="!loading" :options="options" :series="series"></apexchart>
          </div>
        </div>
      </div>
    </div>
  </v-card>
</template>

<script>
export default {
  props: {
    defaultDatePickerItem: {
      type: Number,
      default: 5,
    },
    title: {
      type: String,
      default: "Total Clients",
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
      dialog: false,
      loading: false,
      loadingLargeOptions: false,
      date: undefined,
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
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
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
    dialog(newVal) {
      if (newVal && this.date) this.updateLargeBar();
    },
  },
  methods: {
    afterUpdateDate(e) {
      this.date = e;
      this.updateLargeBar();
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
          this.series.push({ name: this.title, data: data.data.series });
          this.options.labels = data.data.labels;
          this.options.yaxis.max = data.data.max;
          this.options.yaxis.min = data.data.min;
          this.total = data.data.total;
          this.loading = false;
        } else if (data.message) this.$root.Notification.error(response.data.message);
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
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
        } else if (data.message) this.$root.Notification.error(response.data.message);
      } catch (e) {
        console.log(e);
        this.loadingLargeOptions = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    },
  },
};
</script>
