<template>
    <div class="card rounded-4 p-3">
        <div class="card-header-1 row align-items-center">
            <div class="col-9">
                <p class="card-header-text-1 text-dark mb-0">
                    {{ title }}
                </p>
            </div>
            <div class="col-3 p-0">
                <v-fade-transition v-if="loading" hide-on-leave>
                    <v-skeleton-loader type="card-heading" loading />
                </v-fade-transition>
                <Timeline v-else-if="timelineData && timelineData.length > 0" :title="title" :items="timelineData" />
                <p v-else class="text-muted small">No data available</p>
            </div>
        </div>
        <div class="card-body-1 row align-items-center">
            <div class="col-9">
                <p class="title-1">
                    {{ formattedFirstValue }}
                </p>
            </div>
            <div class="col-3 text-center p-0">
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
            validator: (value) => {
                return true; // Change to false if validation fails
            }
        },
        stockTimeline: {
            type: Array,
            default: () => [],
            validator: (value) => {
                return true;
            }
        },
        soldTimeline: {
            type: Array,
            default: () => [],
            validator: (value) => {
                return true;
            }
        }
    },
    data() {
        return {
            loading: false,
            timelineData: [],
            cardData: {
                first: null,
                second: "",
            }
        };
    },
    computed: {
        formattedFirstValue() {
            if (this.cardData.first === null || this.cardData.first === undefined) return "N/A";

            if (this.title.includes('Cost') || this.title.includes('Amount')) {
                return `$${this.cardData.first}`;
            }
            if (this.title.includes('Quantity')) {
                return `${this.cardData.first}`;
            }
            return this.cardData.first;
        }
    },
    created() {
        this.setCardData();
        this.transformTimelineData();
    },
    watch: {
        inventory: {
            handler(newVal) {
                this.setCardData(newVal);
            },
            deep: true,
            immediate: true
        },
        stockTimeline(newVal) {
            this.transformTimelineData();
        },
        soldTimeline(newVal) {
            this.transformTimelineData();
        }
    },
    methods: {
        transformTimelineData() {
            this.loading = true;

            try {
                let rawData = [];
                if (this.title.includes('Purchased')) {
                    rawData = this.stockTimeline;
                } else {
                    rawData = this.soldTimeline;
                }

                if (!rawData || !Array.isArray(rawData)) {
                    this.timelineData = [];
                    return;
                }

                this.timelineData = rawData.map(item => {
                    const baseItem = {
                        first: item.date,
                        details: item.details?.map(detail => ({
                            first: this.getDetailFirstText(detail),
                            second: this.getDetailSecondText(detail)
                        })) || []
                    };

                    if (this.title.includes('Cost') || this.title.includes('Amount')) {
                        baseItem.second = `$${item.totalAmount || 0} (qty: ${item.totalQty || item.totalQuantity || 0} kg)`;
                    } else {
                        baseItem.second = `${item.totalQty || item.totalQuantity || 0} kg (cost: $${item.totalAmount || 0})`;
                    }

                    return baseItem;
                });

            } catch (error) {
                this.timelineData = [];
            } finally {
                this.loading = false;
            }
        },

        getDetailFirstText(detail) {
            if (this.title.includes('Purchased')) {
                return `${detail.product} - at ${detail.time} by ${detail.by}`;
            } else {
                return `#${detail._id?.slice(18, 24) || ''} ${detail.client} - at ${detail.time} by ${detail.by}`;
            }
        },

        getDetailSecondText(detail) {
            if (this.title.includes('Cost') || this.title.includes('Amount')) {
                return `$${detail.amount || 0} (qty: ${detail.qty || detail.quantity || 0} kg)`;
            } else {
                return `${detail.qty || detail.quantity || 0} kg (cost: $${detail.amount || 0})`;
            }
        },

        setCardData(inventory = this.inventory) {
            if (!inventory) {
                this.cardData = { first: null, second: "" };
                return;
            }

            const mappings = {
                "Purchased Inventory Cost": {
                    first: inventory.purchasedCost,
                    second: inventory.purchasedCostGrowth || "0%"
                },
                "Purchased Inventory Quantity": {
                    first: inventory.purchasedQuantity,
                    second: inventory.purchasedQuantityGrowth || "0%"
                },
                "Inventory Sold Amount": {
                    first: inventory.soldAmount,
                    second: inventory.soldAmountGrowth || "0%"
                },
                "Inventory Sold Quantity": {
                    first: inventory.soldQuantity,
                    second: inventory.soldQuantityGrowth || "0%"
                }
            };

            this.cardData = mappings[this.title] || { first: null, second: "" };
        }
    },
}
</script>