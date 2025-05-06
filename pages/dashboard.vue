<template>
  <div class="row">
    <div class="col-12 mb-4 d-flex align-center justify-space-between">
      <h1 class="title-1">👋 Hi {{ $auth?.user?.data?.fullName }}</h1>
      <datepicker-component @update="afterUpdateDate" />
    </div>
    <div class="col-3 mb-4">
      <a
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#tmr-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">This month's Revenue</p>
            <p class="title-1">$7,825</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart1"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <a
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#te-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Total Expenses</p>
            <p class="title-1">$1,908</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart2"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart
        v-if="date"
        title="Paid Collections"
        :colors="['#36B4EC']"
        colorsOffset0="#7BD6FE"
        colorsOffset100="#ACE5FF"
        :defaultQuery="`/paid-collection?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart
        v-if="date"
        :defaultDatePickerItem="date.position"
        title="Unpaid Collections"
        :colors="['#FBD53F']"
        colorsOffset0="#FFE88B"
        colorsOffset100="#FFF0B6"
        :defaultQuery="`/unpaid-collection?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart
        v-if="date"
        :defaultDatePickerItem="date.position"
        title="Total Orders"
        :colors="['#0066FF']"
        colorsOffset0="#5297FF"
        colorsOffset100="#AFCFFF"
        :defaultQuery="`/total-orders?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div class="col-3 mb-4">
      <dashboard-chart
        v-if="date"
        :defaultDatePickerItem="date.position"
        title="Total Deliveries"
        :colors="['#4CAF50']"
        colorsOffset0="#61BB64"
        colorsOffset100="#8EEC91"
        :defaultQuery="`/total-deliveries?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div class="col-3 mb-4">
      <a
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#ti-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Total inventory</p>
            <p class="title-1">4,578 kg</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart7"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div v-if="date" class="col-3 mb-4">
      <dashboard-chart
        :defaultDatePickerItem="date.position"
        title="Total Clients"
        :defaultQuery="`/total-clients?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">Inventory Health</p>
          </div>
          <div class="col-4">
            <nuxt-link
              to="/inventories/product-summary"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</nuxt-link
            >
          </div>
        </div>
        <div class="card-body-1 row row-cols-md-5 mt-3">
          <div class="col flex-grow-1 text-center">
            <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
              Stock Value
            </p>
            <p class="co-title-2 text-center">$124,578</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
              Added Stock
            </p>
            <p class="co-title-2 text-center">578 kg</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
              Low Stock
            </p>
            <p class="co-title-2 text-center">78 kg</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
              Out of Stock
            </p>
            <p class="co-title-2 text-center">21:30 Hrs</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
              Sold Quantity
            </p>
            <p class="co-title-2 text-center">458 kg</p>
          </div>
        </div>
      </div>
    </div>
    <div v-if="date" class="col-6 mb-4">
      <order-health
        :defaultQuery="`?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div v-if="date" class="col-12 mb-4">
      <dashboard-average-orders
        :defaultQuery="`?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div v-if="date" class="col-8 mb-4">
      <dashboard-driver-status
        :defaultQuery="`?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div v-if="date" class="col-4 mb-4">
      <dashboard-deliveries
        :defaultQuery="`?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div v-if="date" class="col-6 mb-4">
      <geo-performance
        :defaultQuery="`?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div v-if="date" class="col-6 mb-4">
      <most-selling-area
        :defaultQuery="`?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div v-if="date" class="col-4 mb-4">
      <top-selling-products
        :defaultQuery="`&createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div v-if="date" class="col-4 mb-4">
      <driver-performance
        :defaultQuery="`?createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
    <div v-if="date" class="col-4 mb-4">
      <new-clients
        :defaultQuery="`&createdAt[gte]=${date.start}&createdAt[lte]=${date.end}`"
      />
    </div>
  </div>
</template>

<script>
export default {
  layout: "dashboard",

  beforeCreate() {
    this.$store.commit("page/updateTitle", "Dashboard");
  },
  data() {
    return {
      date: null,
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
      dashchart2options: {
        series: [{ name: "Total Expenses", data: [350, 415, 269, 300, 289, 300, 431] }],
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
        colors: ["#1EBBAA"],
        fill: {
          type: "gradient",
          gradient: {
            shade: "light",
            type: "vertical",
            shadeIntensity: 0.5,
            gradientToColors: ["#1EBBAA"],
            inverseColors: false,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100],
            colorStops: [
              { offset: 0, color: "#7CE8DC", opacity: 1 },
              { offset: 100, color: "#ADFCF3", opacity: 1 },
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

      const dashchart2 = new ApexCharts(
        document.querySelector("#dashchart2"),
        this.dashchart2options
      );
      dashchart2.render();

      const dashchart7 = new ApexCharts(
        document.querySelector("#dashchart7"),
        this.dashchart7options
      );
      dashchart7.render();
    }
  },
  methods: {
    afterUpdateDate(e) {
      this.date = e;
    },
  },
};
</script>
