<template>
    <div>
        <slot name="trigger" :openDrawer="openDrawer">
            <!-- Fallback if no slot is provided -->
            <a @click="drawer = true" class="text-link-1 opacity-75">View</a>
        </slot>
        <v-navigation-drawer :hide-overlay="true" v-model="drawer" fixed right width="450" app>
            <div class="slider-1 active">
                <div class="charts-header mb-3">
                    <p class="charts-title-1 d-flex align-items-center">
                        <img src="/images/complaint-icon-2.svg" width="20" height="20" alt="Blocked" class="me-2" />
                        Complaints <span class="px-1">({{ items.length }})</span>
                    </p>
                    <a class="slider-1-closer" title="Close" @click="drawer = false"><i class="fas fa-times"></i></a>
                </div>
                <div>
                    <div v-for="item in items" :key="item._id">
                        <div class="complaint-item mb-3 text-decoration-none text-black d-block">
                            <div class="d-flex align-center justify-space-between flex-row">
                                <p class="fw-semibold text-nowrap">{{ item.first || "-" }}</p>
                                <small>{{ new Date(item.second).toDateString() }} <br />
                                    {{
                                        new Date(item.second).toLocaleTimeString("ca", {
                                            hourCycle: "h12",
                                        })
                                    }}<br />
                                    <!-- {{ $timeAgo.format(new Date(item.second)) }} -->
                                </small>
                            </div>
                            <p class="text-1 text-left my-1">{{ item.description }}</p>
                        </div>
                    </div>
                    <v-divider />
                </div>
                <p class="text-left" v-if="items.length === 0">
                    No complaint here yet...
                </p>
            </div>
        </v-navigation-drawer>
        <div v-if="drawer" @click="drawer = false" class="backdrop"></div>

    </div>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({
    title: String,
    items: Array
})
const drawer = ref(false)
// Expose this method to parent
function openDrawer() {
    drawer.value = true
}
defineExpose({ openDrawer })
</script>
