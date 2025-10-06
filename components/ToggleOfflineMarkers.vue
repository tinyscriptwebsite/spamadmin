<!-- <template>
  <div :class="{
    'map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 ': true,
    active: offlineIsActive,
  }" style="flex-basis: none ! important; width: fit-content;" @click="toggleOfflineMarkers">
    <div class="map-holder-1-info-holder-2-item-dp-holder">
      <img v-if="offlineIsActive" src="/images/offline-icon-1-bright.webp" width="40" height="40" alt="offline"
        class="d-block mw-100 h-auto me-3" />
      <img v-else src="/images/offline-icon-1.webp" width="40" height="40" alt="offline"
        class="d-block mw-100 h-auto me-3" />
    </div>
    <div class="map-holder-1-info-holder-2-item-cntn-holder">
      <p class="fw-semibold">
        Offline <strong class="fw-extrabold">{{ total }}</strong>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    total: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      offlineIsActive: false,
    };
  },
  watch: {
    offlineIsActive(newVal) {
      this.$emit("toggle", newVal);
    },
  },
  mounted() {
    this.$emit("toggle", false);
  },
  methods: {
    toggleOfflineMarkers() {
      this.offlineIsActive = !this.offlineIsActive;
    },
  },
};
</script> -->

<template>
  <div
    :class="{
      'map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 ': true,
      active: offlineIsActive,
    }"
    :style="{
      background: offlineIsActive ? '#292b29' : 'white',
      color: offlineIsActive ? 'white' : 'black',
      width: 'fit-content !important',
      cursor: 'pointer',
      padding: '4px 8px',
      borderRadius: '4px',
    }"
    @click="toggleOfflineMarkers"
  >
    <div class="">
      <p class="fw-semibold">
        Offline <strong class="fw-extrabold">{{ total }}</strong>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    total: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      offlineIsActive: false,
    };
  },
  watch: {
    offlineIsActive(newVal) {
      this.$emit("toggle", newVal);
    },
  },
  mounted() {
    this.$emit("toggle", false);
  },
  methods: {
    toggleOfflineMarkers() {
      this.offlineIsActive = !this.offlineIsActive;
    },
  },
};
</script>
