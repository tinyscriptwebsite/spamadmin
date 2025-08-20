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
      directionsService: null,
      directionsRenderer: null,
      markers: [],
      polylines: [],
      routeOnMap: new Map(),
      historyRouteOptions: {
        strokeColor: '#4CAF50',
        strokeOpacity: 0.7,
        strokeWeight: 5,
        zIndex: 1,
      },
      activeRouteOptions: {
        strokeOpacity: 0.8,
        strokeWeight: 5,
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

      this.map = new google.maps.Map(mapElement, {
        zoom: 17,
        center: { lat: 43.6532, lng: -79.3832 }, // Default center (example)
      });
      console.log(this.driverLocation);
      // Initialize Directions service and renderer
      this.directionsService = new google.maps.DirectionsService();
              this.directionsRenderer = new google.maps.DirectionsRenderer({
          suppressMarkers: true, // We'll add our own markers
          polylineOptions: {
            strokeColor: "#4285F4",
            strokeWeight: this.activeRouteOptions.strokeWeight,
            strokeOpacity: this.activeRouteOptions.strokeOpacity,
            zIndex: this.activeRouteOptions.zIndex,
          },
        });
      this.directionsRenderer.setMap(this.map);

      const bounds = new google.maps.LatLngBounds();

      // Add destination markers
      this.locations.forEach((location) => {
        const marker = new google.maps.Marker({
          position: { lat: location.lat, lng: location.lng },
          map: this.map,
          title: location.name,
          icon: `/images/${location.icon || "dispatcher-icon-1.png"}`,
        });
        this.markers.push(marker);
        bounds.extend({ lat: location.lat, lng: location.lng });
      });

              // Add driver location markers if available
        if (this.driverLocation && this.driverLocation.length > 0) {
          if (this.driverLocation.length > 1) {
            // Show driver location history (multiple points) with polyline and origin marker only
            this.drawDriverHistoryRoute();
            
            // Add only the origin marker (first point)
            const originMarker = new google.maps.Marker({
              position: {
                lat: this.driverLocation[0].lat,
                lng: this.driverLocation[0].lng,
              },
              map: this.map,
              title: "Driver Origin",
              icon: "/images/driver-online.png",
            });
            this.markers.push(originMarker);
            
            // Add bounds for all polyline points
            this.driverLocation.forEach((driverLoc) => {
              bounds.extend({
                lat: driverLoc.lat,
                lng: driverLoc.lng,
              });
            });
          } else {
            // Show single driver location with route to destination
            const driverMarker = new google.maps.Marker({
              position: {
                lat: this.driverLocation[0].lat,
                lng: this.driverLocation[0].lng,
              },
              map: this.map,
              title: "Driver Location",
              icon: "/images/driver-online.png",
            });
            this.markers.push(driverMarker);
            bounds.extend({
              lat: this.driverLocation[0].lat,
              lng: this.driverLocation[0].lng,
            });

            // Calculate route between driver and first destination
            if (this.locations.length > 0) {
              this.calculateRoute();
            }
          }
        }

      this.map.fitBounds(bounds);
    },

    calculateRoute() {
      if (
        !this.driverLocation ||
        this.driverLocation.length === 0 ||
        this.locations.length === 0
      ) {
        return;
      }

      const origin = new google.maps.LatLng(
        this.driverLocation[0].lat,
        this.driverLocation[0].lng
      );
      const destination = new google.maps.LatLng(
        this.locations[0].lat,
        this.locations[0].lng
      );

      const request = {
        origin: origin,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
        optimizeWaypoints: false,
      };

      this.directionsService.route(request, (result, status) => {
        if (status === "OK") {
          this.directionsRenderer.setDirections(result);

          // Update bounds to include the route
          const bounds = new google.maps.LatLngBounds();
          bounds.extend(origin);
          bounds.extend(destination);

          // Extend bounds to include all route points
          result.routes[0].overview_path.forEach((point) => {
            bounds.extend(point);
          });

          this.map.fitBounds(bounds);
        } else {
          console.error("Directions request failed due to " + status);
        }
      });
    },

    drawDriverHistoryRoute() {
      if (this.driverLocation.length < 2) return;

      // Simplify the path to remove duplicate points
      const simplifiedPath = this.simplifyPath(this.driverLocation);
      const coordinates = simplifiedPath.map((p) => ({
        lat: p.lat,
        lng: p.lng,
      }));

      // Draw the historical path
      const routePath = new google.maps.Polyline({
        path: coordinates,
        geodesic: true,
        strokeColor: this.historyRouteOptions.strokeColor,
        strokeOpacity: this.historyRouteOptions.strokeOpacity,
        strokeWeight: this.historyRouteOptions.strokeWeight,
        zIndex: this.historyRouteOptions.zIndex,
      });

      routePath.setMap(this.map);
      this.routeOnMap.set('driver-history-path', routePath);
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
        marker.setMap(null);
      });
      this.markers = [];
      
      // Clear polylines from routeOnMap
      this.routeOnMap.forEach((item) => {
        if (item.setMap) {
          item.setMap(null);
        }
      });
      this.routeOnMap.clear();
      
      if (this.directionsRenderer) {
        this.directionsRenderer.setDirections({ routes: [] });
      }
    },
  },

  beforeDestroy() {
    this.clearMarkers();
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
</style>
