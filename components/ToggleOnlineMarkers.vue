<!-- <template>
  <div :class="{
    'map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 ': true,
    active: onlineIsActive,
  }" style="flex-basis: none ! important; width: fit-content;" @click="toggleOnlineMarkers">
    <div class="map-holder-1-info-holder-2-item-dp-holder">
      <img v-if="!onlineIsActive" src="/images/online-icon-1.webp" width="40" height="40" alt="online"
        class="d-block mw-100 h-auto me-3" />
      <img v-else src="/images/online-icon-1-bright.webp" width="40" height="40" alt="online"
        class="d-block mw-100 h-auto me-3" />
    </div>
    <div class="map-holder-1-info-holder-2-item-cntn-holder w-fit">
      <p class="fw-semibold">
        Online <strong class="fw-extrabold">{{ total }}</strong>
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
      onlineIsActive: true,
    };
  },
  watch: {
    onlineIsActive(newVal) {
      this.$emit("toggle", newVal);
    },
  },
  mounted() {
    this.$emit("toggle", true, false);
  },
  methods: {
    toggleOnlineMarkers() {
      this.onlineIsActive = !this.onlineIsActive;
      this.$emit("toggle", this.onlineIsActive, true);
    },
  },
};
</script> -->


<template>
  <div
    :class="{
      'map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 ': true,
      active: onlineIsActive,
    }"
    :style="{
      background: onlineIsActive ? '#2db53f' : 'white',
      color: onlineIsActive ? 'white' : 'black',
      width: 'fit-content !important',
      cursor: 'pointer',
      padding: '4px 8px',
      borderRadius: '4px',
    }"
    @click="toggleOnlineMarkers"
  >
    <div
      :style="{ color: onlineIsActive ? 'var(--primary)' : 'var(--secondary)' }"
      class=""
    >
      <p class="fw-semibold">
        Online <strong class="fw-extrabold">{{ total }}</strong>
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
      onlineIsActive: true,
    };
  },
  watch: {
    onlineIsActive(newVal) {
      this.$emit("toggle", newVal);
    },
  },
  mounted() {
    this.$emit("toggle", true, false);
  },
  methods: {
    toggleOnlineMarkers() {
      this.onlineIsActive = !this.onlineIsActive;
      this.$emit("toggle", this.onlineIsActive, true);
    },
  },
};
</script>
