<template>
    <div>
        <a @click="drawer = true" class="d-table ms-auto me-0 text-link-1 opacity-75 ao-analytics-opener border-0 mb-1">
            <i class="fas fa-chart-simple me-1"></i> <span>Analytics</span>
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
                    <h5 class="mb-3 fw-semibold">Top {{ topProducts.length }} {{ title }}</h5>

                    <!-- Donut Chart -->
                    <apexchart type="donut" height="300" :options="donutChartOptions" :series="donutSeries" />

                    <!-- Table -->
                    <div class="mt-4">
                        <table class="table table-borderless">
                            <thead>
                                <tr>
                                    <th v-for="(header, index) in headers" :key="index" class="text-start">
                                        {{ header }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in topProducts" :key="index">
                                    <td class="text-start">{{ item.firstValue }}</td>
                                    <td class="text-start">{{ item.secondValue }} {{ item.secondUnit }}</td>
                                    <td class="text-start">
                                        {{ item.isThirdKeyDate ? item.thirdValue : item.thirdUnit + ' ' +
                                            item.thirdValue }}
                                    </td>

                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </v-navigation-drawer>
        <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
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
            default: "Today Delivered",
        },
        data: {
            type: Array,
            default: () => ([]),
        },
        headers: { type: Array, default: () => [], },
        keys: {
            type: Object,
            required: true,
            default: () => ({}),
        },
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
                            return `${val}`;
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
                name: "Delivery",
                data: [0, 0]
            }],
            donutSeries: [{
                name: "Delivery",
                data: [0, 0]
            }],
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
                plotOptions: {
                    pie: {
                        donut: {
                            labels: {
                                show: false,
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
            tabMap: {
                "today": "Today",
                "thisMonth": "This Month",
                "lastMonth": "Last Month"
            }
        }
    },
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
                const createdAt = new Date(item.updatedAt);
                return createdAt >= startDate && createdAt <= endDate;
            });
        },
        calculateTotalQuantity(data) {
            return data.reduce((total, item) => total + 1, 0);
        },
        updateChartData() {
            if (!this.data || this.data.length === 0) return;

            const { startDate, endDate, compareStartDate, compareEndDate } = getDateRange(this.activeTab);

            // Filter data for current period and comparison period
            const currentData = this.filterDataByDateRange(this.data, startDate, endDate);
            const compareData = this.filterDataByDateRange(this.data, compareStartDate, compareEndDate);

            // Calculate totals
            const currentTotal = this.calculateTotalQuantity(currentData);
            const compareTotal = this.calculateTotalQuantity(compareData);

            // Update bar chart data
            this.barSeries = [{
                name: this.title,
                data: [currentTotal, compareTotal]
            }];

            // Update difference text and icon
            const difference = currentTotal - compareTotal;
            const percentage = compareTotal > 0 ? Math.abs((difference / compareTotal) * 100) : 0;

            if (difference > 0) {
                this.differenceIcon = "fa-arrow-up text-success";
                this.differenceText = `↑ ${difference} (${percentage.toFixed(0)}%) more than ${this.getComparisonLabel()}`;
            } else if (difference < 0) {
                this.differenceIcon = "fa-arrow-down text-danger";
                this.differenceText = `↓ ${Math.abs(difference)} (${percentage.toFixed(0)}%) less than ${this.getComparisonLabel()}`;
            } else {
                this.differenceIcon = "fa-equals text-muted";
                this.differenceText = `No change from ${this.getComparisonLabel()}`;
            }
            // Update donut chart with top products
            this.updateTopProducts(currentData);
        },
        getComparisonLabel() {
            switch (this.activeTab) {
                case 'today': return 'yesterday';
                case 'thisMonth': return 'last month';
                case 'lastMonth': return 'previous month';
                default: return 'previous period';
            }
        },
        updateTopProducts(data) {
            const productMap = {};
            const { idKey, firstKey, secondKey, thirdKey } = this.keys;

            const secondKeyLower = secondKey?.toLowerCase();
            const thirdKeyLower = thirdKey?.toLowerCase();

            const getUnit = (key) => {
                if (key?.includes('amount')) return '$';
                return '';
            };
            const secondUnit = getUnit(secondKeyLower);
            const thirdUnit = getUnit(thirdKeyLower);


            data.forEach((item) => {
                const productId = item[idKey];
                const firstValue = item?.[firstKey];
                const secondValue = item?.[secondKey] || 0;
                const thirdValue = item?.[thirdKey];

                const isDate = moment(secondValue, moment.ISO_8601, true).isValid();

                if (!productMap[productId]) {
                    productMap[productId] = {
                        firstValue,
                        secondValue: isDate
                            ? moment(secondValue).format("DD MMM YYYY [at] h:mma")
                            : secondValue,
                        thirdValue,
                        secondUnit,
                        thirdUnit,
                        isSecondKeyDate: isDate
                    };
                }
                if (
                    isDate &&
                    (!productMap[productId].latestTimestamp ||
                        moment(secondValue).isAfter(productMap[productId].latestTimestamp))
                ) {
                    productMap[productId].latestTimestamp = moment(secondValue);
                    productMap[productId].secondValue = moment(secondValue).format("DD MMM YYYY [at] h:mma");
                }
            });

            this.topProducts = Object.values(productMap)
                .sort((a, b) => b.secondValue - a.secondValue)
                .slice(0, 5);
            this.donutSeries = this.topProducts.map((p) =>
                p.isSecondKeyDate
                    ? Number(p.thirdValue)
                    : Number(p.secondValue)
            );
            this.donutChartOptions.labels = this.topProducts.map((p) => p.firstValue);
        }
        // updateTopProducts(data) {
        //     const productMap = {};
        //     data.forEach(item => {
        //         const productId = item._id;
        //         if (!productMap[productId]) {
        //             productMap[productId] = {
        //                 orderId: item.orderId,
        //                 receivedAmount: item.receivedAmount || 0,
        //                 totalStock: 0,
        //                 latestTimestamp: moment(item.updatedAt)  // Keep as moment
        //             };
        //         }

        //         productMap[productId].receivedAmount = item.receivedAmount || 0;

        //         const itemDate = moment(item.updatedAt);
        //         if (itemDate.isAfter(productMap[productId].latestTimestamp)) {
        //             productMap[productId].latestTimestamp = itemDate;  // Keep as moment
        //         }
        //     });
        //     this.topProducts = Object.values(productMap)
        //         .sort((a, b) => b.receivedAmount - a.receivedAmount)
        //         .slice(0, 5);
        //     // Format only for display
        //     this.topProducts.forEach(product => {
        //         product.timestamp = product.latestTimestamp.format("DD MMM YYYY [at] h:mma");
        //     });
        //     // Update donut chart data (assuming orderQuantity is stored)
        //     this.donutSeries = this.topProducts.map(p => p.receivedAmount); // probably meant receivedAmount
        //     this.donutChartOptions.labels = this.topProducts.map(p => p.orderId);
        // }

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