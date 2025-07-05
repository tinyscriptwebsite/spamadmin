<template>
    <div class="card rounded-4 p-3">
        <div class="card-header-1 row align-items-center">
            <div class="col-8">
                <p class="title-2">Inventory Health</p>
            </div>
            <div class="col-4">
                <nuxt-link to="/inventories/product-summary"
                    class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0">View
                    All</nuxt-link>
            </div>
        </div>
        <div class="card-body-1 row row-cols-md-5 mt-3">
            <div class="col flex-grow-1 text-center">
                <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
                    Stock Value
                </p>
                <p class="co-title-2 text-center">${{ stockValue || 0 }}</p>
            </div>
            <div class="col flex-grow-1 text-center">
                <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
                    Added Stock
                </p>
                <p class="co-title-2 text-center">{{ formatWeight(addedStock || 0) }}</p>
            </div>
            <div class="col flex-grow-1 text-center">
                <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
                    Low Stock
                </p>
                <p class="co-title-2 text-center">{{ formatWeight(lowStock || 0) }}</p>
            </div>
            <div class="col flex-grow-1 text-center">
                <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
                    Out of Stock
                </p>
                <p class="co-title-2 text-center">{{ outOfStockTimes || 0 }} Hrs</p>
            </div>
            <div class="col flex-grow-1 text-center">
                <p class="card-header-text-1 fw-medium text-center text-dark opacity-75">
                    Sold Quantity
                </p>
                <p class="co-title-2 text-center">{{ formatWeight(soldQuantity || 0) }}</p>
            </div>
        </div>
    </div>
</template>

<script>
import { formatWeight } from '~/utils/utils';

export default {
    props: {
        defaultQuery: {
            type: String,
            default: "",
        },
        originalStart: {
            type: [String, Date],
            required: true,
        },
        originalEnd: {
            type: [String, Date],
            required: true,
        },
    },
    data() {
        return {
            formatWeight,
            loading: false,
            data: [],
            allData: [],
            stockValue: 0,
            addedStock: 0,
            lowStock: 0,
            outOfStockTimes: 0,
            soldQuantity: 0,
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
        async getData() {
            this.data = undefined;
            this.loading = true;
            console.log("Fetching Inventory Health Data", this.defaultQuery);
            try {
                const { data } = await this.$axios({
                    url: `/api/v1/dashboard/inventory-health${this.defaultQuery}`,
                    method: "get",
                });
                this.loading = false;
                if (data.status) {
                    this.allData = data.data;
                    const originalStart = new Date(this.originalStart);
                    const originalEnd = new Date(this.originalEnd);
                    originalStart.setHours(0, 0, 0, 0);
                    originalEnd.setHours(23, 59, 59, 999);
                    this.data = this.allData.filter(order => {
                        const createdAt = new Date(order.createdAt);
                        return createdAt >= originalStart && createdAt <= originalEnd;
                    });
                    const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);
                    this.stockValue = sumByKey("stockValue", this.data);
                    this.addedStock = sumByKey("addedStock", this.data);
                    this.lowStock = sumByKey("lowStock", this.data);
                    this.outOfStockTimes = sumByKey("outOfStockTimes", this.data);
                    this.soldQuantity = sumByKey("soldQuantity", this.data);

                } else if (data.message) this.$root.Notification.error(response.data.message);
            } catch (e) {
                this.loading = false;
                if (e?.response?.data?.message)
                    this.$root.Notification.error(e.response.data.message);
            }
        },
    },
};
</script>

<style></style>
