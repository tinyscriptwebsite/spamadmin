<template>
    <div>
        <a @click="drawer = true" class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
            <div class="d-flex"><i class="fas fa-chart-simple me-1"></i> Analytics</div>
        </a>

        <v-navigation-drawer v-model="drawer" fixed right width="550" app>
            <div class="charts-slider-1 active" id="nc-timeline">
                <div class="charts-header mb-3 d-flex justify-content-between align-items-center">
                    <p class="charts-title-1 mb-0">{{ title }}</p>
                    <a @click="drawer = false" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
                </div>

                <div class="first-card p-3 shadow-sm rounded">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h5 class="mb-0 fw-semibold">Statistics</h5>
                        <div class="d-flex gap-3">
                            <span @click="changeTab('today')"
                                :class="['text-xs cursor-pointer', activeTab === 'today' ? 'fw-bold text-primary' : '']">
                                Today
                            </span>
                            <span @click="changeTab('thisMonth')"
                                :class="['text-xs cursor-pointer', activeTab === 'thisMonth' ? 'fw-bold text-primary' : '']">
                                This Month
                            </span>
                            <span @click="changeTab('lastMonth')"
                                :class="['text-xs cursor-pointer', activeTab === 'lastMonth' ? 'fw-bold text-primary' : '']">
                                Last Month
                            </span>
                        </div>
                    </div>

                    <apexchart type="bar" height="300" :options="barChartOptions" :series="barSeries" />

                    <div class="mt-2 mr-auto">
                        <span class="text-muted">
                            <i class="fas fa-long-arrow-up me-1 text-success"></i>
                            {{ differenceText }}
                        </span>
                    </div>
                </div>
                <div class="second-card p-3 shadow-sm rounded">
                    <h5 class="mb-3 fw-semibold">Top 5 In Stock</h5>

                    <!-- Donut Chart -->
                    <apexchart type="donut" height="300" :options="donutChartOptions" :series="donutSeries" />

                    <!-- Table -->
                    <div class="mt-4">
                        <table class="table table-borderless">
                            <thead>
                                <tr>
                                    <th class='text-start'>Product Name
                                    </th>
                                    <th class='text-start'>Date & Time
                                    </th>
                                    <th class='text-start'>Quantity
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in products" :key="index">
                                    <td class='text-start'>{{ item.name }}</td>
                                    <td class='text-start'>{{ item.timestamp }}</td>
                                    <td class='text-start'>{{ item.quantity }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </v-navigation-drawer>
    </div>
</template>

<script>
import ApexCharts from "vue-apexcharts";

export default {
    components: {
        apexchart: ApexCharts,
    },
    props: {
        title: {
            type: String,
            default: "In Stock",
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
            default: () => ["#F41482"],
        },
    },
    data() {
        return {
            drawer: false,
            activeTab: "today",
            differenceText: "300 (22%) more than yesterday",
            barChartOptions: {
                chart: {
                    type: "bar",
                    height: 300,
                    toolbar: { show: false },
                },
                colors: ["#0033cc", "#ffa500"],
                plotOptions: {
                    bar: {
                        horizontal: false,
                        columnWidth: "40%",
                        endingShape: "rounded",
                        distributed: true,
                        borderRadius: 5,
                    },
                },
                dataLabels: {
                    enabled: true,
                    style: {
                        colors: ["#000"],
                        fontWeight: "bold",
                    },
                },
                stroke: {
                    show: true,
                    width: 2,
                    colors: ["transparent"],
                },
                xaxis: {
                    categories: ["Today", "Yesterday"],
                    labels: {
                        style: {
                            fontWeight: "bold",
                        },
                    },
                },
                yaxis: {
                    title: {
                        text: "",
                    },
                },
                fill: {
                    opacity: 1,
                },
                tooltip: {
                    y: {
                        formatter: function (val) {
                            return `${val} kg`;
                        },
                    },
                },
                legend: {
                    show: false,
                },
            },
            barSeries: [
                {
                    name: "In Stock",
                    data: [1100, 800],
                },
            ],
            products: [
                {
                    name: "Product Name 1",
                    timestamp: "15 Jan 2025 at 10:23pm",
                    quantity: "20kg",
                },
                {
                    name: "Product Name 2",
                    timestamp: "15 Jan 2025 at 10:23pm",
                    quantity: "302gm",
                },
                {
                    name: "Product Name 3",
                    timestamp: "15 Jan 2025 at 10:23pm",
                    quantity: "13kg",
                },
                {
                    name: "Product Name 4",
                    timestamp: "15 Jan 2025 at 10:23pm",
                    quantity: "253kg",
                },
                {
                    name: "Product Name 5",
                    timestamp: "15 Jan 2025 at 10:23pm",
                    quantity: "640gm",
                },
            ],
            donutSeries: [20, 0.302, 13, 253, 0.64], // Matching order with products
            donutChartOptions: {
                labels: [
                    "Product Name 1",
                    "Product Name 2",
                    "Product Name 3",
                    "Product Name 4",
                    "Product Name 5",
                ],
                dataLabels: {
                    enabled: false,
                },
                legend: {
                    show: false, // We show custom table instead
                },
                colors: ["#6a78f2", "#46c1f1", "#84e39c", "#f9c56a", "#fd853a"],
                stroke: {
                    width: 1,
                },
                tooltip: {
                    y: {
                        formatter: function (val) {
                            return `${val}kg`;
                        },
                    },
                },
            },
        }
    },
    mounted() {
        this.getData()
    },
    methods: {
        changeTab(tab) {
            this.activeTab = tab;
            this.updateChartData(tab);
        },
        updateChartData(tab) {
            if (tab === "today") {
                this.series = [{ name: "In Stock", data: [1100, 800] }];
                this.differenceText = "300 (22%) more than yesterday";
                this.chartOptions.xaxis.categories = ["Today", "Yesterday"];
            } else if (tab === "thisMonth") {
                this.series = [{ name: "In Stock", data: [12000, 9500] }];
                this.differenceText = "2500 (26%) more than last month";
                this.chartOptions.xaxis.categories = ["This Month", "Last Month"];
            } else if (tab === "lastMonth") {
                this.series = [{ name: "In Stock", data: [9500, 8700] }];
                this.differenceText = "800 (9%) more than previous";
                this.chartOptions.xaxis.categories = ["Last Month", "Previous"];
            }
        },
        getData() {
            this.$axios({
                url: `/api/v1/inventory/stock`,
                method: "get",
            }).then((response) => {
                if (response.data.status) {
                    this.donutSeries = response.data.data.map((item) => item.quantity);
                    this.donutChartOptions.labels = response.data.data.map((item) => item.name);
                } else if (response.data.message)
                    this.$root.Notification.error(response.data.message);
            }).catch((e) => {
                if (e?.response?.data?.message)
                    this.$root.Notification.error(e.response.data.message);

            })
        }
    }
}   
</script>

<style scoped>
.first-card {
    border: 1px solid #ddd;
    background-color: #F2F2F2;
    border-radius: 15px !important;
}

.cursor-pointer {
    cursor: pointer;
}

.text-xs {
    font-size: 0.85rem;
}

.second-card {
    margin-top: 2rem;
    background: white;
    border: 1px solid #ddd;
    border-radius: 15px !important;
}

th {
    font-weight: 600;
}

td {
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
}
</style>
