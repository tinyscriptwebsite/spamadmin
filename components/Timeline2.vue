<template>
  <div>
    <v-navigation-drawer v-model="drawer" fixed right width="550" app>
      <div class="charts-slider-1 active" id="nc-timeline">
        <div class="charts-header mb-3">
          <p class="charts-title-1">{{ title }}</p>
          <a @click="drawer = false" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
        </div>

        <!-- <p v-if="extra" style="width: 78%; margin-inline: auto;"
          class="text-center mt-8 whitespace-pre-line fw-semibold mb-2">
          {{ extra }}
        </p> -->
        <div v-if="extra" class="accordion cust-acc-1 extra-timeline-accordion">
          <div class="accordion-item">
            <button class="accordion-button shadow-none" type="button" style="pointer-events: none; cursor: default; ">
              <div class="w-100 text-center">
                <p class="whitespace-pre-line fw-semibold mb-0" style="white-space: pre-line; color: #000;">
                  {{ extra }}
                </p>
              </div>
            </button>
          </div>
        </div>
        <div class="accordion cust-acc-1">
          <div v-for="(item, index) in items" :key="item.first" class="accordion-item">
            <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
              :data-bs-target="`#pq-acc-${index}`" aria-expanded="false" :aria-controls="`pq-acc-${index}`">
              <div class="col-6 px-0">
                <p class="pq-title-1">{{ item.first }}</p>
              </div>
              <div class="col-6 text-end">
                <p class="pq-text-2 pe-4">{{ item.second }}</p>
              </div>
            </button>
            <div :id="`pq-acc-${index}`" class="accordion-collapse collapse" style="">
              <div class="accordion-body">
                <div v-for="detail in item.details" class="row mb-1">
                  <div class="d-flex justify-space-between align-lg-center py-0 my-0">
                    <p class="pq-title-2 py-0 my-0">
                      {{ detail.first }}
                    </p>
                    <p class="pq-title-2 fw-semibold py-0 my-0 pr-4">
                      {{ detail.second }}
                    </p>
                  </div>
                  <div v-if="detail.third" class="d-flex justify-space-between align-lg-center py-0 my-0">
                    <p class="pq-title-2 py-0 my-0 ml-2">
                      {{ detail.third }}
                    </p>
                    <p class="pq-title-2 fw-semibold py-0 my-0 pr-4">
                      {{ detail.fourth }}
                    </p>
                  </div>
                  <div v-if="detail.fifth" class="d-flex justify-space-between align-lg-center py-0 my-0">
                    <p class="pq-title-2 py-0 my-0 ml-2">
                      {{ detail.fifth }}
                    </p>
                    <p class="pq-title-2 fw-semibold py-0 my-0 pr-4">
                      {{ detail.sixth }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-navigation-drawer>
    <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  title: String,
  items: Array,
  extra: String,
});

const drawer = ref(false);

// Expose this method to parent
function openDrawer() {
  drawer.value = true;
}
defineExpose({ openDrawer });
</script>

<style scoped>
/* Remove arrow icon from extra timeline accordion only */
.extra-timeline-accordion .accordion-button::after {
  display: none !important;
}

/* Set text color to black for extra content */
.extra-timeline-accordion .accordion-button p {
  color: #000 !important;
}
</style>
