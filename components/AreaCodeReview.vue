<template>
  <v-dialog v-model="dialog" max-width="450">
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="list-action-1 blue--text"
        title="View Area Codes"
        ><i class="fas fa-eye"></i
      ></a>
    </template>
    <v-card rounded="xl" class="pa-4">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Area Codes</p>
        <a title="Close" @click="dialog = false"
          ><i class="fas fa-times"></i
        ></a>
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
import { mapboxAccessToken } from "~/config";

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
      polygons: [],
    };
  },
  watch: {
    dialog(newVal) {
      if (newVal) {
        setTimeout(() => {
          this.initMap();
        }, 500);
      } else {
        // Clean up when dialog closes
        this.cleanupMap();
      }
    },
  },
  methods: {
    cleanupMap() {
      if (this.map) {
        // Remove all polygon layers and sources
        this.polygons.forEach((polygonId) => {
          if (this.map.getLayer(polygonId)) {
            this.map.removeLayer(polygonId);
          }
          if (this.map.getSource(polygonId)) {
            this.map.removeSource(polygonId);
          }
        });
        this.polygons = [];

        // Remove the map instance
        this.map.remove();
        this.map = null;
      }
    },

    initMap() {
      // Clean up existing map first
      this.cleanupMap();

      const mapElement = document.querySelector(`#${this.mapKey}`);
      if (!mapElement) {
        console.error("Map container not found");
        return;
      }

      // Check if Mapbox plugin is available
      if (!this.$mapbox || !this.$mapbox.utils || !this.$mapbox.gl) {
        console.error("Mapbox plugin not available");
        return;
      }

      // Create Mapbox map
      this.map = this.$mapbox.utils.createMap(this.mapKey, {
        zoom: 10,
        center: [72.5714, 23.0225], // Mapbox uses [lng, lat] format (Ahmedabad)
        minZoom: 6,
        maxZoom: 18,
        style:
          this.$mapbox.defaultStyle || "mapbox://styles/mapbox/streets-v12",
      });

      // Add controls
      this.map.addControl(new this.$mapbox.gl.NavigationControl(), "top-right");
      this.map.addControl(new this.$mapbox.gl.FullscreenControl(), "top-right");

      // Wait for map to load before adding data
      this.map.on("load", () => {
        this.loadAreaData();
      });
    },

    async loadAreaData() {
      const bounds = new this.$mapbox.gl.LngLatBounds();
      let geocodeCount = 0;
      const totalAreas = this.area.length;

      if (totalAreas === 0) {
        return;
      }

      for (const areaName of this.area) {
        try {
          // Use Mapbox Geocoding API - include postcode type for postal codes
          const response = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(areaName)}.json?access_token=${mapboxAccessToken}&types=place,locality,postcode&limit=1`
          );
          const data = await response.json();
          console.log(data);
          geocodeCount++;

          if (data.features && data.features.length > 0) {
            const feature = data.features[0];
            const center = feature.center; // [lng, lat]

            // Add center point to bounds
            bounds.extend(center);

            // Create polygon for area boundaries using bounding box
            if (feature.bbox) {
              const [minLng, minLat, maxLng, maxLat] = feature.bbox;

              // Create rectangle polygon coordinates
              const coords = [
                [maxLng, maxLat], // northeast
                [minLng, maxLat], // northwest
                [minLng, minLat], // southwest
                [maxLng, minLat], // southeast
                [maxLng, maxLat], // close the polygon
              ];

              // Add all coordinates to bounds
              coords.forEach((coord) => {
                bounds.extend(coord);
              });

              // Create polygon source and layer
              const polygonId = `polygon-${geocodeCount}`;
              this.polygons.push(polygonId);

              this.map.addSource(polygonId, {
                type: "geojson",
                data: {
                  type: "Feature",
                  properties: {
                    name: areaName,
                  },
                  geometry: {
                    type: "Polygon",
                    coordinates: [coords],
                  },
                },
              });

              this.map.addLayer({
                id: polygonId,
                type: "fill",
                source: polygonId,
                paint: {
                  "fill-color": "#4285F4",
                  "fill-opacity": 0.2,
                },
              });

              this.map.addLayer({
                id: `${polygonId}-stroke`,
                type: "line",
                source: polygonId,
                paint: {
                  "line-color": "#4285F4",
                  "line-width": 2,
                  "line-opacity": 0.8,
                },
              });
            }
          }

          // When all geocoding is complete, fit bounds
          if (geocodeCount === totalAreas) {
            this.fitMapToBounds(bounds);
          }
        } catch (error) {
          console.error(`Error geocoding ${areaName}:`, error);
          geocodeCount++;

          // Still check if we're done
          if (geocodeCount === totalAreas) {
            this.fitMapToBounds(bounds);
          }
        }
      }
    },

    fitMapToBounds(bounds) {
      if (!bounds.isEmpty()) {
        // Fit bounds with padding
        this.map.fitBounds(bounds, { padding: 50 });

        // Set zoom limits after bounds are set
        this.map.once("moveend", () => {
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

<style scoped>
.map-container {
  width: 100%;
  height: 300px;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 16px;
}

/* Mapbox specific styles */
.mapboxgl-map {
  border-radius: 8px;
}

.mapboxgl-ctrl-group {
  border-radius: 4px;
}

.mapboxgl-ctrl-group button {
  border-radius: 4px;
}
</style>
