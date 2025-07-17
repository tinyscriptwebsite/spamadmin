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
import { getMarkerIconByStatus, iconSelector } from '~/utils/utils';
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
      lastUpdate: 0,
      updateThrottle: 400, // Update at most once per second
    };
  },
  watch: {
    async basedOnSchedule(newVal) {
      await this.clearDirections();
      this.loadMap();
    },
    // driverLocation(newVal) {
    //   if (this.driverMarker) {
    //     if (this.driverMarker) {
    //       // Update position
    //       this.driverMarker.setPosition({ lat: newVal.lat, lng: newVal.lng });

    //       // Update icon with new bearing
    //       const icon = iconSelector(this.driver.status, newVal.bearing);
    //       const iconUrl = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(icon);
    //       this.driverMarker.setIcon(iconUrl);
    //     }
    //   }
    //   if (this.bounds) this.bounds.extend({ lat: newVal.lat, lng: newVal.lng });

    //   if (this.map) {
    //     this.updateDirections();
    //     if (this.enableBounds) this.map.fitBounds(this.bounds);
    //   }
    // },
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
      // Clear and redraw routes when location updates
      this.clearDirections().then(() => {
        this.updateDirections();
      });
    },
    loadMap() {
      this.map = new google.maps.Map(document.getElementById(this.mapId), {
        zoom: 17,
        center: { lat: this.driverLocation.lat, lng: this.driverLocation.lng }, // Default center (Canada example)
        fullscreenControl: true,
        fullscreen: true,
      });
      google.maps.event.addListener(this.map, "mouseout", () => {
        this.enableBounds = true;
      });
      google.maps.event.addListener(this.map, "mouseover", () => {
        this.enableBounds = false;
      });
      let icon = iconSelector(this.driver.status, this.driver.bearing);
      const iconUrl = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(icon);
      this.driverMarker = new google.maps.Marker({
        position: { lat: this.driverLocation.lat, lng: this.driverLocation.lng },
        map: this.map,
        icon: iconUrl,
      });
      this.bounds = new google.maps.LatLngBounds();
      this.bounds.extend({ lat: this.driverLocation.lat, lng: this.driverLocation.lng });
      // let preview = null;
      this.directionsService = new google.maps.DirectionsService();
      this.updateDirections();
      if (this.enableBounds) this.map.fitBounds(this.bounds);
    },
    async updateDirections() {
      // Clear existing bounds and extend with new driver location
      this.bounds = new google.maps.LatLngBounds();
      this.bounds.extend({ lat: this.driverLocation.lat, lng: this.driverLocation.lng });

      // Process each destination
      for (const [index, location] of this.destinations.entries()) {
        let preview = this.basedOnSchedule ? this.destinations[index - 1] : null;
        await this.draw(
          { lat: this.driverLocation.lat, lng: this.driverLocation.lng, bearing: this.driverLocation.bearing },
          { lat: location.lat, lng: location.lng },
          location,
          preview ? { lat: preview.lat, lng: preview.lng } : null
        );
        this.bounds.extend({ lat: location.lat, lng: location.lng });
      }

      if (this.enableBounds && this.map) {
        this.map.fitBounds(this.bounds);
      }
    },
    clearDirections() {
      return new Promise((resolve) => {
        const keys = Object.keys(this.routes);
        keys.map((key) => {
          this.routes[key].directionsRenderer.setMap(null);
          this.routes[key].marker.setMap(null);
        });
        this.routes = {};
        return resolve(true);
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
            const info = response.routes[0].legs[0];
            const newContent = `
              <div class='rounded-xl'>
                <p>Distance : ${info?.distance?.text}</p>
                <p>Duration : ${info?.duration?.text}</p>
                <p>ETA : ${locationInformation.ETA}</p>
                <p>OrderId : #${locationInformation.orderId}</p>
                <p>Address : ${locationInformation.name}</p>
              </div>`;

            const routeId = locationInformation._id;
            const existingRoute = this.routes[routeId];

            if (existingRoute) {
              // Update existing route
              existingRoute.directionsRenderer.setDirections(response);
              existingRoute.infoWindow.setContent(newContent);
            } else {
              // Create new route if doesn't exist
              this.createRoute(response, locationInformation, newContent);
            }
          }
        }
      );
    },
    smoothUpdateDirections(newLocation) {
      // Update driver marker
      if (this.driverMarker) {
        this.driverMarker.setPosition({ lat: newLocation.lat, lng: newLocation.lng });
        const icon = iconSelector(this.driver.status, newLocation.bearing);
        const iconUrl = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(icon);
        this.driverMarker.setIcon(iconUrl);
      }

      // Only update the first route (from driver to first destination)
      if (this.destinations.length > 0) {
        const firstDestination = this.destinations[0];
        this.updateSingleRoute(
          { lat: newLocation.lat, lng: newLocation.lng },
          { lat: firstDestination.lat, lng: firstDestination.lng },
          firstDestination
        );
      }

      // Update bounds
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
    // draw(origin, destination, locationInformation, preview) {
    //   return new Promise((resolve) => {
    //     this.directionsService.route(
    //       {
    //         origin: preview ? preview : origin,
    //         destination: destination,
    //         travelMode: google.maps.TravelMode.DRIVING,
    //       },
    //       (response, status) => {
    //         if (status === "OK") {
    //           const info = response.routes[0].legs[0];
    //           const newContent = `
    //         <div class='rounded-xl'>
    //           <p>Distance : ${info?.distance?.text}</p>
    //           <p>Duration : ${info?.duration?.text}</p>
    //           <p>ETA : ${locationInformation.ETA}</p>
    //           <p>OrderId : #${locationInformation.orderId}</p>
    //           <p>Address : ${locationInformation.name}</p>
    //         </div>`;

    //           let route = this.routes[locationInformation._id];

    //           if (route) {
    //             // Update existing route
    //             route.directionsRenderer.setDirections(response);
    //             route.marker.setPosition(destination);
    //             route.infoWindow.setContent(newContent);
    //           } else {
    //             // Create new route
    //             let dr = new google.maps.DirectionsRenderer({
    //               map: this.map,
    //               preserveViewport: true,
    //               suppressMarkers: true,
    //             });
    //             dr.setDirections(response);

    //             const endMarker = new google.maps.Marker({
    //               position: destination,
    //               map: this.map,
    //               icon: {
    //                 url: getMarkerIconByStatus(locationInformation.status),
    //                 scaledSize: new google.maps.Size(50, 50),
    //               },
    //               label: {
    //                 text: `#${locationInformation.orderId}`,
    //                 color: '#fff',
    //                 fontWeight: 'bold',
    //                 fontSize: '12px'
    //               }
    //             });

    //             let infoWindow = new google.maps.InfoWindow({
    //               content: newContent,
    //             });

    //             this.routes[locationInformation._id] = {
    //               marker: endMarker,
    //               directionsRenderer: dr,
    //               infoWindow: infoWindow,
    //             };

    //             // Add event listeners
    //             endMarker.addListener("mouseover", () => {
    //               if (this.activeInfoWindow) {
    //                 this.activeInfoWindow.close();
    //               }
    //               infoWindow.open(this.map, endMarker);
    //               this.activeInfoWindow = infoWindow;
    //               this.$emit('direction-hover', locationInformation._id);
    //             });

    //             endMarker.addListener("mouseout", () => {
    //               setTimeout(() => {
    //                 const popupElement = document.querySelector(".gm-style-iw");
    //                 const backdropOpen = document.querySelector(".backdrop");

    //                 if (!popupElement?.matches(":hover") && !backdropOpen?.matches(":hover")) {
    //                   infoWindow.close();
    //                   this.activeInfoWindow = null;
    //                 }
    //                 this.$emit('direction-hover-end', locationInformation._id);
    //               }, 100);
    //             });
    //           }
    //         }
    //         resolve();
    //       }
    //     );
    //   });
    // },
    createRoute(response, locationInformation, content) {
      const dr = new google.maps.DirectionsRenderer({
        map: this.map,
        preserveViewport: true,
        suppressMarkers: true,
      });
      dr.setDirections(response);

      const destination = response.routes[0].legs[0].end_location;
      const endMarker = new google.maps.Marker({
        position: destination,
        map: this.map,
        icon: {
          url: getMarkerIconByStatus(locationInformation.status),
          scaledSize: new google.maps.Size(50, 50),
        },
        label: {
          text: `#${locationInformation.orderId}`,
          color: '#fff',
          fontWeight: 'bold',
          fontSize: '12px'
        }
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
  },
};
</script>
