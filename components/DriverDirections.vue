<template>
  <div>
    <div class="d-flex align-center justify-space-between py-5">
      <h3>Directions</h3>
      <h3 class="text-decoration-underline">{{ destinations.length }}</h3>
    </div>
    <div class="map-holder-1 position-relative">
      <div :id="mapId" class="map-container"></div>
      <event-stream-driver-live-location v-if="driver" :id="driver?._id" @update="onUpdateDriverLiveLocation" />
      <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0">
        <div class="d-flex align-center justify-end pa-0 ma-0">
          <div class="col-6">
            <!-- <div class="card rounded-3 d-flex align-center justify-start flex-row pa-2">
              <v-switch inset v-model="basedOnSchedule" hide-details dense class="ma-0 pa-0" />
              <h3 class="text-caption mt-1">Schedule</h3>
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { CustomMarker, getMarkerIconByStatus, getStatusColor, iconSelector } from '~/utils/utils';
import { throttle } from 'lodash';

export default {
  props: {
    mapId: {
      type: String,
      default: "",
    },
    driver: {
      type: Object,
      default() {
        return {};
      },
    },
    destinations: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      basedOnSchedule: true,
      map: undefined,
      bounds: undefined,
      directionsService: undefined,
      driverMarker: undefined,
      activeInfoWindow: undefined,
      routes: {},
      driverLocation: {
        lat: undefined,
        lng: undefined,
      },
      enableBounds: true,
      updateThrottle: 1000, // Update at most once per second
      initialLoad: true // Track initial load for full route drawing
    };
  },
  watch: {
    async basedOnSchedule(newVal) {
      await this.clearDirections();
      this.loadMap();
    },
    driverLocation: {
      handler: throttle(function (newVal) {
        this.smoothUpdateDirections(newVal);
      }, 1000),
      deep: true
    },
    destinations: {
      handler() {
        if (!this.initialLoad) {
          this.clearDirections().then(() => {
            this.updateAllRoutes();
          });
        }
      },
      deep: true
    }
  },
  created() {
    this.driverLocation = {
      lat: this.driver.lat,
      lng: this.driver.lng,
      bearing: this.driver.bearing,
    };
  },
  mounted() {
    this.loadMap();
  },
  methods: {
    onUpdateDriverLiveLocation(NewLocation) {
      this.driverLocation = {
        lat: NewLocation.lat,
        lng: NewLocation.lng,
        bearing: NewLocation.bearing
      };
    },
    loadMap() {
      this.map = new google.maps.Map(document.getElementById(this.mapId), {
        zoom: 17,
        center: { lat: this.driverLocation.lat, lng: this.driverLocation.lng },
        fullscreenControl: true,
        fullscreen: true,
      });

      google.maps.event.addListener(this.map, "mouseout", () => {
        this.enableBounds = true;
      });
      google.maps.event.addListener(this.map, "mouseover", () => {
        this.enableBounds = false;
      });

      // Initialize driver marker
      let icon = iconSelector(this.driver.status, this.driver.bearing);
      const iconUrl = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(icon);
      this.driverMarker = new google.maps.Marker({
        position: { lat: this.driverLocation.lat, lng: this.driverLocation.lng },
        map: this.map,
        icon: iconUrl,
        zIndex: 1000,
      });

      this.bounds = new google.maps.LatLngBounds();
      this.bounds.extend({ lat: this.driverLocation.lat, lng: this.driverLocation.lng });

      this.directionsService = new google.maps.DirectionsService();
      this.updateAllRoutes();
      this.initialLoad = false;
    },
    async updateAllRoutes() {
      this.bounds = new google.maps.LatLngBounds();
      this.bounds.extend({ lat: this.driverLocation.lat, lng: this.driverLocation.lng });

      if (this.destinations.length === 0) return;

      // // First draw route from driver to first destination
      // const firstDestination = this.destinations[0];
      // await this.drawRoute(
      //   this.driverLocation,
      //   { lat: firstDestination.lat, lng: firstDestination.lng },
      //   firstDestination
      // );

      // Then draw routes between destinations
      for (let i = 1; i < this.destinations.length; i++) {
        const prevDest = this.destinations[i - 1];
        const currentDest = this.destinations[i];
        console.log("Drawing path for delivered destination:", currentDest);
        if (currentDest.status.includes("delivered")) {
          this.drawPathOnMap(currentDest._id, currentDest.status, currentDest.driverPointHistory);
        } else if (currentDest.status.includes("cancelled")) {
          continue;
        } else {
          await this.drawRoute(
            { lat: prevDest.lat, lng: prevDest.lng },
            { lat: currentDest.lat, lng: currentDest.lng },
            currentDest
          );
        }
      }

      if (this.enableBounds && this.map) {
        this.map.fitBounds(this.bounds);
      }
    },
    drawPathOnMap(id, status, routeCoordinates) {
      let route = this.routeOnMap.get(id);
      if (route) return;
      let color = getStatusColor(status);
      var routePath = new google.maps.Polyline({
        path: routeCoordinates,
        geodesic: true,
        strokeColor: color,
        strokeOpacity: 1.0,
        strokeWeight: 4,
      });
      routePath.setMap(this.map);
      this.routeOnMap.set(id, routePath);
      return routePath;
    },
    smoothUpdateDirections(newLocation) {
      // Update driver marker
      if (this.driverMarker) {
        this.driverMarker.setPosition({ lat: newLocation.lat, lng: newLocation.lng });
        const icon = iconSelector(this.driver.status, newLocation.bearing);
        const iconUrl = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(icon);
        this.driverMarker.setIcon(iconUrl);
      }

      // Only update the first route (from driver to first destination) if it exists
      if (this.destinations.length > 0) {
        const firstDestination = this.destinations[0];
        this.updateSingleRoute(
          { lat: newLocation.lat, lng: newLocation.lng },
          { lat: firstDestination.lat, lng: firstDestination.lng },
          firstDestination
        );
      }

      // Update bounds
      this.updateBounds(newLocation);
    },
    updateBounds(newLocation) {
      if (this.bounds) {
        this.bounds = new google.maps.LatLngBounds();
        this.bounds.extend({ lat: newLocation.lat, lng: newLocation.lng });
        this.destinations.forEach(dest => {
          this.bounds.extend({ lat: dest.lat, lng: dest.lng });
        });
        if (this.enableBounds && this.map) {
          this.map.fitBounds(this.bounds);
        }
      }
    },
    async drawRoute(origin, destination, locationInformation) {
      return new Promise((resolve) => {
        this.directionsService.route(
          {
            origin: origin,
            destination: destination,
            travelMode: google.maps.TravelMode.DRIVING,
          },
          (response, status) => {
            if (status === "OK") {
              this.createOrUpdateRoute(response, locationInformation);
              this.bounds.extend(destination);
            }
            resolve();
          }
        );
      });
    },
    createOrUpdateRoute(response, locationInformation) {
      const info = response.routes[0].legs[0];
      const newContent = `
        <div class='rounded-xl'>
          <p>Distance: ${info?.distance?.text}</p>
          <p>Duration: ${info?.duration?.text}</p>
          <p>ETA: ${locationInformation.ETA}</p>
          <p>OrderId: #${locationInformation.orderId}</p>
          <p>Address: ${locationInformation.name}</p>
        </div>`;

      const routeId = locationInformation._id;
      const existingRoute = this.routes[routeId];

      if (existingRoute) {
        // Update existing route
        existingRoute.directionsRenderer.setDirections(response);
        existingRoute.infoWindow.setContent(newContent);
        existingRoute.directionsRenderer.setOptions({
          polylineOptions: {
            strokeColor: getStatusColor(locationInformation.status),
            strokeOpacity: 0.8,
            strokeWeight: 5
          }
        });

      } else {
        // Create new route
        this.createRoute(response, locationInformation, newContent);
      }
    },
    createRoute(response, locationInformation, content) {
      console.log("Creating new route for:", locationInformation._id);
      const dr = new google.maps.DirectionsRenderer({
        map: this.map,
        preserveViewport: true,
        suppressMarkers: true,
        polylineOptions: {
          strokeColor: getStatusColor(locationInformation.status),
          strokeOpacity: 0.8,
          strokeWeight: 5
        }
      });
      dr.setDirections(response);

      const destination = response.routes[0].legs[0].end_location;
      const endMarker = new google.maps.Marker({
        position: destination,
        map: this.map,
        icon: {
          url: getMarkerIconByStatus(locationInformation.status),
          scaledSize: new google.maps.Size(30, 40),
        },
        label: {
          text: `#${locationInformation.orderId}`,
          color: '#fff',
          fontWeight: 'bold',
          fontSize: '12px'
        },

      });

      const infoWindow = new google.maps.InfoWindow({ content });

      this.routes[locationInformation._id] = {
        marker: endMarker,
        directionsRenderer: dr,
        infoWindow: infoWindow,
      };

      // Add event listeners
      endMarker.addListener("mouseover", () => {
        if (this.activeInfoWindow) this.activeInfoWindow.close();
        infoWindow.open(this.map, endMarker);
        this.activeInfoWindow = infoWindow;
        this.$emit('direction-hover', locationInformation._id);
      });

      endMarker.addListener("mouseout", () => {
        setTimeout(() => {
          const popupElement = document.querySelector(".gm-style-iw");
          const backdropOpen = document.querySelector(".backdrop");
          if (!popupElement?.matches(":hover") && !backdropOpen?.matches(":hover")) {
            infoWindow.close();
            this.activeInfoWindow = null;
          }
          this.$emit('direction-hover-end', locationInformation._id);
        }, 100);
      });
    },
    clearDirections() {
      return new Promise((resolve) => {
        Object.values(this.routes).forEach(route => {
          route.directionsRenderer.setMap(null);
          route.marker.setMap(null);
        });
        this.routes = {};
        resolve(true);
      });
    },
    updateSingleRoute(origin, destination, locationInformation) {
      this.directionsService.route(
        {
          origin: origin,
          destination: destination,
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (response, status) => {
          if (status === "OK") {
            this.createOrUpdateRoute(response, locationInformation);
          }
        }
      );
    }
  }
};
</script>