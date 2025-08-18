<template>
  <div class="row">
    <div class="col-12 mb-4 d-flex align-center justify-space-between">
      <h1 class="title-1">👋 Hi {{ $auth?.user?.data?.fullName }}</h1>
      <datepicker-component @update="afterUpdateDate" />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart v-if="start && end" :defaultDatePickerItem="start.position" title="Total Revenue"
        :colors="['#9266F7']" colorOffset0="#C5ACFF" colorOffset100="#D4C1FF"
        :defaultQuery="`/total-revenue?createdAt[gte]=${start}&createdAt[lte]=${end}`" :isCurrency="true"
        :originalStart=originalStart :originalEnd="originalEnd" />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart v-if="start && end" :defaultDatePickerItem="start.position" title="Total Expenses"
        :colors="['#1EBBAA']" colorOffset0="#7CE8DC" colorOffset100="#ADFCF3"
        :defaultQuery="`/total-expenses?createdAt[gte]=${start}&createdAt[lte]=${end}`" :isCurrency="true"
        :originalStart=originalStart :originalEnd="originalEnd" />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart v-if="start && end" title="Paid Collections" :colors="['#36B4EC']" colorOffset0="#7BD6FE"
        colorOffset100="#ACE5FF" :defaultQuery="`/paid-collection?createdAt[gte]=${start}&createdAt[lte]=${end}`"
        :isCurrency="true" :originalStart=originalStart :originalEnd="originalEnd" />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart v-if="start && end" :defaultDatePickerItem="start.position" title="Unpaid Collections"
        :colors="['#FBD53F']" colorOffset0="#FFE88B" colorOffset100="#FFF0B6"
        :defaultQuery="`/unpaid-collection?createdAt[gte]=${start}&createdAt[lte]=${end}`" :isCurrency="true"
        :originalStart=originalStart :originalEnd="originalEnd" />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart v-if="start && end" :defaultDatePickerItem="start.position" title="Total Orders"
        :colors="['#0066FF']" colorOffset0="#5297FF" colorOffset100="#AFCFFF"
        :defaultQuery="`/total-orders?createdAt[gte]=${start}&createdAt[lte]=${end}`" :originalStart=originalStart
        :originalEnd="originalEnd" />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart v-if="start && end" :defaultDatePickerItem="start.position" title="Total Deliveries"
        :colors="['#4CAF50']" colorOffset0="#61BB64" colorOffset100="#8EEC91"
        :defaultQuery="`/total-deliveries?createdAt[gte]=${start}&createdAt[lte]=${end}`" :originalStart=originalStart
        :originalEnd="originalEnd" />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart v-if="start && end" :isQuantity="true" :defaultDatePickerItem="start.position"
        title="Total inventory" :colors="['#841F65']" colorOffset0="#A04D87" colorOffset100="#BC8FAE"
        :defaultQuery="`/total-inventories?createdAt[gte]=${start}&createdAt[lte]=${end}`" :originalStart=originalStart
        :originalEnd="originalEnd" />
    </div>
    <div v-if="start && end" class="col-3 mb-4">
      <dashboard-chart :defaultDatePickerItem="start.position" title="Total Clients"
        :defaultQuery="`/total-clients?createdAt[gte]=${start}&createdAt[lte]=${end}`" />
    </div>
    <div v-if="date" class="col-6 mb-4">
      <InventoryHealth :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}`" :originalStart=originalStart
        :originalEnd="originalEnd" />
    </div>
    <div v-if="date" class="col-6 mb-4">
      <order-health :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}`" :originalStart=originalStart
        :originalEnd="originalEnd" />
    </div>
    <div v-if="date" class="col-12 mb-4">
      <dashboard-average-orders :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}`"
        :originalStart=originalStart :originalEnd="originalEnd" />
    </div>
    <div v-if="date" class="col-8 mb-4">
      <dashboard-driver-status :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}`"
        :originalStart=originalStart :originalEnd="originalEnd" />
    </div>
    <div v-if="date" class="col-4 mb-4">
      <dashboard-deliveries :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}`"
        :originalStart=originalStart :originalEnd="originalEnd" />
    </div>
    <div v-if="date" class="col-6 mb-4">
      <geo-performance :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}`" />
    </div>
    <div v-if="date" class="col-6 mb-4">
      <most-selling-area :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}`" :originalStart=originalStart
        :originalEnd="originalEnd" />
    </div>
    <div v-if="date" class="col-4 mb-4">
      <top-selling-products :defaultQuery="`&createdAt[gte]=${start}&createdAt[lte]=${end}`"
        :originalStart=originalStart :originalEnd="originalEnd" />
    </div>
    <div v-if="date" class="col-4 mb-4">
      <driver-performance :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}`" :originalStart=originalStart
        :originalEnd="originalEnd" />
    </div>
    <div v-if="date" class="col-4 mb-4">
      <new-clients :defaultQuery="`&createdAt[gte]=${start}&createdAt[lte]=${end}`" :originalStart=originalStart
        :originalEnd="originalEnd" />
    </div>
  </div>
</template>

<script>
export default {
  layout: "dashboard",
  components: {
    InventoryHealth: () => import('~/components/InventoryHealth.vue')
  },

  beforeCreate() {
    this.$store.commit("page/updateTitle", "Dashboard");
  },
  data() {
    return {
      date: null,
      start: null,
      end: null,
      originalStart: null,
      originalEnd: null,
      dashchart1options: {
        series: [{ name: "Total Revenue", data: [350, 415, 269, 300, 289, 300, 431] }],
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
        colors: ["#9266F7"],
        fill: {
          type: "gradient",
          gradient: {
            shade: "light",
            type: "vertical",
            shadeIntensity: 0.5,
            gradientToColors: ["#9266F7"],
            inverseColors: false,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100],
            colorStops: [
              { offset: 0, color: "#C5ACFF", opacity: 1 },
              { offset: 100, color: "#D4C1FF", opacity: 1 },
            ],
          },
        },
        tooltip: { y: { formatter: (val) => "$" + val } },
        labels: [
          "1 Feb 2025",
          "2 Feb 2025",
          "3 Feb 2025",
          "4 Feb 2025",
          "5 Feb 2025",
          "6 Feb 2025",
          "7 Feb 2025",
        ],
        xaxis: {
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
        },
        yaxis: {
          min: 0,
          max: 450,
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
        },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false },
      },
      dashchart7options: {
        series: [{ name: "Total Inventory", data: [350, 415, 269, 300, 289, 300, 431] }],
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
        colors: ["#841F65"],
        fill: {
          type: "gradient",
          gradient: {
            shade: "light",
            type: "vertical",
            shadeIntensity: 0.5,
            gradientToColors: ["#841F65"],
            inverseColors: false,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100],
            colorStops: [
              { offset: 0, color: "#A04D87", opacity: 1 },
              { offset: 100, color: "#BC8FAE", opacity: 1 },
            ],
          },
        },
        tooltip: { y: { formatter: (val) => val + " kg" } },
        labels: [
          "1 Feb 2025",
          "2 Feb 2025",
          "3 Feb 2025",
          "4 Feb 2025",
          "5 Feb 2025",
          "6 Feb 2025",
          "7 Feb 2025",
        ],
        xaxis: {
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
        },
        yaxis: {
          min: 0,
          max: 450,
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
    if (process.client) {
      // Ensure this runs only on the client side
      const ApexCharts = require("apexcharts");

      // Render all charts
      const dashchart1 = new ApexCharts(
        document.querySelector("#dashchart1"),
        this.dashchart1options
      );
      dashchart1.render();

      const dashchart7 = new ApexCharts(
        document.querySelector("#dashchart7"),
        this.dashchart7options
      );
      dashchart7.render();
    }
  },
  methods: {
    afterUpdateDate(selectedDate) {
      this.date = selectedDate;
      const end = new Date(selectedDate.end);
      const originalStart = new Date(selectedDate.start);

      // Save original range for later filtering
      this.originalStart = new Date(originalStart);
      this.originalEnd = new Date(end);
      // Calculate duration (in days)
      const durationInMs = end - originalStart;
      const durationInDays = Math.ceil(durationInMs / (1000 * 60 * 60 * 24));

      // Set 3x range
      const newStart = new Date(end);
      newStart.setDate(end.getDate() - durationInDays * 3);

      newStart.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);

      this.start = newStart;
      this.end = end;
    },

  },
};
</script>
