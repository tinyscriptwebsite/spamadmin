<template>
  <div>
    <div class="d-flex align-center justify-space-between py-5">
      <h3>Directions</h3>
      <!-- <h3 class="text-decoration-underline">{{ destinations.length }}</h3> -->
    </div>
    <div class="map-holder-1 position-relative">
      <div :id="mapId" class="map-container"></div>
      <event-stream-driver-live-location v-if="driver" :id="driver?._id" @update="onUpdateDriverLiveLocation" />
      <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0">
        <div class="d-flex align-center justify-end pa-0 ma-0">
          <div class="col-6">
            <!-- Optional switch control can be added here -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { CustomMarker, getMarkerIconByStatus, getStatusColor, greenColor, iconSelector } from '~/utils/utils';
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
      updateThrottle: 1000,
      initialLoad: true,
      routeOnMap: new Map(),
      historyRouteOptions: {
        strokeColor: greenColor,
        strokeOpacity: 0.7,
        strokeWeight: 5,
        zIndex: 1
      },
      activeRouteOptions: {
        strokeOpacity: 0.8,
        strokeWeight: 5,
        zIndex: 2
      },
      driverAnimationFrame: null,
    };
  },
  watch: {
    driverLocation: {
      handler: throttle(function (newVal) {
        this.smoothUpdateDirections(newVal);
      }, 1000),
      deep: true
    },
    destinations: {
      handler() {
        if (!this.initialLoad) {
          this.clearAllPaths().then(() => {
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
      isBlink: this.driver.isBlink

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
        bearing: NewLocation.bearing,
        isBlink: NewLocation.isBlink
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
      this.clearAllPaths();
      this.bounds = new google.maps.LatLngBounds();
      this.bounds.extend({ lat: this.driverLocation.lat, lng: this.driverLocation.lng });

      if (this.destinations.length === 0) return;

      let previousValidPoint = this.driverLocation;

      for (let i = 0; i < this.destinations.length; i++) {
        const currentDest = this.destinations[i];

        // Skip cancelled destinations
        if (currentDest.status.includes("CANCELLED")) {
          continue;
        }

        // For delivered destinations, draw only the historical path
        if (currentDest.status.includes("DELIVERED") && currentDest.driverPointHistory) {
          this.drawDeliveredRoute(currentDest);
          previousValidPoint = currentDest; // still update previous point
          continue; // Skip drawRoute for delivered
        }

        // Draw route from previous point to current destination (non-delivered)
        if (previousValidPoint) {
          await this.drawRoute(
            { lat: previousValidPoint.lat, lng: previousValidPoint.lng },
            { lat: currentDest.lat, lng: currentDest.lng },
            currentDest
          );
        }

        previousValidPoint = currentDest;
      }

      if (this.enableBounds && this.map) {
        this.map.fitBounds(this.bounds);
      }
    },
    drawDeliveredRoute(destination) {
      if (!destination.driverPointHistory || destination.driverPointHistory.length < 2) return;

      // Simplify the path to remove duplicate points
      const simplifiedPath = this.simplifyPath(destination.driverPointHistory);
      const coordinates = simplifiedPath.map(p => ({ lat: p.lat, lng: p.lng }));

      // Draw the historical path
      const routePath = new google.maps.Polyline({
        path: coordinates,
        geodesic: true,
        strokeColor: this.historyRouteOptions.strokeColor,
        strokeOpacity: this.historyRouteOptions.strokeOpacity,
        strokeWeight: this.historyRouteOptions.strokeWeight,
        zIndex: this.historyRouteOptions.zIndex
      });

      routePath.setMap(this.map);
      this.routeOnMap.set(`delivered-path-${destination._id}`, routePath);

      //   // Add destination pin-style marker for delivered destination
      //   const deliveredMarker = new google.maps.Marker({
      //     position: coordinates[coordinates.length - 1], // Last point in path
      //     map: this.map,
      //     icon: {
      //       url: getMarkerIconByStatus(destination.status),
      //       scaledSize: new google.maps.Size(30, 40),
      //     },
      //     label: {
      //       text: `#${destination.orderId}`,
      //       color: '#fff',
      //       fontWeight: 'bold',
      //       fontSize: '12px'
      //     },
      //     zIndex: 101
      //   });
      //   const infoWindow = new google.maps.InfoWindow({
      //     content: `
      // <div class='rounded-xl'>
      //       <p>ETA: ${destination.ETA}</p>
      //       <p>OrderId: #${destination.orderId}</p>
      //       <p>Address: ${destination.name}</p>
      //     </div>`
      //   });

      //   // Add interaction for marker
      //   deliveredMarker.addListener("mouseover", () => {
      //     if (this.activeInfoWindow) this.activeInfoWindow.close();
      //     infoWindow.open(this.map, deliveredMarker);
      //     this.activeInfoWindow = infoWindow;
      //   });

      // deliveredMarker.addListener("mouseout", () => {
      //   setTimeout(() => {
      //     const popupElement = document.querySelector(".gm-style-iw");
      //     const backdropOpen = document.querySelector(".backdrop");
      //     if (!popupElement?.matches(":hover") && !backdropOpen?.matches(":hover")) {
      //       infoWindow.close();
      //       this.activeInfoWindow = null;
      //     }
      //   }, 100);
      // });

      // // Store the marker to clear later
      // this.routeOnMap.set(`delivered - marker - ${destination._id}`, deliveredMarker);
    },
    simplifyPath(points) {
      const simplified = [];
      let lastPoint = null;
      const precision = 6; // Number of decimal places to consider for equality

      for (const point of points) {
        const roundedLat = parseFloat(point.lat.toFixed(precision));
        const roundedLng = parseFloat(point.lng.toFixed(precision));

        if (!lastPoint ||
          roundedLat !== parseFloat(lastPoint.lat.toFixed(precision)) ||
          roundedLng !== parseFloat(lastPoint.lng.toFixed(precision))) {
          simplified.push(point);
          lastPoint = point;
        }
      }

      return simplified;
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
              console.log(response)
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
    </div> `;

      const routeId = locationInformation._id;
      const existingRoute = this.routes[routeId];
      const statusColor = getStatusColor(locationInformation.status);
      if (existingRoute) {
        // Clear existing walking paths if they exist
        if (existingRoute.walkingPolylineStart) {
          existingRoute.walkingPolylineStart.setMap(null);
        }
        if (existingRoute.walkingPolylineEnd) {
          existingRoute.walkingPolylineEnd.setMap(null);
        }

        // Calculate new walking paths
        const fullPath = response.routes[0].overview_path;
        const pathLength = fullPath.length;
        const firstPoint = fullPath[0];
        const lastPoint = fullPath[pathLength - 1];
        const distanceFromOrigin = google.maps.geometry.spherical.computeDistanceBetween(
          new google.maps.LatLng(response.request.origin.location.lat(), response.request.origin.location.lng()),
          firstPoint
        );

        const distanceToDest = google.maps.geometry.spherical.computeDistanceBetween(
          lastPoint,
          new google.maps.LatLng(response.request.destination.location.lat(), response.request.destination.location.lng())
        );
        const walkFromOrigin = distanceFromOrigin > 1;
        const walkToDest = distanceToDest > 1;

        const originWalkPath = walkFromOrigin
          ? [new google.maps.LatLng(response.request.origin.location.lat(), response.request.origin.location.lng()), firstPoint]
          : [];

        const destinationWalkPath = walkToDest
          ? [lastPoint, new google.maps.LatLng(response.request.destination.location.lat(), response.request.destination.location.lng())]
          : [];

        // Update the main route
        existingRoute.directionsRenderer.setDirections(response);
        existingRoute.infoWindow.setContent(newContent);
        existingRoute.directionsRenderer.setOptions({
          polylineOptions: {
            strokeColor: statusColor,
            strokeOpacity: this.activeRouteOptions.strokeOpacity,
            strokeWeight: this.activeRouteOptions.strokeWeight,
            zIndex: this.activeRouteOptions.zIndex
          }
        });

        // Add new walking paths if needed
        if (originWalkPath.length === 2) {
          existingRoute.walkingPolylineStart = new google.maps.Polyline({
            path: originWalkPath,
            geodesic: true,
            strokeOpacity: 0,
            strokeWeight: 4,
            icons: [{
              icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 3,
                fillColor: statusColor,
                fillOpacity: 1,
                strokeColor: statusColor,
                strokeWeight: 1,
              },
              offset: "0",
              repeat: "10px",
            }],
            map: this.map,
            zIndex: this.activeRouteOptions.zIndex
          });
        }

        if (destinationWalkPath.length === 2) {
          existingRoute.walkingPolylineEnd = new google.maps.Polyline({
            path: destinationWalkPath,
            geodesic: true,
            strokeOpacity: 0,
            strokeWeight: 4,
            icons: [{
              icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 3,
                fillColor: statusColor,
                fillOpacity: 1,
                strokeColor: statusColor,
                strokeWeight: 1,
              },
              offset: "0",
              repeat: "10px",
            }],
            map: this.map,
            zIndex: this.activeRouteOptions.zIndex
          });
        }
      } else {
        this.createRoute(response, locationInformation, newContent);
      }
    },
    // createOrUpdateRoute(response, locationInformation) {
    //   const info = response.routes[0].legs[0];
    //   const newContent = `
    //   <div class='rounded-xl'>
    //       <p>Distance: ${info?.distance?.text}</p>
    //       <p>Duration: ${info?.duration?.text}</p>
    //       <p>ETA: ${locationInformation.ETA}</p>
    //       <p>OrderId: #${locationInformation.orderId}</p>
    //       <p>Address: ${locationInformation.name}</p>
    //     </div> `;

    //   const routeId = locationInformation._id;
    //   const existingRoute = this.routes[routeId];

    //   if (existingRoute) {
    //     existingRoute.directionsRenderer.setDirections(response);
    //     existingRoute.infoWindow.setContent(newContent);
    //     existingRoute.directionsRenderer.setOptions({
    //       polylineOptions: {
    //         strokeColor: getStatusColor(locationInformation.status),
    //         strokeOpacity: this.activeRouteOptions.strokeOpacity,
    //         strokeWeight: this.activeRouteOptions.strokeWeight,
    //         zIndex: this.activeRouteOptions.zIndex
    //       }
    //     });
    //   } else {
    //     this.createRoute(response, locationInformation, newContent);
    //   }
    // },
    // createRoute(response, locationInformation, content) {
    //   const dr = new google.maps.DirectionsRenderer({
    //     map: this.map,
    //     preserveViewport: true,
    //     suppressMarkers: true,
    //     polylineOptions: {
    //       strokeColor: getStatusColor(locationInformation.status),
    //       strokeOpacity: this.activeRouteOptions.strokeOpacity,
    //       strokeWeight: this.activeRouteOptions.strokeWeight,
    //       zIndex: this.activeRouteOptions.zIndex
    //     }
    //   });
    //   dr.setDirections(response);

    //   const destination = response.routes[0].legs[0].end_location;
    //   const endMarker = new google.maps.Marker({
    //     position: destination,
    //     map: this.map,
    //     icon: {
    //       url: getMarkerIconByStatus(locationInformation.status),
    //       scaledSize: new google.maps.Size(30, 40),
    //     },
    //     label: {
    //       text: `#${locationInformation.orderId} `,
    //       color: '#fff',
    //       fontWeight: 'bold',
    //       fontSize: '12px'
    //     },
    //     zIndex: 100
    //   });

    //   const infoWindow = new google.maps.InfoWindow({ content });

    //   this.routes[locationInformation._id] = {
    //     marker: endMarker,
    //     directionsRenderer: dr,
    //     infoWindow: infoWindow,
    //   };

    //   // Add event listeners
    //   endMarker.addListener("mouseover", () => {
    //     if (this.activeInfoWindow) this.activeInfoWindow.close();
    //     infoWindow.open(this.map, endMarker);
    //     this.activeInfoWindow = infoWindow;
    //     this.$emit('direction-hover', locationInformation._id);
    //   });

    //   endMarker.addListener("mouseout", () => {
    //     setTimeout(() => {
    //       const popupElement = document.querySelector(".gm-style-iw");
    //       const backdropOpen = document.querySelector(".backdrop");
    //       if (!popupElement?.matches(":hover") && !backdropOpen?.matches(":hover")) {
    //         infoWindow.close();
    //         this.activeInfoWindow = null;
    //       }
    //       this.$emit('direction-hover-end', locationInformation._id);
    //     }, 100);
    //   });
    // },
    // createRoute(response, locationInformation, content) {
    //   const fullPath = response.routes[0].overview_path;
    //   const pathLength = fullPath.length;
    //   const firstPoint = fullPath[0];
    //   const lastPoint = fullPath[pathLength - 1];

    //   // Calculate distances for walking paths
    //   const distanceFromOrigin = google.maps.geometry.spherical.computeDistanceBetween(
    //     new google.maps.LatLng(response.request.origin.location.lat(), response.request.origin.location.lng()),
    //     firstPoint
    //   );

    //   const distanceToDest = google.maps.geometry.spherical.computeDistanceBetween(
    //     lastPoint,
    //     new google.maps.LatLng(response.request.destination.location.lat(), response.request.destination.location.lng())
    //   );

    //   const walkFromOrigin = distanceFromOrigin > 1; // 10 meters threshold
    //   const walkToDest = distanceToDest > 1;

    //   const originWalkPath = walkFromOrigin
    //     ? [new google.maps.LatLng(response.request.origin.location.lat(), response.request.origin.location.lng()), firstPoint]
    //     : [];

    //   const destinationWalkPath = walkToDest
    //     ? [lastPoint, new google.maps.LatLng(response.request.destination.location.lat(), response.request.destination.location.lng())]
    //     : [];
    //   console.log("Origin walk path:", originWalkPath, "Destination walk path:", destinationWalkPath);
    //   const statusColor = getStatusColor(locationInformation.status);

    //   // Main driving path
    //   const dr = new google.maps.DirectionsRenderer({
    //     map: this.map,
    //     preserveViewport: true,
    //     suppressMarkers: true,
    //     polylineOptions: {
    //       strokeColor: statusColor,
    //       strokeOpacity: this.activeRouteOptions.strokeOpacity,
    //       strokeWeight: this.activeRouteOptions.strokeWeight,
    //       zIndex: this.activeRouteOptions.zIndex
    //     }
    //   });
    //   dr.setDirections(response);

    //   // Walking path from origin (if needed)
    //   let walkingPolylineStart = null;
    //   if (originWalkPath.length === 2) {
    //     walkingPolylineStart = new google.maps.Polyline({
    //       path: originWalkPath,
    //       geodesic: true,
    //       strokeOpacity: 0,
    //       strokeWeight: 4,
    //       icons: [{
    //         icon: {
    //           path: google.maps.SymbolPath.CIRCLE,
    //           scale: 3,
    //           fillColor: statusColor,
    //           fillOpacity: 1,
    //           strokeColor: statusColor,
    //           strokeWeight: 1,
    //         },
    //         offset: "0",
    //         repeat: "10px",
    //       }],
    //       map: this.map,
    //       zIndex: this.activeRouteOptions.zIndex
    //     });
    //   }

    //   // Walking path to destination (if needed)
    //   let walkingPolylineEnd = null;
    //   if (destinationWalkPath.length === 2) {
    //     walkingPolylineEnd = new google.maps.Polyline({
    //       path: destinationWalkPath,
    //       geodesic: true,
    //       strokeOpacity: 0,
    //       strokeWeight: 4,
    //       icons: [{
    //         icon: {
    //           path: google.maps.SymbolPath.CIRCLE,
    //           scale: 3,
    //           fillColor: statusColor,
    //           fillOpacity: 1,
    //           strokeColor: statusColor,
    //           strokeWeight: 1,
    //         },
    //         offset: "0",
    //         repeat: "10px",
    //       }],
    //       map: this.map,
    //       zIndex: this.activeRouteOptions.zIndex
    //     });
    //   }

    //   const destination = response.routes[0].legs[0].end_location;
    //   const endMarker = new google.maps.Marker({
    //     position: destination,
    //     map: this.map,
    //     icon: {
    //       url: getMarkerIconByStatus(locationInformation.status),
    //       scaledSize: new google.maps.Size(30, 40),
    //     },
    //     label: {
    //       text: `#${locationInformation.orderId}`,
    //       color: '#fff',
    //       fontWeight: 'bold',
    //       fontSize: '12px'
    //     },
    //     zIndex: 100
    //   });

    //   const infoWindow = new google.maps.InfoWindow({ content });

    //   this.routes[locationInformation._id] = {
    //     marker: endMarker,
    //     directionsRenderer: dr,
    //     infoWindow: infoWindow,
    //     walkingPolylineStart: walkingPolylineStart,
    //     walkingPolylineEnd: walkingPolylineEnd
    //   };

    //   // Add event listeners
    //   endMarker.addListener("mouseover", () => {
    //     if (this.activeInfoWindow) this.activeInfoWindow.close();
    //     infoWindow.open(this.map, endMarker);
    //     this.activeInfoWindow = infoWindow;
    //     this.$emit('direction-hover', locationInformation._id);
    //   });

    //   endMarker.addListener("mouseout", () => {
    //     setTimeout(() => {
    //       const popupElement = document.querySelector(".gm-style-iw");
    //       const backdropOpen = document.querySelector(".backdrop");
    //       if (!popupElement?.matches(":hover") && !backdropOpen?.matches(":hover")) {
    //         infoWindow.close();
    //         this.activeInfoWindow = null;
    //       }
    //       this.$emit('direction-hover-end', locationInformation._id);
    //     }, 100);
    //   });
    // },
    createRoute(response, locationInformation, content) {
      const fullPath = response.routes[0].overview_path;
      const pathLength = fullPath.length;
      const firstPoint = fullPath[0];
      const lastPoint = fullPath[pathLength - 1];
      const statusColor = getStatusColor(locationInformation.status);

      const originLatLng = new google.maps.LatLng(
        response.request.origin.location.lat(),
        response.request.origin.location.lng()
      );

      const destLatLng = new google.maps.LatLng(
        response.request.destination.location.lat(),
        response.request.destination.location.lng()
      );

      // Calculate distances for "walking" threshold (10m)
      const distanceFromOrigin = google.maps.geometry.spherical.computeDistanceBetween(originLatLng, firstPoint);
      const distanceToDest = google.maps.geometry.spherical.computeDistanceBetween(lastPoint, destLatLng);

      const walkFromOrigin = Math.round(distanceFromOrigin) > 10;
      const walkToDest = Math.round(distanceToDest) > 10
      const originWalkPath = walkFromOrigin ? [originLatLng, firstPoint] : [];
      const destinationWalkPath = walkToDest ? [lastPoint, destLatLng] : [];

      // Draw driving route
      const dr = new google.maps.DirectionsRenderer({
        map: this.map,
        preserveViewport: true,
        suppressMarkers: true,
        polylineOptions: {
          strokeColor: statusColor,
          strokeOpacity: this.activeRouteOptions.strokeOpacity,
          strokeWeight: this.activeRouteOptions.strokeWeight,
          zIndex: this.activeRouteOptions.zIndex,
        }
      });
      dr.setDirections(response);

      // Draw origin walking path (dotted)
      let walkingPolylineStart = null;
      if (originWalkPath.length === 2) {
        walkingPolylineStart = new google.maps.Polyline({
          path: originWalkPath,
          geodesic: true,
          strokeOpacity: 0,
          strokeWeight: 4,
          icons: [{
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 3,
              fillColor: statusColor,
              fillOpacity: 1,
              strokeColor: statusColor,
              strokeWeight: 1,
            },
            offset: "0",
            repeat: "10px",
          }],
          map: this.map,
          zIndex: this.activeRouteOptions.zIndex,
        });
      }

      // Draw destination walking path (dotted)
      let walkingPolylineEnd = null;
      if (destinationWalkPath.length === 2) {
        walkingPolylineEnd = new google.maps.Polyline({
          path: destinationWalkPath,
          geodesic: true,
          strokeOpacity: 0,
          strokeWeight: 4,
          icons: [{
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 3,
              fillColor: statusColor,
              fillOpacity: 1,
              strokeColor: statusColor,
              strokeWeight: 1,
            },
            offset: "0",
            repeat: "10px",
          }],
          map: this.map,
          zIndex: this.activeRouteOptions.zIndex,
        });
      }

      // Always place destination marker at actual destination location
      const endMarker = new google.maps.Marker({
        position: destLatLng,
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
        zIndex: 100,
      });

      const infoWindow = new google.maps.InfoWindow({ content });

      // Store references
      this.routes[locationInformation._id] = {
        marker: endMarker,
        directionsRenderer: dr,
        infoWindow: infoWindow,
        walkingPolylineStart: walkingPolylineStart,
        walkingPolylineEnd: walkingPolylineEnd
      };

      // Hover behavior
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
    clearDriverBlinking() {
      if (this.driverAnimationFrame) {
        cancelAnimationFrame(this.driverAnimationFrame);
        this.driverAnimationFrame = null;
        if (this.driverMarker) {
          this.driverMarker.setOpacity(1);
        }
      }
    },

    startSmoothBlinking(markerInfo) {
      const marker = markerInfo.marker;
      const duration = 1000;
      let startTime = null;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = (elapsed % duration) / duration;

        const opacity = 0.5 + 0.5 * Math.sin(progress * Math.PI * 2);
        marker.setOpacity(opacity);

        markerInfo.animationFrame = requestAnimationFrame(animate);
      };

      return requestAnimationFrame(animate);
    },
    smoothUpdateDirections(newLocation) {
      if (this.driverMarker) {
        this.driverMarker.setPosition({ lat: newLocation.lat, lng: newLocation.lng });
        const icon = iconSelector(this.driver.status, newLocation.bearing);
        const iconUrl = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(icon);
        this.driverMarker.setIcon(iconUrl);
        const isBlink = newLocation?.isBlink === true;
        console.log('isBlink', isBlink);
        if (isBlink) {
          this.clearDriverBlinking(); // Optional: Stop previous animation
          this.driverAnimationFrame = this.startSmoothBlinking({ marker: this.driverMarker });
        }

      }


      if (this.destinations.length > 0) {
        const firstDestination = this.destinations[0];
        this.updateSingleRoute(
          { lat: newLocation.lat, lng: newLocation.lng },
          { lat: firstDestination.lat, lng: firstDestination.lng },
          firstDestination
        );
      }

      this.updateBounds(newLocation);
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
    // clearAllPaths() {
    //   return new Promise((resolve) => {
    //     // Clear all polylines and markers
    //     this.routeOnMap.forEach((item) => {
    //       if (item.setMap) {
    //         item.setMap(null);
    //       }
    //     });
    //     this.routeOnMap.clear();

    //     // Clear directions renderers
    //     Object.values(this.routes).forEach(route => {
    //       if (route.directionsRenderer) {
    //         route.directionsRenderer.setMap(null);
    //       }
    //       if (route.marker) {
    //         route.marker.setMap(null);
    //       }
    //     });
    //     this.routes = {};
    //     resolve(true);
    //   });
    // }
    clearAllPaths() {
      return new Promise((resolve) => {
        // Clear all polylines and markers
        this.routeOnMap.forEach((item) => {
          if (item.setMap) {
            item.setMap(null);
          }
        });
        this.routeOnMap.clear();

        // Clear directions renderers and walking paths
        Object.values(this.routes).forEach(route => {
          if (route.directionsRenderer) {
            route.directionsRenderer.setMap(null);
          }
          if (route.marker) {
            route.marker.setMap(null);
          }
          if (route.walkingPolylineStart) {
            route.walkingPolylineStart.setMap(null);
          }
          if (route.walkingPolylineEnd) {
            route.walkingPolylineEnd.setMap(null);
          }
        });
        this.routes = {};
        resolve(true);
      });
    }
  }
};
</script>