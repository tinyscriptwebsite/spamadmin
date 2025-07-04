<!-- components/Timeline2.vue -->
<template>
    <v-navigation-drawer v-model="drawer" fixed right width="550" app>
        <div class="charts-slider-1 active" id="nc-timeline">
            <div class="charts-header mb-3">
                <p class="charts-title-1">{{ title }}</p>
                <a @click="drawer = false" class="charts-closer" title="Close">
                    <i class="fas fa-times"></i>
                </a>
            </div>

            <!-- Tabs Header -->

            <div class="d-flex justify-space-between mb-2 gap-2 border border-primary rounded-2 p-1">
                <button v-for="(tabName, index) in tabs" :key="index" @click="tab = index" :class="[
                    'px-4 w-100 py-2 rounded-2 border text-sm fw-semibold',
                    tab === index
                        ? 'bg-primary text-white'
                        : 'bg-white text-gray-600 border-0'
                ]" :style="tab !== index ? 'color: #6c757d' : ''">
                    {{ tabName }}
                </button>
            </div>

            <!-- Accordion Data based on Tab -->
            <div class="accordion cust-acc-1">
                <div v-for="(item, index) in filteredItems" :key="item.first" class="accordion-item">
                    <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
                        :data-bs-target="`#pq-acc-${index}`" aria-expanded="false" :aria-controls="`pq-acc-${index}`">
                        <div class="col-6 px-0">
                            <p class="pq-title-1">{{ item.first }}</p>
                        </div>
                        <div class="col-6 text-end">
                            <p class="pq-text-2 pe-4">{{ item.second }}</p>
                        </div>
                    </button>
                    <div :id="`pq-acc-${index}`" class="accordion-collapse collapse">
                        <div class="accordion-body">
                            <div v-for="detail in item.details" class="row mb-1">
                                <div class="d-flex justify-space-between align-lg-center py-0 my-0">
                                    <p class="pq-title-2 py-0 my-0">{{ detail.first }}</p>
                                    <p class="pq-title-2 fw-semibold py-0 my-0 pr-4">
                                        {{ detail.second }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </v-navigation-drawer>

</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
    title: String,
    items: Array, // should include status info inside each detail for filtering
    tabs: {
        type: Array,
        default: () => ['Paid', 'Unpaid'],
    },
    statusKeys: {
        type: Array,
        default: () => ['Paid', 'Unpaid'],
    }
});

const drawer = ref(false);
const tab = ref(0);

function openDrawer() {
    drawer.value = true;
}
defineExpose({ openDrawer });

// Filters for each tab
const filteredItems = computed(() => {
    const statusKey = props.statusKeys[tab.value].toLowerCase();
    return props.items
        ?.map((item) => {
            const filteredDetails = item.details?.filter((d) =>
                d?.status?.toLowerCase() === statusKey
            );
            if (!filteredDetails?.length) return null;

            return {
                first: item.first,
                second: statusKey === 'paid' ? `$${item.paidTotal}` : `$${item.unpaidTotal}`,
                details: filteredDetails,
            };
        })
        .filter(Boolean);
});

// const filteredItems = computed(() => {
//     const statusKey = props.statusKeys[tab.value].toLowerCase();
//     return props.items
//         ?.map((item) => {
//             const filteredDetails = item.details?.filter((d) =>
//                 d?.status?.toLowerCase() === statusKey
//             );
//             if (!filteredDetails?.length) return null;
//             return {
//                 ...item,
//                 details: filteredDetails,
//             };
//         })
//         .filter(Boolean);
// });
</script>
