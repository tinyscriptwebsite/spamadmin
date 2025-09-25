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
import { getStatusColor } from "~/utils/utils.js";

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
    orderStatus: {
      type: String,
      default: "PENDING",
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
      } else {
        // Clear markers when dialog is closed
        this.clearMarkers();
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
      this.map.on("load", () => {
        this.addMarkersAndRoutes();
      });
    },

    addMarkersAndRoutes() {
      const bounds = new this.$mapbox.gl.LngLatBounds();

      // Add destination markers
      this.locations.forEach((location) => {
        // Create custom marker element
        const markerEl = document.createElement("div");
        markerEl.className = "custom-marker";
        markerEl.style.backgroundImage = `url(/images/${
          location.icon || "dispatcher-icon-1.png"
        })`;
        markerEl.style.width = "32px";
        markerEl.style.height = "32px";
        markerEl.style.backgroundSize = "contain";
        markerEl.style.backgroundRepeat = "no-repeat";
        markerEl.style.cursor = "pointer";

        // Create and add marker using the plugin
        const marker = this.$mapbox.utils
          .createMarker({ element: markerEl })
          .setLngLat([location.lng, location.lat])
          .setPopup(
            this.$mapbox.utils
              .createPopup()
              .setHTML(`<h3>${location.name}</h3>`)
          )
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
          const driverMarkerEl = document.createElement("div");
          driverMarkerEl.className = "custom-marker";
          driverMarkerEl.style.backgroundImage =
            "url(/images/driver-online.png)";
          driverMarkerEl.style.width = "32px";
          driverMarkerEl.style.height = "32px";
          driverMarkerEl.style.backgroundSize = "contain";
          driverMarkerEl.style.backgroundRepeat = "no-repeat";
          driverMarkerEl.style.cursor = "pointer";

          const originMarker = this.$mapbox.utils
            .createMarker({ element: driverMarkerEl })
            .setLngLat([this.driverLocation[0].lng, this.driverLocation[0].lat])
            .setPopup(
              this.$mapbox.utils.createPopup().setHTML("<h3>Driver Origin</h3>")
            )
            .addTo(this.map);

          this.markers.push(originMarker);

          // Add bounds for all polyline points
          this.driverLocation.forEach((driverLoc) => {
            bounds.extend([driverLoc.lng, driverLoc.lat]);
          });
        } else {
          // Show single driver location with route to destination
          const driverMarkerEl = document.createElement("div");
          driverMarkerEl.className = "custom-marker";
          driverMarkerEl.style.backgroundImage =
            "url(/images/driver-online.png)";
          driverMarkerEl.style.width = "32px";
          driverMarkerEl.style.height = "32px";
          driverMarkerEl.style.backgroundSize = "contain";
          driverMarkerEl.style.backgroundRepeat = "no-repeat";
          driverMarkerEl.style.cursor = "pointer";

          const driverMarker = this.$mapbox.utils
            .createMarker({ element: driverMarkerEl })
            .setLngLat([this.driverLocation[0].lng, this.driverLocation[0].lat])
            .setPopup(
              this.$mapbox.utils
                .createPopup()
                .setHTML("<h3>Driver Location</h3>")
            )
            .addTo(this.map);

          this.markers.push(driverMarker);
          bounds.extend([
            this.driverLocation[0].lng,
            this.driverLocation[0].lat,
          ]);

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
        console.warn(
          "Cannot calculate route: missing driver location or destinations"
        );
        return;
      }

      const origin = [this.driverLocation[0].lng, this.driverLocation[0].lat];
      const destination = [this.locations[0].lng, this.locations[0].lat];

      // Validate coordinates
      if (
        !this.isValidCoordinate(origin[0], origin[1]) ||
        !this.isValidCoordinate(destination[0], destination[1])
      ) {
        console.error("Invalid coordinates detected");
        this.createFallbackRoute(origin, destination);
        return;
      }

      // Check if coordinates are very close (less than 10 meters apart)
      const distance = this.calculateDistance(origin, destination);

      if (distance < 10) {
        this.waitForMapStyleAndCreateFallback(origin, destination);
        return;
      }

      // Clear any existing route first
      this.clearRoute();

      // Use Mapbox plugin directions utility
      this.$mapbox.utils
        .getDirections(origin, destination, "driving")
        .then((route) => {
          if (route && route.geometry) {
            // Wait for map style to load before creating route
            this.waitForMapStyleAndCreateRoute(route, origin, destination);
          } else {
            console.warn("No valid route received from directions API");

            // Create fallback route when API doesn't return valid data
            this.waitForMapStyleAndCreateFallback(origin, destination);
          }
        })
        .catch((error) => {
          console.error("Directions request failed:", error);
          // Create a simple straight line as fallback
          this.waitForMapStyleAndCreateFallback(origin, destination);
        });
    },

    clearRoute() {
      if (!this.map) return;

      try {
        // Remove route layer if it exists
        if (this.map.getLayer("route")) {
          this.map.removeLayer("route");
        }
        // Remove route source if it exists
        if (this.map.getSource("route")) {
          this.map.removeSource("route");
        }
      } catch (error) {
        console.error("Error clearing route:", error);
      }
    },

    createRouteManually(route) {
      if (!this.map) {
        console.warn("Map not available for route creation");
        return;
      }

      try {
        // Ensure route is cleared before creating new one
        this.clearRoute();

        // Add route source
        this.map.addSource("route", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: route.geometry,
          },
        });

        // Add route layer
        this.map.addLayer({
          id: "route",
          type: "line",
          source: "route",
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": getStatusColor(this.orderStatus),
            "line-width": this.activeRouteOptions.width || 5,
            "line-opacity": this.activeRouteOptions.opacity || 0.8,
          },
        });

        // Verify the layer was added
        if (this.map.getLayer("route")) {
        } else {
          console.error("Route layer was not added to map");
        }
      } catch (error) {
        console.error("Manual route creation failed:", error);
      }
    },

    createFallbackRoute(origin, destination) {
      if (!this.map) {
        console.warn("Map not available for fallback route creation");
        return;
      }

      try {
        // Clear any existing route first
        this.clearRoute();

        // Create a simple straight line between the two points
        const fallbackRoute = {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: [origin, destination],
          },
        };

        // Add route source
        this.map.addSource("route", {
          type: "geojson",
          data: fallbackRoute,
        });

        // Add route layer
        this.map.addLayer({
          id: "route",
          type: "line",
          source: "route",
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": getStatusColor(this.orderStatus),
            "line-width": 3,
            "line-opacity": 0.8,
          },
        });
      } catch (error) {
        console.error("Fallback route creation failed:", error);
      }
    },

    drawDriverHistoryRoute() {
      if (this.driverLocation.length < 2) return;

      // Simplify the path to remove duplicate points
      const simplifiedPath = this.simplifyPath(this.driverLocation);
      const coordinates = simplifiedPath.map((p) => [p.lng, p.lat]);

      // Add source for driver history route
      this.map.addSource("driver-history", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: coordinates,
          },
        },
      });

      // Add layer for driver history route
      this.map.addLayer({
        id: "driver-history",
        type: "line",
        source: "driver-history",
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": getStatusColor(this.orderStatus),
          "line-width": this.historyRouteOptions.width,
          "line-opacity": this.historyRouteOptions.opacity,
        },
      });

      this.routeOnMap.set("driver-history-path", "driver-history");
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

    isValidCoordinate(lng, lat) {
      return (
        typeof lng === "number" &&
        typeof lat === "number" &&
        !isNaN(lng) &&
        !isNaN(lat) &&
        lng >= -180 &&
        lng <= 180 &&
        lat >= -90 &&
        lat <= 90
      );
    },

    calculateDistance(point1, point2) {
      // Calculate distance between two points in meters using Haversine formula
      const R = 6371000; // Earth's radius in meters
      const dLat = ((point2[1] - point1[1]) * Math.PI) / 180;
      const dLng = ((point2[0] - point1[0]) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((point1[1] * Math.PI) / 180) *
          Math.cos((point2[1] * Math.PI) / 180) *
          Math.sin(dLng / 2) *
          Math.sin(dLng / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    },

    waitForMapStyleAndCreateRoute(route, origin, destination) {
      if (!this.map) {
        console.error("Map not available for route creation");
        return;
      }

      if (this.map.isStyleLoaded()) {
        this.createRouteManually(route);
        this.updateMapBounds(origin, destination, route);
      } else {
        // Add timeout to prevent infinite waiting
        const timeout = setTimeout(() => {
          this.createRouteManually(route);
          this.updateMapBounds(origin, destination, route);
        }, 3000); // 3 second timeout

        this.map.on("styledata", () => {
          if (this.map.isStyleLoaded()) {
            clearTimeout(timeout);
            this.createRouteManually(route);
            this.updateMapBounds(origin, destination, route);
          }
        });
      }
    },

    waitForMapStyleAndCreateFallback(origin, destination) {
      if (!this.map) {
        console.error("Map not available for fallback route creation");
        return;
      }

      if (this.map.isStyleLoaded()) {
        this.createFallbackRoute(origin, destination);
      } else {
        // Add timeout to prevent infinite waiting
        const timeout = setTimeout(() => {
          this.createFallbackRoute(origin, destination);
        }, 3000); // 3 second timeout

        this.map.on("styledata", () => {
          if (this.map.isStyleLoaded()) {
            clearTimeout(timeout);
            this.createFallbackRoute(origin, destination);
          }
        });
      }
    },

    updateMapBounds(origin, destination, route) {
      // Update bounds to include the route
      const bounds = new this.$mapbox.gl.LngLatBounds();
      bounds.extend(origin);
      bounds.extend(destination);

      // Extend bounds with route coordinates
      if (route && route.geometry && route.geometry.coordinates) {
        route.geometry.coordinates.forEach((coord) => {
          bounds.extend(coord);
        });
      }

      this.map.fitBounds(bounds, { padding: 50, duration: 0 });
    },

    clearMarkers() {
      this.markers.forEach((marker) => {
        marker.remove();
      });
      this.markers = [];

      // Only proceed if map exists
      if (!this.map) return;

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

      // Clear route
      this.clearRoute();
    },
  },

  beforeDestroy() {
    this.clearMarkers();
    if (this.map) {
      this.map.remove();
      this.map = null;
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
