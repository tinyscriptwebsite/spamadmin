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
                        <p>{{ item.totalAmount }} ({{ item.totalQty }} )</p>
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
                        <span class="amount">{{ detail.amount }} ({{ detail.qty }} )</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        page: {
            type: Number,
        },
        pageCount: {
            type: Number,
            default: 0,
        },
        query: {
            type: String,
            default: '',
        },
        limit: {
            type: Number,
            default: '',
        },
    },
    data() {
        return {
            timeline: [],
        };
    },
    mounted() {
        this.getTimelineData();
    },
    methods: {
        async getTimelineData() {
            try {
                const res = await this.$axios({
                    url: `/api/v1/inventory/timeline?page=${this.page}&limit=${this.limit}&deleted=false${this.query}`, //&createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}
                    method: "get",
                });
                this.timeline = res.data.data.map((item) => ({
                    ...item,
                    totalAmount: `${item.totalQty} kg`,
                    totalQty: `cost: $${item.totalAmount}`,
                    details: item.details.map((detail) => ({
                        ...detail,
                        amount: `${detail.qty} kg`,
                        qty: `cost: $${detail.amount}`,
                    })),
                }))
            } catch (error) {
                console.error('Error fetching timeline data:', error);
            }
        },
        toggleExpand(index) {
            this.timeline[index].expanded = !this.timeline[index].expanded;
        },
    },
};
</script>

<style scoped>
.timeline-wrapper {
    padding-inline: 20px;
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


[
{
"date": "14 May 2025",
"totalAmount": 500,
"totalQty": 10,
"expanded": true,
"details": [
{
"name": "Wheat",
"time": "2:55pm",
"by": "admin@gmail.com",
"amount": 500,
"qty": 10
}
]
},
{
"date": "13 May 2025",
"totalAmount": 2100,
"totalQty": 210,
"expanded": false,
"details": [
{
"name": "Sugar",
"time": "2:00pm",
"by": "admin@gmail.com",
"amount": 100,
"qty": 10
},
{
"name": "Sugar",
"time": "1:46pm",
"by": "admin@gmail.com",
"amount": 0,
"qty": 100
},
{
"name": "Sugar",
"time": "1:45pm",
"by": "admin@gmail.com",
"amount": 1000,
"qty": 0
},
{
"name": "Sugar",
"time": "12:31pm",
"by": "admin@gmail.com",
"amount": 1000,
"qty": 100
}
]
}
]