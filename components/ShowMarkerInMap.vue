<template>
  <v-dialog v-model="dialog" max-width="450">
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
        >Show Map</a
      >
    </template>
    <v-card rounded="xl" class="pa-4">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Locations</p>
        <a title="Close" @click="dialog = false"><i class="fas fa-times"></i></a>
      </div>
      <div :id="mapId" class="map-container"></div>
      <p class="opacity-50 fw-semibold mb-2">Address / Name</p>
      <p class="fw-medium mb-1 text-uppercase" v-for="item in locations" :key="item.name">
        - {{ item.name }}
      </p>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    locations: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      dialog: false,
      map: null,
      mapId: null,
    };
  },
  created() {
    this.mapId = `map-${new Date().getTime()}`;
  },
  watch: {
    dialog(newVal) {
      if (newVal) {
        setTimeout(() => {
          this.initMap();
        }, 700); // Wait for the dialog to be fully rendered
      }
    },
  },
  methods: {
    initMap() {
      const mapElement = document.getElementById(this.mapId);
      if (!mapElement) {
        console.error("Map container not found");
        return;
      }

      this.map = new google.maps.Map(mapElement, {
        zoom: 17,
        center: { lat: 43.6532, lng: -79.3832 }, // Default center (example)
      });

      const bounds = new google.maps.LatLngBounds();
      this.locations.forEach((location) => {
        new google.maps.Marker({
          position: { lat: location.lat, lng: location.lng },
          map: this.map,
          title: location.name,
          icon: `/images/${location.icon || "dispatcher-icon-1.png"}`,
        });
        bounds.extend({ lat: location.lat, lng: location.lng });
      });
      this.map.fitBounds(bounds);
    },
  },
};
</script>
