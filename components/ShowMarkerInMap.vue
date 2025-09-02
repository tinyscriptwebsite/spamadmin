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
        <a title="Close" @click="dialog = false"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <div :id="mapId" class="map-container"></div>
      <p class="opacity-50 fw-semibold mb-2">Address / Name</p>
      <p
        class="fw-medium mb-1 text-uppercase"
        v-for="item in locations"
        :key="item.name"
      >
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
    driverLocation: {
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
      markers: [],
      polylines: [],
      routeOnMap: new Map(),
      historyRouteOptions: {
        color: '#4CAF50',
        opacity: 0.7,
        width: 5,
        zIndex: 1,
      },
      activeRouteOptions: {
        opacity: 0.8,
        width: 5,
        zIndex: 2,
      },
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

      // Initialize Mapbox map using the plugin
      this.map = this.$mapbox.utils.createMap(this.mapId, {
        zoom: 17,
        center: [-79.3832, 43.6532], // Default center (example) - Mapbox uses [lng, lat]
      });

      // Wait for map to load before adding elements
      this.map.on('load', () => {
        this.addMarkersAndRoutes();
      });
    },

    addMarkersAndRoutes() {
      const bounds = new this.$mapbox.gl.LngLatBounds();

      // Add destination markers
      this.locations.forEach((location) => {
        // Create custom marker element
        const markerEl = document.createElement('div');
        markerEl.className = 'custom-marker';
        markerEl.style.backgroundImage = `url(/images/${location.icon || "dispatcher-icon-1.png"})`;
        markerEl.style.width = '32px';
        markerEl.style.height = '32px';
        markerEl.style.backgroundSize = 'contain';
        markerEl.style.backgroundRepeat = 'no-repeat';
        markerEl.style.cursor = 'pointer';

        // Create and add marker using the plugin
        const marker = this.$mapbox.utils.createMarker({ element: markerEl })
          .setLngLat([location.lng, location.lat])
          .setPopup(this.$mapbox.utils.createPopup().setHTML(`<h3>${location.name}</h3>`))
          .addTo(this.map);
        
        this.markers.push(marker);
        bounds.extend([location.lng, location.lat]);
      });

      // Add driver location markers if available
      if (this.driverLocation && this.driverLocation.length > 0) {
        if (this.driverLocation.length > 1) {
          // Show driver location history (multiple points) with polyline and origin marker only
          this.drawDriverHistoryRoute();
          
          // Add only the origin marker (first point)
          const driverMarkerEl = document.createElement('div');
          driverMarkerEl.className = 'custom-marker';
          driverMarkerEl.style.backgroundImage = 'url(/images/driver-online.png)';
          driverMarkerEl.style.width = '32px';
          driverMarkerEl.style.height = '32px';
          driverMarkerEl.style.backgroundSize = 'contain';
          driverMarkerEl.style.backgroundRepeat = 'no-repeat';
          driverMarkerEl.style.cursor = 'pointer';

          const originMarker = this.$mapbox.utils.createMarker({ element: driverMarkerEl })
            .setLngLat([this.driverLocation[0].lng, this.driverLocation[0].lat])
            .setPopup(this.$mapbox.utils.createPopup().setHTML('<h3>Driver Origin</h3>'))
            .addTo(this.map);
          
          this.markers.push(originMarker);
          
          // Add bounds for all polyline points
          this.driverLocation.forEach((driverLoc) => {
            bounds.extend([driverLoc.lng, driverLoc.lat]);
          });
        } else {
          // Show single driver location with route to destination
          const driverMarkerEl = document.createElement('div');
          driverMarkerEl.className = 'custom-marker';
          driverMarkerEl.style.backgroundImage = 'url(/images/driver-online.png)';
          driverMarkerEl.style.width = '32px';
          driverMarkerEl.style.height = '32px';
          driverMarkerEl.style.backgroundSize = 'contain';
          driverMarkerEl.style.backgroundRepeat = 'no-repeat';
          driverMarkerEl.style.cursor = 'pointer';

          const driverMarker = this.$mapbox.utils.createMarker({ element: driverMarkerEl })
            .setLngLat([this.driverLocation[0].lng, this.driverLocation[0].lat])
            .setPopup(this.$mapbox.utils.createPopup().setHTML('<h3>Driver Location</h3>'))
            .addTo(this.map);
          
          this.markers.push(driverMarker);
          bounds.extend([this.driverLocation[0].lng, this.driverLocation[0].lat]);

          // Calculate route between driver and first destination
          if (this.locations.length > 0) {
            this.calculateRoute();
          }
        }
      }

      // Fit bounds with padding (no animation)
      this.map.fitBounds(bounds, { padding: 50, duration: 0 });
    },

    calculateRoute() {
      if (
        !this.driverLocation ||
        this.driverLocation.length === 0 ||
        this.locations.length === 0
      ) {
        return;
      }

      const origin = [this.driverLocation[0].lng, this.driverLocation[0].lat];
      const destination = [this.locations[0].lng, this.locations[0].lat];

      // Use Mapbox plugin directions utility
      this.$mapbox.utils.getDirections(origin, destination, 'driving')
        .then(route => {
          if (route) {
            // Create route line using the plugin utility
            const routeLine = this.$mapbox.utils.createRouteLine(this.map, route, {
              paint: {
                'line-color': '#4285F4',
                'line-width': this.activeRouteOptions.width,
                'line-opacity': this.activeRouteOptions.opacity
              }
            });

            // Update bounds to include the route
            const bounds = new this.$mapbox.gl.LngLatBounds();
            bounds.extend(origin);
            bounds.extend(destination);
            
            // Extend bounds with route coordinates
            route.geometry.coordinates.forEach(coord => {
              bounds.extend(coord);
            });

            this.map.fitBounds(bounds, { padding: 50, duration: 0 });
          }
        })
        .catch(error => {
          console.error('Directions request failed:', error);
        });
    },

    drawDriverHistoryRoute() {
      if (this.driverLocation.length < 2) return;

      // Simplify the path to remove duplicate points
      const simplifiedPath = this.simplifyPath(this.driverLocation);
      const coordinates = simplifiedPath.map((p) => [p.lng, p.lat]);

      // Add source for driver history route
      this.map.addSource('driver-history', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: coordinates
          }
        }
      });

      // Add layer for driver history route
      this.map.addLayer({
        id: 'driver-history',
        type: 'line',
        source: 'driver-history',
        layout: {
          'line-join': 'round',
          'line-cap': 'round'
        },
        paint: {
          'line-color': this.historyRouteOptions.color,
          'line-width': this.historyRouteOptions.width,
          'line-opacity': this.historyRouteOptions.opacity
        }
      });

      this.routeOnMap.set('driver-history-path', 'driver-history');
    },

    simplifyPath(points) {
      const simplified = [];
      let lastPoint = null;
      const precision = 6; // Number of decimal places to consider for equality

      for (const point of points) {
        const roundedLat = parseFloat(point.lat.toFixed(precision));
        const roundedLng = parseFloat(point.lng.toFixed(precision));

        if (
          !lastPoint ||
          roundedLat !== parseFloat(lastPoint.lat.toFixed(precision)) ||
          roundedLng !== parseFloat(lastPoint.lng.toFixed(precision))
        ) {
          simplified.push(point);
          lastPoint = point;
        }
      }

      return simplified;
    },

    clearMarkers() {
      this.markers.forEach((marker) => {
        marker.remove();
      });
      this.markers = [];
      
      // Clear routes from map
      this.routeOnMap.forEach((routeId) => {
        if (this.map.getLayer(routeId)) {
          this.map.removeLayer(routeId);
        }
        if (this.map.getSource(routeId)) {
          this.map.removeSource(routeId);
        }
      });
      this.routeOnMap.clear();
      
      // Remove route layer if it exists
      if (this.map.getLayer('route')) {
        this.map.removeLayer('route');
      }
      if (this.map.getSource('route')) {
        this.map.removeSource('route');
      }
    },
  },

  beforeDestroy() {
    this.clearMarkers();
    if (this.map) {
      this.map.remove();
    }
  },
};
</script>

<style scoped>
.map-container {
  height: 300px;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
}

.custom-marker {
  background-size: contain;
  background-repeat: no-repeat;
  cursor: pointer;
}
</style>
