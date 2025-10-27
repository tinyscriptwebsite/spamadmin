<template>
  <div>
    <!-- Use a named slot for the trigger button -->
    <slot name="trigger" :openDrawer="openDrawer">
      <v-btn
        text
        @click="drawer = true"
        class="black--text d-flex align-center justify-center"
        rounded
      >
        <div class="d-flex"><i class="fas fa-eye me-1"></i> View</div>
        <v-divider />
      </v-btn>
    </slot>

    <v-navigation-drawer v-model="drawer" fixed right width="550" app>
      <div class="charts-slider-1 active" id="nc-timeline">
        <div class="charts-header mb-3">
          <p class="charts-title-1">{{ title }}</p>
          <a @click="drawer = false" class="charts-closer" title="Close"
            ><i class="fas fa-times"></i
          ></a>
        </div>
        <div class="accordion cust-acc-1">
          <div
            v-for="(item, index) in items"
            :key="item.first"
            class="accordion-item"
          >
            <button
              class="accordion-button shadow-none collapsed"
              type="button"
              data-bs-toggle="collapse"
              :data-bs-target="`#pq-acc-${index}`"
              aria-expanded="false"
              :aria-controls="`pq-acc-${index}`"
            >
              <div
                class="pq-header-row"
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: start;
                  width: 92%;
                "
              >
                <div class="pq-title-1">
                  {{ item.first }}
                </div>
                <div
                  class="pq-text-2 text-end ps-3"
                  style="word-break: break-word"
                >
                  {{ item.second }}
                </div>
              </div>
            </button>
            <div :id="`pq-acc-${index}`" class="accordion-collapse collapse">
              <div class="accordion-body">
                <div v-for="detail in item.details" class="mb-2">
                  <div
                    class="pq-detail-row"
                    style="
                      display: grid;
                      grid-template-columns: 1fr auto;
                      align-items: start;
                    "
                  >
                    <div class="pq-title-2 pe-2 text-start">
                      {{ detail.first }}
                    </div>
                    <div
                      class="pq-title-2 fw-semibold text-end ps-3 relative mr-7 right-10"
                      style="word-break: break-word"
                    >
                      {{ detail.second || "" }}
                    </div>
                  </div>
                  <div
                    v-if="detail.third"
                    class="d-flex justify-space-between align-lg-center py-0 my-0"
                  >
                    <p class="pq-title-2 py-0 my-0">
                      {{ detail.third }}
                    </p>
                    <p class="pq-title-2 fw-semibold py-0 my-0 relative mr-7 right-10">
                      {{ detail.fourth }}
                    </p>
                  </div>
                  <div
                    v-if="detail.fifth"
                    class="d-flex justify-space-between align-lg-center py-0 my-0"
                  >
                    <p class="pq-title-2 py-0 my-0">
                      {{ detail.fifth }}
                    </p>
                    <p class="pq-title-2 fw-semibold py-0 my-0 relative mr-7 right-10">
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
});

const drawer = ref(false);

// Expose this method to parent
function openDrawer() {
  drawer.value = true;
}
defineExpose({ openDrawer });
</script>
