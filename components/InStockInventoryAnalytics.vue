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
                            <i class="fas" :class="differenceIcon"></i>
                            {{ differenceText }}
                        </span>
                    </div>
                </div>
            </div>
        </v-navigation-drawer>
    </div>
</template>

<script>
import VueApexCharts from 'vue-apexcharts';
import { getDateRange } from '~/utils/utils';

export default {
    components: {
        apexchart: VueApexCharts,
    },
    props: {
        title: {
            type: String,
            default: "Today In Stock",
        },
        data: {
            type: Array,
            default: () => ([]),
        },
        productName: {    // NEW prop to filter data by product
            type: String,
            default: null,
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
                "Today In Stock": "IN_STOCK",
                "Today Low Stock": "LOW_STOCK",
                "Today Out of Stock": "OUT_OF_STOCK",
            }
        }
    },
    // watch: {
    //     analytics: {
    //         handler(newVal) {
    //             if (newVal && Object.keys(newVal).length > 0) {
    //                 this.getData(this.activeTab);
    //             }
    //         },
    //         deep: true,
    //         immediate: true
    //     },
    //     activeTab(newVal) {
    //         this.getData(newVal);
    //     },
    // },
    // mounted() {
    //     this.getData(this.activeTab);
    // },
    watch: {
        activeTab: {
            immediate: true,
            handler() {
                this.updateChartData();
            }
        },
        data: {
            immediate: true,
            handler() {
                this.updateChartData();
            }
        }
    },
    methods: {
        changeTab(tab) {
            this.activeTab = tab;
        },
        formatQuantity(quantity) {
            return quantity ? `${quantity}` : '0';
        },
        filterDataByDateRange(data, startDate, endDate) {
            return data.filter(item => {
                const createdAt = new Date(item.createdAt);
                return createdAt >= startDate && createdAt <= endDate;
            });
        },
        groupByProductAndDate(data, start, end) {
            const result = {}; // { productId: { name, data: { date: quantity } } }

            data?.forEach(product => {
                const productId = product._id;
                const productName = product.name;
                const inventories = product.inventories || [];

                inventories.forEach(inv => {
                    const created = new Date(inv.createdAt);
                    if (created >= start && created <= end) {
                        const dateKey = moment(created).format("YYYY-MM-DD");
                        if (!result[productId]) {
                            result[productId] = {
                                name: productName,
                                data: {}
                            };
                        }
                        result[productId].data[dateKey] = (result[productId].data[dateKey] || 0) + (inv.addStock || 0);
                    }
                });
            });

            return result;
        },

        calculateTotalQuantity(groupedData) {
            return Object.values(groupedData).reduce((sum, val) => sum + val, 0);
        },
        getComparisonLabel() {
            switch (this.activeTab) {
                case 'today': return 'yesterday';
                case 'thisMonth': return 'last month';
                case 'lastMonth': return 'previous month';
                default: return 'previous period';
            }
        },

        updateChartData() {
            if (!this.data || this.data.length === 0) {
                this.barSeries = [];
                return;
            }
            console.log("this.data", this.data)

            // Filter data by product name if provided
            const filteredData = this.productName ? this.data.filter(p => p.name === this.productName) : this.data;

            // Get date ranges for current and previous periods
            const { startDate, endDate, compareStartDate, compareEndDate } = getDateRange(this.activeTab);

            // Group data by product and date for current and previous periods
            const currentGrouped = this.groupByProductAndDate(filteredData, startDate, endDate);
            const previousGrouped = this.groupByProductAndDate(filteredData, compareStartDate, compareEndDate);

            // Function to sum total addStock from daily grouped data
            const calcProductTotal = (dailyData) =>
                Object.values(dailyData).reduce((sum, val) => sum + val, 0);

            // Create series array with product totals for current and previous
            this.barSeries = Object.keys(currentGrouped).map(productId => {
                const currentProduct = currentGrouped[productId];
                const previousProduct = previousGrouped[productId];

                const currentTotal = currentProduct ? calcProductTotal(currentProduct.data) : 0;
                const previousTotal = previousProduct ? calcProductTotal(previousProduct.data) : 0;

                return {
                    name: currentProduct ? currentProduct.name : previousProduct?.name || "Unknown",
                    data: [currentTotal, previousTotal],
                };
            });

            // Add any previous period products missing in current period
            Object.keys(previousGrouped).forEach(productId => {
                if (!currentGrouped[productId]) {
                    const prevProduct = previousGrouped[productId];
                    this.barSeries.push({
                        name: prevProduct.name,
                        data: [0, calcProductTotal(prevProduct.data)],
                    });
                }
            });

            // Update chart x-axis categories
            this.barChartOptions = {
                ...this.barChartOptions,
                xaxis: {
                    categories: ['Current', 'Previous'],
                    labels: { rotate: -45, style: { fontWeight: 'bold' } }
                }
            };
        },

        updateTopProducts(data) {
            const productMap = {};
            console.log("data", data)
            data.forEach(item => {
                const productId = item.product?._id;
                if (!productMap[productId]) {
                    productMap[productId] = {
                        name: item.name,
                        totalStock: item.totalStock || 0,
                        latestTimestamp: moment(item.updatedAt)  // Keep as moment
                    };
                }

                productMap[productId].totalStock = item.totalStock || 0;

                const itemDate = moment(item.updatedAt);
                if (itemDate.isAfter(productMap[productId].latestTimestamp)) {
                    productMap[productId].latestTimestamp = itemDate;  // Keep as moment
                }
            });
            this.topProducts = Object.values(productMap)
                .sort((a, b) => b.totalStock - a.totalStock)
                .slice(0, 5);
            // Format only for display
            this.topProducts.forEach(product => {
                product.timestamp = product.latestTimestamp.format("DD MMM YYYY [at] h:mma");
            });
            // Update donut chart data (assuming orderQuantity is stored)
            this.donutSeries = this.topProducts.map(p => p.totalStock); // probably meant totalStock
            this.donutChartOptions.labels = this.topProducts.map(p => p.name);
        }

    }
    // methods: {
    //     changeTab(tab) {
    //         this.activeTab = tab;
    //     },
    //     formatQuantity(quantity) {
    //         if (!quantity) return '0 kg';
    //         return quantity >= 1 ? `${quantity} kg` : `${quantity * 1000} g`;
    //     },
    //     getData(tab) {
    //         const categoryData = this.analytics;
    //         const allData = categoryData.all || [];

    //         // Process top 5 products
    //         this.topProducts = [...allData]
    //             .sort((a, b) => (b.totalStock || 0) - (a.totalStock || 0))
    //             .slice(0, 5)
    //             .map(item => ({
    //                 ...item,
    //                 timestamp: item.updatedAt ? new Date(item.updatedAt).toLocaleString() : 'N/A'
    //             }));

    //         this.donutSeries = this.topProducts.map(item => item.totalStock || 0);
    //         this.donutChartOptions.labels = this.topProducts.map(item => item.name);

    //         // Process bar chart data
    //         let currentData = [];
    //         let previousData = [];
    //         let currentLabel = "Current";
    //         let previousLabel = "Previous";

    //         switch (tab) {
    //             case 'today':
    //                 currentData = categoryData.today || [];
    //                 previousData = []; // No yesterday data in current structure
    //                 currentLabel = "Today";
    //                 previousLabel = "Yesterday";
    //                 break;
    //             case 'thisMonth':
    //                 currentData = categoryData.thisMonth || [];
    //                 previousData = categoryData.lastMonth || [];
    //                 currentLabel = "This Month";
    //                 previousLabel = "Last Month";
    //                 break;
    //             case 'lastMonth':
    //                 currentData = categoryData.lastMonth || [];
    //                 previousData = []; // No previous month data in current structure
    //                 currentLabel = "Last Month";
    //                 previousLabel = "Previous Month";
    //                 break;
    //         }

    //         const currentTotal = currentData.reduce((sum, item) => sum + (item.totalStock || 0), 0);
    //         const previousTotal = previousData.reduce((sum, item) => sum + (item.totalStock || 0), 0);

    //         this.barSeries = [{
    //             name: "Stock Quantity",
    //             data: [currentTotal, previousTotal]
    //         }];

    //         this.barChartOptions = {
    //             ...this.barChartOptions,
    //             xaxis: {
    //                 ...this.barChartOptions.xaxis,
    //                 categories: [currentLabel, previousLabel]
    //             }
    //         };

    //         // Calculate difference text
    //         if (previousTotal > 0) {
    //             const diff = currentTotal - previousTotal;
    //             const percentage = Math.round((Math.abs(diff) / previousTotal) * 100);

    //             this.differenceText = `${Math.abs(diff).toFixed(2)} (${percentage}%) ${diff >= 0 ? 'more' : 'less'} than ${previousLabel.toLowerCase()}`;
    //             this.differenceIcon = diff >= 0 ? "fa-long-arrow-up text-success" : "fa-long-arrow-down text-danger";
    //         } else {
    //             this.differenceText = `No previous data available for comparison`;
    //             this.differenceIcon = "fa-equals text-muted";
    //         }
    //     },
    // }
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