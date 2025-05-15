<template>
    <Timeline :timeline="timeline" @toggle-expand="toggleExpand" />
</template>

<script>
import Timeline from "@/components/Timeline.vue"; // Adjust path if needed

export default {
    components: { Timeline },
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
                const res = await this.$axios.get(`/api/v1/inventory/timeline?page=${this.page}&limit=${this.limit}&deleted=false${this.query}`);
                this.timeline = res.data.data.map((item) => ({
                    first: item.date,
                    second: `$${item.totalAmount} (qty: ${item.totalQty} kg)`,
                    expanded: false,
                    details: item.details.map((detail) => ({
                        first: `${detail.name} - at ${detail.time} by ${detail.by}`,
                        second: `$${detail.amount} (qty: ${detail.qty} kg)`
                    })),
                }));
            } catch (err) {
                console.error("Timeline fetch error", err);
            }
        },
        toggleExpand(index) {
            this.timeline[index].expanded = !this.timeline[index].expanded;
        },
    },
    props: {
        page: Number,
        pageCount: Number,
        query: {
            type: String,
            default: '',
        },
        limit: Number,
    }
};
</script>
