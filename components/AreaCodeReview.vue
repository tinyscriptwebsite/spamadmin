<template>
  <v-dialog v-model="dialog" max-width="450">
    <template v-slot:activator="{ on, attrs }">
      <a v-bind="attrs" v-on="on" class="list-action-1 blue--text" title="View Area Codes"
        ><i class="fas fa-eye"></i
      ></a>
    </template>
    <v-card rounded="xl" class="pa-4">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Area Codes</p>
        <a title="Close" @click="dialog = false"><i class="fas fa-times"></i></a>
      </div>
      <div :id="mapKey" class="map-container"></div>
      <p class="opacity-50 fw-semibold mb-2">Area Codes</p>
      <p class="fw-medium mb-1 text-uppercase" v-for="item in area" :key="item">
        {{ item }}
      </p>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    area: {
      type: Array,
      default() {
        return [];
      },
    },
    mapKey: {
      type: String,
      default: "map",
    },
  },
  data() {
    return {
      dialog: false,
      map: undefined,
    };
  },
  watch: {
    dialog(newVal) {
      if (newVal) {
        setTimeout(() => {
          this.initMap();
        }, 500);
      }
    },
  },
  methods: {
    initMap() {
      if (this.map) {
        // Clear existing map
        this.map = null;
      }

      const mapElement = document.querySelector(`#${this.mapKey}`);
      if (!mapElement) {
        console.error("Map container not found");
        return;
      }

      this.map = new google.maps.Map(mapElement, {
        zoom: 10,
        fullscreen: true,
        center: { lat: 23.0225, lng: 72.5714 }, // Default center (Ahmedabad)
        minZoom: 6,
      });

      const geocoder = new google.maps.Geocoder();
      const bounds = new google.maps.LatLngBounds();
      const polygons = [];
      let geocodeCount = 0;
      const totalAreas = this.area.length;

      this.area.forEach((areaName, index) => {
        geocoder.geocode({ address: areaName }, (results, status) => {
          geocodeCount++;
          
          if (status === "OK" && results.length > 0) {
            const result = results[0];
            
            // Add center point to bounds
            bounds.extend(result.geometry.location);
            
            // Create polygon for area boundaries
            if (result.geometry.bounds) {
              const ne = result.geometry.bounds.getNorthEast();
              const sw = result.geometry.bounds.getSouthWest();
              
              // Create rectangle polygon for the area
              const coords = [
                { lat: ne.lat(), lng: ne.lng() },
                { lat: ne.lat(), lng: sw.lng() },
                { lat: sw.lat(), lng: sw.lng() },
                { lat: sw.lat(), lng: ne.lng() },
              ];
              
              // Add all coordinates to bounds
              coords.forEach((coord) => {
                bounds.extend(coord);
              });
              
              // Create polygon
              const polygon = new google.maps.Polygon({
                paths: coords,
                strokeColor: "#4285F4",
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: "#4285F4",
                fillOpacity: 0.2,
                title: areaName,
              });
              
              polygon.setMap(this.map);
              polygons.push(polygon);
              

            }
          }
          
          // When all geocoding is complete, fit bounds
          if (geocodeCount === totalAreas) {
            this.fitMapToBounds(bounds);
          }
        });
      });
    },

    fitMapToBounds(bounds) {
      if (!bounds.isEmpty()) {
        // Add padding to bounds for better visibility
        const padding = { top: 50, right: 50, bottom: 50, left: 50 };
        
        this.map.fitBounds(bounds, padding);
        
        // Set minimum zoom level to ensure areas are visible
        google.maps.event.addListenerOnce(this.map, 'bounds_changed', () => {
          const currentZoom = this.map.getZoom();
          if (currentZoom > 18) {
            this.map.setZoom(18);
          } else if (currentZoom < 6) {
            this.map.setZoom(6);
          }
        });
      }
    },
  },
};
</script>
