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
import { mapboxAccessToken } from "~/config";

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
      polygonSource: null,
    };
  },
  watch: {
    postalCode(newVal) {
      if (newVal.length < 3) return;
      this.geocodePostalCode(newVal);
    },
  },
  mounted() {
    // Wait for DOM to be ready and mapbox to be loaded
    this.$nextTick(() => {
      setTimeout(() => {
        this.initMap();
      }, 1000);
    });
  },
  beforeDestroy() {
    this.cleanupMap();
  },
  methods: {
    cleanupMap() {
      if (this.map) {
        // Remove polygon layers and sources
        if (this.polygonSource) {
          if (this.map.getLayer('polygon-fill')) {
            this.map.removeLayer('polygon-fill');
          }
          if (this.map.getLayer('polygon-stroke')) {
            this.map.removeLayer('polygon-stroke');
          }
          if (this.map.getSource('polygon')) {
            this.map.removeSource('polygon');
          }
        }
        
        // Remove the map instance
        this.map.remove();
        this.map = null;
      }
    },

    initMap() {
      const mapElement = document.querySelector(`#${this.mapKey}`);
      if (!mapElement) {
        console.error("Map container not found for key:", this.mapKey);
        return;
      }

      // Check if Mapbox plugin is available
      if (!this.$mapbox || !this.$mapbox.utils || !this.$mapbox.gl) {
        console.error("Mapbox plugin not available, retrying in 500ms...");
        setTimeout(() => {
          this.initMap();
        }, 500);
        return;
      }

      try {
        // Create Mapbox map
        this.map = this.$mapbox.utils.createMap(this.mapKey, {
          zoom: 17,
          center: [-79.3832, 43.6532], // Mapbox uses [lng, lat] format (Canada example)
          style: this.$mapbox.defaultStyle || "mapbox://styles/mapbox/streets-v12"
        });

        // Add controls
        this.map.addControl(new this.$mapbox.gl.NavigationControl(), 'top-right');
        this.map.addControl(new this.$mapbox.gl.FullscreenControl(), 'top-right');

        // Wait for map to load before setting initial value
        this.map.on('load', () => {
          if (this.initValue?.length > 0) {
            this.postalCode = this.initValue;
          }
        });

        // Handle map errors
        this.map.on('error', (e) => {
          console.error('Map error:', e);
        });

      } catch (error) {
        console.error('Error initializing map:', error);
      }
    },

    async geocodePostalCode(postalCode) {
      if (!this.map) {
        console.error('Map not initialized');
        return;
      }

      if (!postalCode || postalCode.length < 3) {
        console.warn('Postal code too short:', postalCode);
        return;
      }

      try {
        
        // Use Mapbox Geocoding API
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(postalCode)}.json?access_token=${mapboxAccessToken}&types=postcode&limit=1`
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();

        if (data.features && data.features.length > 0) {
          const feature = data.features[0];
          
          // Set map center
          this.map.setCenter(feature.center);

          // Clear existing polygon
          this.clearPolygon();

          // Create polygon for area boundaries using bounding box
          if (feature.bbox) {
            const [minLng, minLat, maxLng, maxLat] = feature.bbox;
            
            // Create rectangle polygon coordinates
            const coords = [
              [maxLng, maxLat], // northeast
              [minLng, maxLat], // northwest
              [minLng, minLat], // southwest
              [maxLng, minLat], // southeast
              [maxLng, maxLat]  // close the polygon
            ];

            // Create polygon source and layer
            this.map.addSource('polygon', {
              type: 'geojson',
              data: {
                type: 'Feature',
                properties: {},
                geometry: {
                  type: 'Polygon',
                  coordinates: [coords]
                }
              }
            });

            // Add fill layer
            this.map.addLayer({
              id: 'polygon-fill',
              type: 'fill',
              source: 'polygon',
              paint: {
                'fill-color': '#FF0000',
                'fill-opacity': 0.2
              }
            });

            // Add stroke layer
            this.map.addLayer({
              id: 'polygon-stroke',
              type: 'line',
              source: 'polygon',
              paint: {
                'line-color': '#FF0000',
                'line-width': 2,
                'line-opacity': 0.8
              }
            });

            this.polygonSource = 'polygon';
            this.$emit("update", this.postalCode);

            // Fit bounds to show the polygon
            const bounds = new this.$mapbox.gl.LngLatBounds();
            coords.forEach((coord) => {
              bounds.extend(coord);
            });
            this.map.fitBounds(bounds, { padding: 50 });
            
          } else {
            console.warn('No bounding box found for postal code:', postalCode);
          }
        } else {
          console.warn(`No results found for postal code: ${postalCode}`);
        }
      } catch (error) {
        console.error('Geocoding error:', error);
        // You might want to show a user-friendly error message here
      }
    },

    clearPolygon() {
      if (this.map && this.polygonSource) {
        if (this.map.getLayer('polygon-fill')) {
          this.map.removeLayer('polygon-fill');
        }
        if (this.map.getLayer('polygon-stroke')) {
          this.map.removeLayer('polygon-stroke');
        }
        if (this.map.getSource('polygon')) {
          this.map.removeSource('polygon');
        }
        this.polygonSource = null;
      }
    },
  },
};
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 200px;
  border-radius: 8px;
  overflow: hidden;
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

.map-card {
  border: 1px solid #e0e0e0;
}

.card-container {
  margin-bottom: 16px;
}
</style>
