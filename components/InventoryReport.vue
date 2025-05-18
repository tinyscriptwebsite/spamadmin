<template>
    <div class="card rounded-4 p-3">
        <div class="card-header-1 row align-items-center">
            <div class="col-9">
                <p class="card-header-text-1 text-dark mb-0">
                    {{ title }}
                </p>
            </div>
            <div class="col-3 ![&_button]:p-0">
                <v-fade-transition v-if="loading" hide-on-leave>
                    <v-skeleton-loader type="card-heading" loading />
                </v-fade-transition>
                <Timeline v-else-if="data && data.length > 0 && !loading" :title="title" :items="data" />
                <p v-else class="text-muted small">No data available</p>
            </div>
        </div>
        <div class="card-body-1 row align-items-center">
            <div class="col-9">
                <p class="title-1" v-if="cardData.first !== null && cardData.first !== undefined">
                    {{ cardData.first }}
                </p>
            </div>
            <div class="col-3 text-end">
                <p class="card-header-text-2 text-green-1" v-if="cardData.second">
                    {{ cardData.second }}
                </p>
            </div>
        </div>
    </div>
</template>

<script>
import Timeline from './Timeline.vue';

export default {
    components: { Timeline },
    props: {
        classText: {
            type: String,
            default: "text-blue-1",
        },
        title: {
            type: String,
            default: "Purchased Inventory Cost",
        },
        color: {
            type: String,
            default: "",
        },
        defaultQuery: {
            type: String,
            default: "",
        },
        inventory: {
            type: Object,
            default: () => ({}),
        },
    },
    data() {
        return {
            loading: false,
            data: [],
            cardData: {
                first: "",
                second: "",
            }
        };
    },
    mounted() {
        this.setCardData();
        this.getReport();
    },
    watch: {
        inventory: {
            handler(newVal) {
                if (newVal) {
                    this.setCardData(newVal);
                }
            },
            immediate: true,
        },
    },
    methods: {
        async getReport() {
            this.loading = true;
            this.data = [];

            try {
                const endpoints = {
                    "Purchased Inventory Cost": `/api/v1/inventory/timeline${this.defaultQuery}`,
                    "Purchased Inventory Quantity": `/api/v1/inventory/timeline${this.defaultQuery}`,
                    "Inventory Sold Amount": `/api/v1/inventory/sold/timeline${this.defaultQuery}`,
                    "Inventory Sold Quantity": `/api/v1/inventory/sold/timeline${this.defaultQuery}`,
                };

                if (!endpoints[this.title]) {
                    throw new Error(`No endpoint defined for ${this.title}`);
                }

                const response = await this.$axios({
                    url: endpoints[this.title],
                    method: "get",
                });

                if (!response?.data?.status) {
                    throw new Error(response?.data?.message || "Failed to fetch data");
                }
                this.data = this.transformData(response.data.data);
            } catch (error) {
                console.error("Error fetching report:", error);
                this.$root.Notification.error(error.response?.data?.message || error.message || "An error occurred");
                this.data = [];
            } finally {
                this.loading = false;
            }
        },
        transformData(rawData) {
            if (!rawData || !Array.isArray(rawData)) return [];

            switch (this.title) {
                case "Purchased Inventory Cost":
                    return rawData.map(item => ({
                        first: item.date,
                        second: `$${item.totalAmount} (qty: ${item.totalQty} kg)`,
                        details: item.details?.map(detail => ({
                            first: `${detail.name} - at ${detail.time} by ${detail.by}`,
                            second: `$${detail.amount} (qty: ${detail.qty} kg)`
                        })) || []
                    }));

                case "Purchased Inventory Quantity":
                    return rawData.map(item => ({
                        first: item.date,
                        second: `${item.totalQty}kg (cost: $${item.totalAmount})`,
                        details: item.details?.map(detail => ({
                            first: `${detail.name} - at ${detail.time} by ${detail.by}`,
                            second: `${detail.qty}kg (cost: $${detail.amount})`
                        })) || []
                    }));
                case "Inventory Sold Amount":
                    return rawData.map(item => ({
                        first: item.date,
                        second: `$${item.totalAmount} (qty: ${item.totalQuantity} kg)`,
                        details: item.details?.map(detail => ({
                            first: `#${detail._id.slice(18, 24)
                                } ${detail.client} - at ${detail.time} by ${detail.by}`,
                            second: `$${detail.amount} (qty: ${detail.quantity}kg)`
                        })) || []
                    }));
                case "Inventory Sold Quantity":
                    return rawData.map(item => ({
                        first: item.date,
                        second: `${item.totalQuantity}kg (cost: $${item.totalAmount})`,
                        details: item.details?.map(detail => ({
                            first: `#${detail._id.slice(18, 24)
                                } ${detail.client} - at ${detail.time} by ${detail.by}`,
                            second: `${detail.quantity}kg (cost: $${detail.amount})`
                        })) || []
                    }));
                default:
                    return rawData;
            }
        },
        setCardData(inventory = this.inventory) {
            if (!inventory?.inStock) {
                this.cardData = { first: "N/A", second: "" };
                return;
            }
            const mappings = {
                "Purchased Inventory Cost": {
                    first: "$" + inventory.purchasedCost || 0,
                    second: inventory.purchasedCostGrowth || "0%"
                },
                "Purchased Inventory Quantity": {
                    first: inventory.purchasedQuantity || 0,
                    second: inventory.purchasedQuantityGrowth || "0%"
                },
                "Inventory Sold Amount": {
                    first: "$" + inventory.soldAmount || 0,
                    second: inventory.soldAmountGrowth || "0%"
                },
                "Inventory Sold Quantity": {
                    first: inventory.soldQuantity || 0,
                    second: inventory.soldQuantityGrowth || "0%"
                }
            };
            this.cardData = mappings[this.title] || { first: "N/A", second: "" };
        }
    }
}
</script>