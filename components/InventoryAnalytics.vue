<template>
    <div>
        <a @click="drawer = true" class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
            <div class="d-flex"><i class="fas fa-chart-simple me-1"></i> Analytics</div>
        </a>

        <v-navigation-drawer v-model="drawer" fixed right width="550" app>
            <div class="charts-slider-1 active" id="nc-timeline">
                <div class="charts-header mb-3 d-flex justify-content-between align-items-center">
                    <p class="charts-title-1 mb-0">{{ tabMap[activeTab] + " " + title }}</p>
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
                            <i class="fas" :class="differenceIcon"></i>
                            {{ differenceText }}
                        </span>
                    </div>
                </div>
                <div class="second-card p-3 shadow-sm rounded">
                    <h5 class="mb-3 fw-semibold">Top {{ topProducts.length }} In Stock</h5>

                    <!-- Donut Chart -->
                    <apexchart type="donut" height="300" :options="donutChartOptions" :series="donutSeries" />

                    <!-- Table -->
                    <div class="mt-4">
                        <table class="table table-borderless">
                            <thead>
                                <tr>
                                    <th class='text-start'>Product Name</th>
                                    <th class='text-start'>Date & Time</th>
                                    <th class='text-start'>Quantity</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in topProducts" :key="index">
                                    <td class='text-start'>{{ item.name }}</td>
                                    <td class='text-start'>{{ item.timestamp }}</td>
                                    <td class='text-start'>{{ formatQuantity(item.totalStock) }}</td>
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
import VueApexCharts from 'vue-apexcharts';

export default {
    components: {
        apexchart: VueApexCharts,
    },
    props: {
        title: {
            type: String,
            default: "Today In Stock",
        },
        analytics: {
            type: Object,
            default: () => ({}),
        }
    },
    data() {
        return {
            drawer: false,
            activeTab: "today",
            differenceText: "Loading comparison data...",
            differenceIcon: "fa-equals text-muted",
            topProducts: [],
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
                    formatter: function (val) {
                        return val > 0 ? val : '';
                    },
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
                    categories: ["Current", "Previous"],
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
                    labels: {
                        formatter: function (val) {
                            return val.toFixed(0);
                        }
                    }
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
                responsive: [{
                    breakpoint: 480,
                    options: {
                        chart: {
                            width: '100%'
                        }
                    }
                }]
            },
            barSeries: [{
                name: "Stock Quantity",
                data: [0, 0]
            }],
            donutSeries: [],
            donutChartOptions: {
                labels: [],
                dataLabels: {
                    enabled: false,
                },
                legend: {
                    show: false,
                },
                colors: ["#6a78f2", "#46c1f1", "#84e39c", "#f9c56a", "#fd853a"],
                stroke: {
                    width: 1,
                },
                tooltip: {
                    y: {
                        formatter: function (val) {
                            return `${val} kg`;
                        },
                    },
                },
                plotOptions: {
                    pie: {
                        donut: {
                            labels: {
                                show: true,
                                total: {
                                    show: true,
                                    label: 'Total',
                                    formatter: function (w) {
                                        return w.globals.seriesTotals.reduce((a, b) => a + b, 0).toFixed(2) + ' kg'
                                    }
                                }
                            }
                        }
                    }
                }
            },
            titleMap: {
                "In Stock": "IN_STOCK",
                "Low Stock": "LOW_STOCK",
                "Out of Stock": "OUT_OF_STOCK",
            },
            tabMap: {
                "today": "Today",
                "thisMonth": "This Month",
                "lastMonth": "Last Month"
            }
        }
    },
    watch: {
        analytics: {
            handler(newVal) {
                if (newVal && Object.keys(newVal).length > 0) {
                    this.getData(this.activeTab);
                }
            },
            deep: true,
            immediate: true
        },
        activeTab(newVal) {
            this.getData(newVal);
        },
    },
    mounted() {
        this.getData(this.activeTab);
    },
    methods: {
        changeTab(tab) {
            this.activeTab = tab;
        },
        formatQuantity(quantity) {
            if (!quantity) return '0 kg';
            return quantity >= 1 ? `${quantity} kg` : `${quantity * 1000} g`;
        },
        getData(tab) {
            if (this.$route.path !== "product-summary") this.getPageData(tab);
            const categoryKey = this.titleMap[this.title];
            if (!categoryKey || !this.analytics || !this.analytics[categoryKey]) {
                return;
            }

            const categoryData = this.analytics[categoryKey];
            const tabData = categoryData[tab] || [];
            const allData = categoryData.all || [];

            // Process top 5 products
            this.topProducts = [...allData]
                .sort((a, b) => (b.totalStock || 0) - (a.totalStock || 0))
                .slice(0, 5)
                .map(item => ({
                    ...item,
                    timestamp: item.createdAt ? new Date(item.createdAt).toLocaleString() : 'N/A'
                }));

            this.donutSeries = this.topProducts.map(item => item.totalStock || 0);
            this.donutChartOptions.labels = this.topProducts.map(item => item.name);

            // Process bar chart data
            let currentData = [];
            let previousData = [];
            let currentLabel = "Current";
            let previousLabel = "Previous";

            switch (tab) {
                case 'today':
                    currentData = categoryData.today || [];
                    previousData = []; // No yesterday data in current structure
                    currentLabel = "Today";
                    previousLabel = "Yesterday";
                    break;
                case 'thisMonth':
                    currentData = categoryData.thisMonth || [];
                    previousData = categoryData.lastMonth || [];
                    currentLabel = "This Month";
                    previousLabel = "Last Month";
                    break;
                case 'lastMonth':
                    currentData = categoryData.lastMonth || [];
                    previousData = []; // No previous month data in current structure
                    currentLabel = "Last Month";
                    previousLabel = "Previous Month";
                    break;
            }

            const currentTotal = currentData.reduce((sum, item) => sum + (item.totalStock || 0), 0);
            const previousTotal = previousData.reduce((sum, item) => sum + (item.totalStock || 0), 0);

            this.barSeries = [{
                name: "Stock Quantity",
                data: [currentTotal, previousTotal]
            }];

            this.barChartOptions = {
                ...this.barChartOptions,
                xaxis: {
                    ...this.barChartOptions.xaxis,
                    categories: [currentLabel, previousLabel]
                }
            };

            // Calculate difference text
            if (previousTotal > 0) {
                const diff = currentTotal - previousTotal;
                const percentage = Math.round((Math.abs(diff) / previousTotal) * 100);

                this.differenceText = `${Math.abs(diff).toFixed(2)} (${percentage}%) ${diff >= 0 ? 'more' : 'less'} than ${previousLabel.toLowerCase()}`;
                this.differenceIcon = diff >= 0 ? "fa-long-arrow-up text-success" : "fa-long-arrow-down text-danger";
            } else {
                this.differenceText = `No previous data available for comparison`;
                this.differenceIcon = "fa-equals text-muted";
            }
        },
        getPageData() {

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

.text-link-1 {
    color: #0033cc;
    text-decoration: none;
}

.text-link-1:hover {
    text-decoration: underline;
}

.charts-closer {
    color: #666;
    font-size: 1.2rem;
}

.charts-closer:hover {
    color: #333;
}

.charts-title-1 {
    font-weight: 600;
    font-size: 1.1rem;
    color: #333;
}
</style>