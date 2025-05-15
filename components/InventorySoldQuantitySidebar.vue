<template>
    <div class="timeline-wrapper">
        <div class="timeline">
            <div class="timeline-item" v-for="(item, index) in timeline" :key="index">
                <!-- Date and total -->
                <div class="timeline-header" @click="toggleExpand(index)">
                    <div class="timeline-dot"></div>
                    <div class="date-section">
                        <p>{{ item.date }}</p>
                    </div>
                    <div class="total-section">
                        <p>{{ formatCurrency(item.totalAmount) }} (qty: {{ item.totalQty }} kg)</p>
                    </div>
                    <div class="arrow">
                        <v-btn icon v-if="item.expanded">
                            <i class="fas fa-chevron-up"></i>

                        </v-btn>
                        <v-btn icon v-else>
                            <i class="fas fa-chevron-down"></i>

                        </v-btn>
                    </div>
                </div>

                <!-- Expanded details -->
                <div class="timeline-details" v-if="item.expanded">
                    <div class="detail-row" v-for="(detail, dIndex) in item.details" :key="dIndex">
                        <span>{{ detail.name }} - at {{ detail.time }} by {{ detail.by }}</span>
                        <span class="amount">{{ formatCurrency(detail.amount) }} (qty: {{ detail.qty }} kg)</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            timeline: [
                {
                    date: "12 Dec 2023",
                    totalAmount: 700000,
                    totalQty: 35,
                    expanded: true,
                    details: [
                        {
                            name: "Product F",
                            time: "8:00am",
                            by: "Dispatcher",
                            amount: 400000,
                            qty: 20,
                        },
                        {
                            name: "Product G",
                            time: "8:00am",
                            by: "Master",
                            amount: 100000,
                            qty: 5,
                        },
                    ],
                },
                {
                    date: "11 Dec 2023",
                    totalAmount: 700000,
                    totalQty: 35,
                    expanded: false,
                    details: [],
                },
                {
                    date: "10 Dec 2023",
                    totalAmount: 700000,
                    totalQty: 35,
                    expanded: false,
                    details: [],
                },
                {
                    date: "09 Dec 2023",
                    totalAmount: 700000,
                    totalQty: 35,
                    expanded: false,
                    details: [],
                },
            ],
        };
    },
    methods: {
        toggleExpand(index) {
            this.timeline[index].expanded = !this.timeline[index].expanded;
        },
        formatCurrency(value) {
            return "$" + value.toLocaleString();
        },
    },
};
</script>

<style scoped>
.timeline-wrapper {
    padding: 20px;
    max-width: 600px;
}

.timeline {
    position: relative;
    padding-left: 20px;
    border-left: 3px solid #e3eeff;
}

.timeline-item {
    position: relative;
    padding: 8px 0 8px 10px;
}

.timeline-dot {
    width: 14px;
    height: 14px;
    background-color: #e3eeff;
    border-radius: 50%;
    position: absolute;
    left: -2.75rem;
    top: 0.8rem;
}

.timeline-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    margin-bottom: 5px;
    position: relative;
}

.date-section {
    flex: 2;
}

.total-section {
    flex: 3;
    text-align: right;
}

.arrow {
    flex: 0 0 20px;
    text-align: right;
}

.timeline-details {
    padding-left: 0.9rem;
}

.detail-row {
    display: flex;
    justify-content: space-between;
    margin: 2px 0;
    font-size: 0.9rem;
    color: #444;
}

.amount {
    font-weight: 500;
    margin-right: 2.6rem;
}
</style>
