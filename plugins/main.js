import Vue from "vue";
import VueApexCharts from "vue-apexcharts";

// Register ApexCharts component globally
Vue.use(VueApexCharts);
Vue.component("apexchart", VueApexCharts);

// Optional mixin placeholder (currently empty)
Vue.mixin({
  methods: {},
});
