<template>
    <div class="row gx-3">
        <div class="col-3 mb-3">
            <div class="card rounded-4 p-3">
                <div class="card-header-1 row align-items-center">
                    <div class="col-8">
                        <p class="card-header-text-1 text-dark mb-0">
                            Purchased Inventory Cost
                        </p>
                    </div>
                    <div class="col-4 p-0">
                        <v-fade-transition v-if="loading" hide-on-leave>
                            <v-skeleton-loader type="card-heading" loading />
                        </v-fade-transition>
                        <Timeline v-else-if="
                            state.purchasedCost && state?.purchasedCost?.timeline.length > 0
                        " :items="state.purchasedCost?.timeline" title="Added Product (Purchased Inventory Cost)" />
                    </div>
                </div>
                <div class="card-body-1 row align-items-center">
                    <div class="col-9">
                        <p class="title-1">${{ state.purchasedCost.value }}</p>
                    </div>
                    <div :class="`col-3 text-center p-0 ${getGrowthColor(
                        state?.purchasedCost?.growth
                    )}`">
                        <p class="card-header-text-2">{{ state.purchasedCost.growth }}%</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3 mb-3">
            <div class="card rounded-4 p-3">
                <div class="card-header-1 row align-items-center">
                    <div class="col-9">
                        <p class="card-header-text-1 text-dark mb-0">
                            Purchased Inventory Quantity
                        </p>
                    </div>
                    <div class="col-3 p-0">
                        <v-fade-transition v-if="loading" hide-on-leave>
                            <v-skeleton-loader type="card-heading" loading />
                        </v-fade-transition>
                        <Timeline v-else-if="
                            state.purchasedQuantity &&
                            state?.purchasedQuantity?.timeline.length > 0
                        " title="Purchased Quantity" :items="state.purchasedQuantity?.timeline" />
                    </div>
                </div>
                <div class="card-body-1 row align-items-center">
                    <div class="col-9">
                        <p class="title-1">
                            {{ state.purchasedQuantity.value }}
                        </p>
                    </div>
                    <div :class="`col-3 text-center p-0 ${getGrowthColor(
                        state?.purchasedQuantity?.growth
                    )}`">
                        <p class="card-header-text-2">
                            {{ state.purchasedQuantity.growth }}%
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3 mb-3">
            <div class="card rounded-4 p-3">
                <div class="card-header-1 row align-items-center">
                    <div class="col-9">
                        <p class="card-header-text-1 text-dark mb-0">
                            Inventory Sold Amount
                        </p>
                    </div>
                    <div class="col-3 p-0">
                        <v-fade-transition v-if="loading" hide-on-leave>
                            <v-skeleton-loader type="card-heading" loading />
                        </v-fade-transition>
                        <Timeline v-else-if="state.SoldCost && state.SoldCost?.timeline?.length > 0" title="Sold Cost"
                            :items="state.SoldCost?.timeline" />
                    </div>
                </div>
                <div class="card-body-1 row align-items-center">
                    <div class="col-9">
                        <p class="title-1">${{ state.SoldCost.value }}</p>
                    </div>
                    <div :class="`col-3 text-center p-0 ${getGrowthColor(
                        state?.SoldCost?.growth
                    )}`">
                        <p class="card-header-text-2">{{ state.SoldCost.growth }}%</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3 mb-3">
            <div class="card rounded-4 p-3">
                <div class="card-header-1 row align-items-center">
                    <div class="col-9">
                        <p class="card-header-text-1 text-dark mb-0">
                            Inventory Sold Quantity
                        </p>
                    </div>
                    <div class="col-3 p-0">
                        <v-fade-transition v-if="loading" hide-on-leave>
                            <v-skeleton-loader type="card-heading" loading />
                        </v-fade-transition>
                        <Timeline v-else-if="
                            state.SoldQuantity && state.SoldQuantity?.timeline?.length > 0
                        " title="Sold Quantity" :items="state.SoldQuantity.timeline" />
                    </div>
                </div>
                <div class="card-body-1 row align-items-center">
                    <div class="col-9">
                        <p class="title-1">
                            {{ state.SoldQuantity.value }}
                        </p>
                    </div>
                    <div :class="`col-3 text-center p-0 ${getGrowthColor(
                        state?.SoldQuantity?.growth
                    )}`">
                        <p class="card-header-text-2">{{ state.SoldQuantity.growth }}%</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import {
    calculateGrowth,
    fixed4Quantity,
    fixedQuantity,
    formatWeight,
    groupArrayByDate,
    growthColor,
} from "~/utils/utils";
import moment from "moment";

export default {
    components: {
        InventoryReport: () => import("~/components/InventoryReport.vue"),
    },
    props: {
        date: {
            type: Object,
        },
    },
    mounted() {
        // If no date is provided, initialize with default date range
        if (!this.date || Object.keys(this.date).length === 0) {
            const defaultDate = {
                start: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toISOString(),
                end: new Date().toISOString()
            };
            this.afterUpdateDate(defaultDate);
        } else {
            this.afterUpdateDate(this.date);
        }
    },
    watch: {
        date(newVal) {
            console.log(newVal)
            if (newVal && newVal.start && newVal.end) {
                this.afterUpdateDate(newVal);
            }
        },
    },
    data() {
        return {
            state: {
                purchasedCost: {
                    value: 0,
                    growth: "",
                    timeline: [],
                },
                purchasedQuantity: {
                    value: 0,
                    growth: "",
                    timeline: [],
                },
                SoldCost: {
                    value: 0,
                    growth: "",
                    timeline: [],
                },
                SoldQuantity: {
                    value: 0,
                    growth: "",
                    timeline: [],
                },
            },
            inventoryList: [],
            orderList: [],
            productsList: [],
            inventoryAllList: [],
            orderAllList: [],
            productsAllList: [],
            loading: false,
            page: 1,
            limit: 500,
            pageCount: 0,
            start: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000),
            end: new Date(),
            originalStart: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000),
            originalEnd: new Date(),
        };
    },
    methods: {
        afterUpdateDate(selectedDate) {
            if (!selectedDate || !selectedDate.start || !selectedDate.end) {
                console.warn('Invalid date range provided to ProductSummery component');
                return;
            }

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
            this.getData();
        },
        getGrowthColor(value) {
            return growthColor(value);
        },
        getData() {
            this.loading = true;
            this.$axios({
                url: `/api/v1/product/summary?page=${this.page}&limit=${this.limit}&deleted=false&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
                method: "get",
            })
                .then((response) => {
                    this.loading = false;
                    if (response.data.status) {
                        this.inventoryAllList = response.data.inventory || [];
                        this.orderAllList = response.data.order || [];
                        this.productsAllList = response.data.products || [];

                        // Filter to show only orders within original selected range
                        const originalStart = new Date(this.originalStart);
                        const originalEnd = new Date(this.originalEnd);
                        originalStart.setHours(0, 0, 0, 0);
                        originalEnd.setHours(23, 59, 59, 999);

                        this.inventoryList = this.inventoryAllList.filter((inventory) => {
                            const createdAt = new Date(inventory.createdAt);
                            return createdAt >= originalStart && createdAt <= originalEnd;
                        });
                        this.orderList = this.orderAllList.filter((order) => {
                            const createdAt = new Date(order.createdAt);
                            return createdAt >= originalStart && createdAt <= originalEnd;
                        });
                        this.productsList = this.productsAllList.filter((product) => {
                            const createdAt = new Date(product.createdAt);
                            return createdAt >= originalStart && createdAt <= originalEnd;
                        });

                        // Filter data for the previous same-sized range
                        const previousStart = new Date(originalStart);
                        previousStart.setDate(
                            originalStart.getDate() -
                            (originalEnd - originalStart) / (1000 * 60 * 60 * 24)
                        );

                        const previousEnd = new Date(originalStart);
                        previousEnd.setDate(originalStart.getDate() - 1);

                        previousStart.setHours(0, 0, 0, 0);
                        previousEnd.setHours(23, 59, 59, 999);

                        const previousPeriodInventorys = this.inventoryAllList.filter(
                            (inventory) => {
                                const createdAt = new Date(inventory.createdAt);
                                return createdAt >= previousStart && createdAt <= previousEnd;
                            }
                        );
                        const previousPeriodOrders = this.orderAllList.filter((order) => {
                            const createdAt = new Date(order.createdAt);
                            return createdAt >= previousStart && createdAt <= previousEnd;
                        });

                        const sumbyKey = (key, list) =>
                            list.reduce((total, date) => total + (date[key] || 0), 0);
                        const purchasedCostValue = sumbyKey(
                            "stockCost",
                            this.inventoryList
                        );
                        const purchasedQuantityValue = sumbyKey(
                            "addStock",
                            this.inventoryList
                        );

                        const soldCostValue = sumbyKey("orderAmount", this.orderList);
                        const soldQuantityValue = sumbyKey("orderQuantity", this.orderList);

                        const purchasedCostValuePre = sumbyKey(
                            "stockCost",
                            previousPeriodInventorys
                        );
                        const purchasedQuantityValuePre = sumbyKey(
                            "addStock",
                            previousPeriodInventorys
                        );
                        const soldCostValuePre = sumbyKey(
                            "orderAmount",
                            previousPeriodOrders
                        );
                        const soldQuantityValuePre = sumbyKey(
                            "orderQuantity",
                            previousPeriodOrders
                        );

                        const purchasedCostGrowth = calculateGrowth(
                            purchasedCostValue,
                            purchasedCostValuePre
                        );
                        const purchasedQuantityGrowth = calculateGrowth(
                            purchasedQuantityValue,
                            purchasedQuantityValuePre
                        );
                        const soldCostGrowth = calculateGrowth(
                            soldCostValue,
                            soldCostValuePre
                        );
                        const soldQuantityGrowth = calculateGrowth(
                            soldQuantityValue,
                            soldQuantityValuePre
                        );
                        const dateWiseOrders = groupArrayByDate(this.orderList);
                        const dateWiseInventorys = groupArrayByDate(this.inventoryList);

                        this.state = {
                            purchasedCost: {
                                value: purchasedCostValue,
                                growth: purchasedCostGrowth,
                                timeline: dateWiseInventorys.map((dateWiseinevory) => {
                                    return {
                                        first: dateWiseinevory.date,
                                        second: `$${dateWiseinevory.orders.reduce(
                                            (total, order) => total + order.stockCost,
                                            0
                                        )} (qty: ${formatWeight(
                                            dateWiseinevory.orders.reduce(
                                                (total, order) => total + order.addStock,
                                                0
                                            )
                                        )})`,
                                        details: dateWiseinevory.orders.map((order) => {
                                            return {
                                                first: `${order.product.name} - at ${moment(
                                                    order.createdAt
                                                ).format("hh:mma")} By ${order.creator.fullName}`,
                                                second: `$${order.stockCost} (qty: ${formatWeight(
                                                    order.addStock
                                                )})`,
                                            };
                                        }),
                                    };
                                }),
                            },
                            purchasedQuantity: {
                                value: formatWeight(purchasedQuantityValue),
                                growth: purchasedQuantityGrowth,
                                timeline: dateWiseInventorys.map((dateWiseinevory) => {
                                    return {
                                        first: dateWiseinevory.date,
                                        second: `${formatWeight(
                                            dateWiseinevory.orders.reduce(
                                                (total, order) => total + order.addStock,
                                                0
                                            )
                                        )} (cost: $${dateWiseinevory.orders.reduce(
                                            (total, order) => total + order.stockCost,
                                            0
                                        )})`,
                                        details: dateWiseinevory.orders.map((order) => {
                                            return {
                                                first: `${order.product.name} - at ${moment(
                                                    order.createdAt
                                                ).format("hh:mma")} By ${order.creator.fullName}`,
                                                second: `${formatWeight(order.addStock)} (cost: $${order.stockCost
                                                    })`,
                                            };
                                        }),
                                    };
                                }),
                            },
                            SoldCost: {
                                value: soldCostValue,
                                growth: soldCostGrowth,
                                timeline: dateWiseOrders.map((dateWiseOrder) => {
                                    return {
                                        first: dateWiseOrder.date,
                                        second: `$${dateWiseOrder.orders.reduce(
                                            (total, order) => total + order.orderAmount,
                                            0
                                        )} (qty: ${formatWeight(
                                            dateWiseOrder.orders.reduce(
                                                (total, order) => total + order.orderQuantity,
                                                0
                                            )
                                        )})`,
                                        details: dateWiseOrder.orders.map((order) => {
                                            return {
                                                first: `#${order.orderId} - ${order.client.fullName
                                                    } - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName
                                                    }`,
                                                second: `$${order.orderAmount} (qty: ${formatWeight(
                                                    order.orderQuantity
                                                )})`,
                                            };
                                        }),
                                    };
                                }),
                            },
                            SoldQuantity: {
                                value: formatWeight(soldQuantityValue),
                                growth: soldQuantityGrowth,
                                timeline: dateWiseOrders.map((dateWiseOrder) => {
                                    return {
                                        first: dateWiseOrder.date,
                                        second: `${formatWeight(
                                            dateWiseOrder.orders.reduce(
                                                (total, order) => total + order.orderQuantity,
                                                0
                                            )
                                        )} (cost: $${dateWiseOrder.orders.reduce(
                                            (total, order) => total + order.receivedAmount,
                                            0
                                        )})`,
                                        details: dateWiseOrder.orders.map((order) => {
                                            return {
                                                first: `#${order.orderId} - ${order.client.fullName
                                                    } - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName
                                                    }`,
                                                second: `${formatWeight(order.orderQuantity)} (cost: $${order.receivedAmount
                                                    })`,
                                            };
                                        }),
                                    };
                                }),
                            },
                        };
                    } else if (response.data.message) {
                        this.$root.Notification.error(response.data.message);
                    }
                })
                .catch((e) => {
                    this.loading = false;
                    console.error('Error fetching product summary data:', e);
                    if (e?.response?.data?.message) {
                        this.$root.Notification.error(e.response.data.message);
                    } else {
                        this.$root.Notification.error('Failed to load product summary data. Please try again.');
                    }
                    // Reset state to prevent template errors
                    this.state = {
                        purchasedCost: { value: 0, growth: "", timeline: [] },
                        purchasedQuantity: { value: 0, growth: "", timeline: [] },
                        SoldCost: { value: 0, growth: "", timeline: [] },
                        SoldQuantity: { value: 0, growth: "", timeline: [] },
                    };
                });
        },
    },
};
</script>
