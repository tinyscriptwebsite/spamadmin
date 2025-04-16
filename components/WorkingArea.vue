<template>
  <div id="cards-container" class="my-1">
    <div class="card-container">
      <div class="card rounded-4 p-3 shadow-none border map-card">
        <div class="form-group mb-3">
          <div class="d-flex align-center justify-space-between py-1">
            <label class="fw-medium opacity-50 mb-1" for="">Area Code </label>
            <a
              v-if="showRemove"
              @click="$emit('remove')"
              class="text-decoration-underline"
              >remove
            </a>
          </div>
          <input
            v-model="postalCode"
            type="text"
            class="form-control shadow-none"
            placeholder="Enter Postal code"
          />
        </div>
        <div :id="mapKey" class="map-container"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    mapKey: {
      type: String,
      default: "",
    },
    showRemove: {
      type: Boolean,
      default: false,
    },
    initValue: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      map: undefined,
      postalCode: "",
      polygon: undefined,
    };
  },
  watch: {
    postalCode(newVal) {
      if (newVal.length < 3) return;

      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ address: newVal }, (results, status) => {
        if (status === "OK" && results.length > 0) {
          const result = results[0];

          this.map.setCenter(result.geometry.location);

          if (this.polygon) {
            this.polygon.setMap(null);
          }

          // Handle boundary coordinates for accurate highlight
          if (result.geometry.bounds) {
            const ne = result.geometry.bounds.getNorthEast();
            const sw = result.geometry.bounds.getSouthWest();

            // Request exact geometry boundaries for more accuracy
            const coords = [
              { lat: ne.lat(), lng: ne.lng() },
              { lat: ne.lat(), lng: sw.lng() },
              { lat: sw.lat(), lng: sw.lng() },
              { lat: sw.lat(), lng: ne.lng() },
            ];

            const bounds = new google.maps.LatLngBounds();
            this.polygon = new google.maps.Polygon({
              paths: coords,
              strokeColor: "#FF0000",
              strokeOpacity: 0.8,
              strokeWeight: 2,
              fillColor: "#FF0000",
              fillOpacity: 0.2,
            });
            this.polygon.setMap(this.map);
            this.$emit("update", this.postalCode);
            coords.forEach((coord) => {
              bounds.extend(coord);
            });

            // تطبیق نقشه برای نمایش کامل پالیگان
            this.map.fitBounds(bounds);
          }
        } else this.$root.Notification.error(`No results found for this key '${newVal}'`);
      });
    },
  },
  mounted() {
    if (!this.map) {
      setTimeout(() => {
        this.initMap();
      }, 1000);
    }
  },
  methods: {
    initMap() {
      const mapElement = document.querySelector(`#${this.mapKey}`);
      this.map = new google.maps.Map(mapElement, {
        zoom: 17,
        center: { lat: 43.6532, lng: -79.3832 }, // Default center (Canada example)
      });
      if (this.initValue?.length > 0) this.postalCode = this.initValue;
    },
  },
};
</script>
