<template>
  <div>
    <div class="d-flex align-center justify-space-between py-5">
      <h3>Directions</h3>
      <div class="d-flex align-center">
        <span class="text-decoration-underline mr-2">Orders:</span>
        <span class="font-weight-bold">{{ destinations.length }}</span>
      </div>
    </div>

    <div class="d-flex">
      <!-- Map Section -->
      <div class="map-section flex-grow-1">
        <div class="map-holder-1 position-relative">
          <div :id="mapId" class="map-container"></div>
          <event-stream-driver-live-location
            v-if="driver"
            :id="driver?._id"
            @update="onUpdateDriverLiveLocation"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  getMarkerIconByStatus,
  getStatusColor,
  greenColor,
  iconSelector,
} from "~/utils/utils";
import { throttle } from "lodash";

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
      driverMarker: undefined,
      getMarkerIconByStatus,
      getStatusColor,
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
        color: greenColor,
        opacity: 0.7,
        width: 5,
        zIndex: 1,
      },
      activeRouteOptions: {
        opacity: 0.8,
        width: 5,
        zIndex: 2,
      },
      driverAnimationFrame: null,
      activeOrderId: null,
    };
  },
  watch: {
    driverLocation: {
      handler: throttle(function (newVal) {
        this.smoothUpdateDirections(newVal);
      }, 1000),
      deep: true,
    },
    destinations: {
      handler() {
        if (!this.initialLoad) {
          this.clearAllPaths().then(() => {
            this.updateAllRoutes();
          });
        }
      },
      deep: true,
    },
  },
  created() {
    this.driverLocation = {
      lat: this.driver.lat,
      lng: this.driver.lng,
      bearing: this.driver.bearing,
      isBlink: this.driver.isBlink,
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
        isBlink: NewLocation.isBlink,
      };
    },
    loadMap() {
      console.log('Loading map with ID:', this.mapId);
      console.log('Driver location:', this.driverLocation);
      
      // Initialize Mapbox map using the plugin
      this.map = this.$mapbox.utils.createMap(this.mapId, {
        zoom: 16, // Zoom in on car
        center: [this.driverLocation.lng, this.driverLocation.lat], // Mapbox uses [lng, lat]
        minZoom: 12, // Keep closer zoom
        maxZoom: 18,
      });
      
      console.log('Map created:', this.map);
      console.log('Mapbox plugin available:', !!this.$mapbox);
      console.log('Mapbox utils available:', !!this.$mapbox?.utils);

      // Add map click event for debugging
      this.map.on('click', (e) => {
        console.log('Map clicked at:', e.lngLat);
      });

      // Add zoom control listeners
      this.map.on("mouseout", () => {
        this.enableBounds = true;
      });
      this.map.on("mouseover", () => {
        this.enableBounds = false;
      });

      // Add zoom change listener to prevent over-zooming
      this.map.on("zoom", () => {
        const currentZoom = this.map.getZoom();
        if (currentZoom > 18) {
          this.map.setZoom(18);
        } else if (currentZoom < 12) {
          this.map.setZoom(12);
        }
      });

      // Initialize driver marker
      let icon = iconSelector(this.driver.status, this.driver.bearing);

      // Create custom marker element for driver
      const driverMarkerEl = document.createElement("div");
      driverMarkerEl.className = "driver-marker";
      driverMarkerEl.innerHTML = icon; // Use innerHTML for SVG icons
      driverMarkerEl.style.width = "32px";
      driverMarkerEl.style.height = "32px";
      driverMarkerEl.style.cursor = "pointer";
      driverMarkerEl.style.zIndex = "1000";
      driverMarkerEl.style.display = "flex";
      driverMarkerEl.style.alignItems = "center";
      driverMarkerEl.style.justifyContent = "center";

      this.driverMarker = this.$mapbox.utils
        .createMarker({ element: driverMarkerEl })
        .setLngLat([this.driverLocation.lng, this.driverLocation.lat])
        .addTo(this.map);

      // Add click event to driver marker
      this.driverMarker.getElement().addEventListener("click", (e) => {
        e.stopPropagation();
        console.log('Driver marker clicked!');
        this.handleDriverMarkerClick();
      });
      
      // Debug: Verify click event was added
      console.log('Added click listener to driver marker');

      this.bounds = new this.$mapbox.gl.LngLatBounds();
      this.bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);

      this.updateAllRoutes();
      this.initialLoad = false;
      
      // Debug: Log marker setup
      console.log('Map loaded with driver marker:', this.driverMarker);
      console.log('Driver marker element:', this.driverMarker?.getElement());
    },
    async updateAllRoutes() {
      this.clearAllPaths();
      this.bounds = new this.$mapbox.gl.LngLatBounds();
      this.bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);

      if (this.destinations.length === 0) return;

      let previousValidPoint = this.driverLocation;

      for (let i = 0; i < this.destinations.length; i++) {
        const currentDest = this.destinations[i];

        // Skip cancelled destinations
        if (currentDest.status.includes("CANCELLED")) {
          continue;
        }

        // For delivered destinations, draw only the historical path
        if (
          currentDest.status.includes("DELIVERED") &&
          currentDest.driverPointHistory
        ) {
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

      // Only center on driver location initially, don't force zoom
      if (this.map && this.driverLocation) {
        this.map.setCenter([this.driverLocation.lng, this.driverLocation.lat]);
        // Keep current zoom level, don't force zoom
      }
      
      // Debug: Check marker event listeners
      setTimeout(() => {
        this.debugMarkerEventListeners();
        // Test clicks after a delay
        setTimeout(() => {
          this.testMarkerClicks();
        }, 500);
      }, 1000);
    },
    drawDeliveredRoute(destination) {
      if (
        !destination.driverPointHistory ||
        destination.driverPointHistory.length < 2
      )
        return;

      // Simplify the path to remove duplicate points
      const simplifiedPath = this.simplifyPath(destination.driverPointHistory);
      const coordinates = simplifiedPath.map((p) => [p.lng, p.lat]);

      // Add source for delivered route
      this.map.addSource(`delivered-path-${destination._id}`, {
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

      // Add layer for delivered route
      this.map.addLayer({
        id: `delivered-path-${destination._id}`,
        type: "line",
        source: `delivered-path-${destination._id}`,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": this.historyRouteOptions.color,
          "line-width": this.historyRouteOptions.width,
          "line-opacity": this.historyRouteOptions.opacity,
        },
      });

      this.routeOnMap.set(
        `delivered-path-${destination._id}`,
        `delivered-path-${destination._id}`
      );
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
    async drawRoute(origin, destination, locationInformation) {
      return new Promise((resolve) => {
        this.$mapbox.utils
          .getDirections(
            [origin.lng, origin.lat],
            [destination.lng, destination.lat],
            "driving"
          )
          .then((route) => {
            if (route) {
              this.createOrUpdateRoute(
                route,
                locationInformation,
                origin,
                destination
              );
              this.bounds.extend([destination.lng, destination.lat]);
            }
            resolve();
          })
          .catch((error) => {
            console.error("Route calculation failed:", error);
            resolve();
          });
      });
    },
    createOrUpdateRoute(route, locationInformation, origin, destination) {
      const statusColor = this.getStatusColor(locationInformation.status);
      const routeId = locationInformation._id;
      const existingRoute = this.routes[routeId];

      if (existingRoute) {
        // Update existing route
        this.updateExistingRoute(
          existingRoute,
          route,
          locationInformation,
          statusColor
        );
      } else {
        // Create new route
        this.createNewRoute(
          route,
          locationInformation,
          statusColor,
          origin,
          destination
        );
      }
    },

    updateExistingRoute(
      existingRoute,
      route,
      locationInformation,
      statusColor
    ) {
      // Remove existing route layer and walking paths
      if (this.map.getLayer(`route-${locationInformation._id}`)) {
        this.map.removeLayer(`route-${locationInformation._id}`);
      }
      if (this.map.getSource(`route-${locationInformation._id}`)) {
        this.map.removeSource(`route-${locationInformation._id}`);
      }

      // Remove existing walking paths
      if (
        existingRoute.walkingPolylineStart &&
        this.map.getLayer(existingRoute.walkingPolylineStart)
      ) {
        this.map.removeLayer(existingRoute.walkingPolylineStart);
      }
      if (
        existingRoute.walkingPolylineStart &&
        this.map.getSource(existingRoute.walkingPolylineStart)
      ) {
        this.map.removeSource(existingRoute.walkingPolylineStart);
      }
      if (
        existingRoute.walkingPolylineEnd &&
        this.map.getLayer(existingRoute.walkingPolylineEnd)
      ) {
        this.map.removeLayer(existingRoute.walkingPolylineEnd);
      }
      if (
        existingRoute.walkingPolylineEnd &&
        this.map.getSource(existingRoute.walkingPolylineEnd)
      ) {
        this.map.removeSource(existingRoute.walkingPolylineEnd);
      }

      // Add updated route
      this.map.addSource(`route-${locationInformation._id}`, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: route.geometry,
        },
      });

      this.map.addLayer({
        id: `route-${locationInformation._id}`,
        type: "line",
        source: `route-${locationInformation._id}`,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": statusColor,
          "line-width": 6,
          "line-opacity": 0.9,
        },
      });

      // Update info window content
      const info = route.legs[0];
      const newContent = `
        <div class='rounded-xl'>
          <p>Distance: ${
            info?.distance
              ? `${Math.round((info.distance / 1000) * 10) / 10} km`
              : "N/A"
          }</p>
          <p>Duration: ${
            info?.duration ? `${Math.round(info.duration / 60)} min` : "N/A"
          }</p>
          <p>ETA: ${locationInformation.ETA}</p>
          <p>OrderId: #${locationInformation.orderId}</p>
          <p>Address: ${locationInformation.name}</p>
        </div>`;

      existingRoute.infoWindow.setHTML(newContent);
    },

    createNewRoute(
      route,
      locationInformation,
      statusColor,
      origin,
      destination
    ) {
      const routeId = locationInformation._id;

      // Add route source and layer
      this.map.addSource(`route-${routeId}`, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: route.geometry,
        },
      });

      this.map.addLayer({
        id: `route-${routeId}`,
        type: "line",
        source: `route-${routeId}`,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": statusColor,
          "line-width": 6,
          "line-opacity": 0.9,
        },
      });

      // Create destination marker
      const markerEl = document.createElement("div");
      markerEl.className = "destination-marker";
      markerEl.innerHTML = `<img src="${this.getMarkerIconByStatus(
        locationInformation.status
      )}" style="width: 32px; height: 40px; object-fit: contain;" />`;
      markerEl.style.width = "32px";
      markerEl.style.height = "40px";
      markerEl.style.cursor = "pointer";
      markerEl.style.zIndex = "100";
      markerEl.style.position = "relative";

      // Add order ID label
      const label = document.createElement("div");
      label.textContent = `#${locationInformation.orderId}`;
      label.style.position = "absolute";
      label.style.left = "50%";
      label.style.top = "50%";
      label.style.transform = "translate(-50%, -50%)";
      label.style.color = "#fff";
      label.style.fontWeight = "bold";
      label.style.fontSize = "11px";
      label.style.whiteSpace = "nowrap";
      label.style.textShadow = "1px 1px 2px rgba(0,0,0,0.8)";
      label.style.zIndex = "10";
      label.style.pointerEvents = "none";
      markerEl.appendChild(label);

      const endMarker = this.$mapbox.utils
        .createMarker({ element: markerEl })
        .setLngLat([destination.lng, destination.lat])
        .addTo(this.map);

      // Create info window
      const info = route.legs[0];
      const content = `
        <div class='rounded-xl'>
          <p>Distance: ${
            info?.distance
              ? `${Math.round((info.distance / 1000) * 10) / 10} km`
              : "N/A"
          }</p>
          <p>Duration: ${
            info?.duration ? `${Math.round(info.duration / 60)} min` : "N/A"
          }</p>
          <p>ETA: ${locationInformation.ETA}</p>
          <p>OrderId: #${locationInformation.orderId}</p>
          <p>Address: ${locationInformation.name}</p>
        </div>`;

      const infoWindow = this.$mapbox.utils.createPopup().setHTML(content);

      // Add walking paths if needed
      let walkingPolylineStart = null;
      let walkingPolylineEnd = null;

      // Calculate distances for walking threshold (10m)
      const originPoint = [origin.lng, origin.lat];
      const destPoint = [destination.lng, destination.lat];
      const routeCoords = route.geometry.coordinates;

      if (routeCoords.length > 0) {
        const firstRoutePoint = routeCoords[0];
        const lastRoutePoint = routeCoords[routeCoords.length - 1];

        // Calculate distances using Mapbox plugin utility
        const distanceFromOrigin = this.$mapbox.utils.calculateDistance(
          originPoint,
          firstRoutePoint
        );
        const distanceToDest = this.$mapbox.utils.calculateDistance(
          lastRoutePoint,
          destPoint
        );

        const walkFromOrigin = distanceFromOrigin > 0.01; // 10m threshold
        const walkToDest = distanceToDest > 0.01; // 10m threshold

        // Create walking path from origin to route start
        if (walkFromOrigin) {
          this.map.addSource(`walking-start-${routeId}`, {
            type: "geojson",
            data: {
              type: "Feature",
              properties: {},
              geometry: {
                type: "LineString",
                coordinates: [originPoint, firstRoutePoint],
              },
            },
          });

          this.map.addLayer({
            id: `walking-start-${routeId}`,
            type: "line",
            source: `walking-start-${routeId}`,
            layout: {
              "line-join": "round",
              "line-cap": "round",
            },
            paint: {
              "line-color": statusColor,
              "line-width": 4,
              "line-opacity": 0.8,
              "line-dasharray": [2, 5],
            },
          });

          walkingPolylineStart = `walking-start-${routeId}`;
        }

        // Create walking path from route end to destination
        if (walkToDest) {
          this.map.addSource(`walking-end-${routeId}`, {
            type: "geojson",
            data: {
              type: "Feature",
              properties: {},
              geometry: {
                type: "LineString",
                coordinates: [lastRoutePoint, destPoint],
              },
            },
          });

          this.map.addLayer({
            id: `walking-end-${routeId}`,
            type: "line",
            source: `walking-end-${routeId}`,
            layout: {
              "line-join": "round",
              "line-cap": "round",
            },
            paint: {
              "line-color": statusColor,
              "line-width": 4,
              "line-opacity": 0.8,
              "line-dasharray": [2, 5],
            },
          });

          walkingPolylineEnd = `walking-end-${routeId}`;
        }
      }

      // Store references
      this.routes[locationInformation._id] = {
        marker: endMarker,
        infoWindow: infoWindow,
        routeLayer: `route-${routeId}`,
        routeSource: `route-${routeId}`,
        walkingPolylineStart: walkingPolylineStart,
        walkingPolylineEnd: walkingPolylineEnd,
      };

      // Hover behavior
      endMarker.getElement().addEventListener("mouseover", () => {
        if (this.activeInfoWindow) this.activeInfoWindow.remove();
        infoWindow.addTo(this.map);
        this.activeInfoWindow = infoWindow;
        this.$emit("direction-hover", locationInformation._id);
      });

      endMarker.getElement().addEventListener("mouseout", () => {
        setTimeout(() => {
          const popupElement = document.querySelector(".mapboxgl-popup");
          if (popupElement && !popupElement.matches(":hover")) {
            infoWindow.remove();
            this.activeInfoWindow = null;
          }
          this.$emit("direction-hover-end", locationInformation._id);
        }, 100);
      });

      // Click behavior
      endMarker.getElement().addEventListener("click", (e) => {
        e.stopPropagation(); // Prevent map click events
        console.log('Destination marker clicked!', locationInformation.orderId);
        this.handleMarkerClick(locationInformation);
      });
      
      // Debug: Verify click event was added
      console.log('Added click listener to destination marker:', locationInformation.orderId);
    },

    clearDriverBlinking() {
      if (this.driverAnimationFrame) {
        cancelAnimationFrame(this.driverAnimationFrame);
        this.driverAnimationFrame = null;
        if (this.driverMarker) {
          this.driverMarker.getElement().style.opacity = "1";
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
        marker.getElement().style.opacity = opacity;

        markerInfo.animationFrame = requestAnimationFrame(animate);
      };

      return requestAnimationFrame(animate);
    },

    smoothUpdateDirections(newLocation) {
      if (this.driverMarker) {
        this.driverMarker.setLngLat([newLocation.lng, newLocation.lat]);

        const icon = iconSelector(this.driver.status, newLocation.bearing);
        this.driverMarker.getElement().innerHTML = icon;

        const isBlink = newLocation?.isBlink === true;
        if (isBlink) {
          this.clearDriverBlinking(); // Optional: Stop previous animation
          this.driverAnimationFrame = this.startSmoothBlinking({
            marker: this.driverMarker,
          });
        } else {
          this.clearDriverBlinking();
        }
      }

      // Only center on driver location, don't change zoom
      if (this.map && newLocation) {
        this.map.setCenter([newLocation.lng, newLocation.lat]);
        // Don't change zoom level - let user control it
      }

      if (this.destinations.length > 0) {
        const firstDestination = this.destinations[0];
        this.updateSingleRoute(
          { lat: newLocation.lat, lng: newLocation.lng },
          { lat: firstDestination.lat, lng: firstDestination.lng },
          firstDestination
        );
      }
    },

    updateSingleRoute(origin, destination, locationInformation) {
      this.$mapbox.utils
        .getDirections(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat],
          "driving"
        )
        .then((route) => {
          if (route) {
            this.createOrUpdateRoute(
              route,
              locationInformation,
              origin,
              destination
            );
          }
        })
        .catch((error) => {
          console.error("Single route update failed:", error);
        });
    },

    updateBounds(newLocation) {
      if (this.bounds) {
        this.bounds = new this.$mapbox.gl.LngLatBounds();
        this.bounds.extend([newLocation.lng, newLocation.lat]);
        this.destinations.forEach((dest) => {
          this.bounds.extend([dest.lng, dest.lat]);
        });
      }
    },

    zoomToProgressDestination() {
      if (!this.map || !this.driverLocation) return;

      // Find the first destination with PROGRESS status
      const progressDestination = this.destinations.find(
        (dest) => dest.status && dest.status.includes("PROGRESS")
      );

      if (progressDestination) {
        // Calculate optimal zoom based on distance
        const optimalZoom = this.setOptimalZoom(
          this.driverLocation,
          progressDestination
        );

        // Create bounds to include driver and the progress destination
        const bounds = new this.$mapbox.gl.LngLatBounds();
        bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);
        bounds.extend([progressDestination.lng, progressDestination.lat]);

        // Fit bounds with controlled padding and optimal zoom
        this.map.fitBounds(bounds, {
          padding: { top: 80, right: 80, bottom: 80, left: 80 },
          maxZoom: optimalZoom, // Use calculated optimal zoom
          duration: 0, // No animation
        });
      }
    },

    clearAllPaths() {
      return new Promise((resolve) => {
        // Clear all route layers and sources
        this.routeOnMap.forEach((routeId) => {
          if (this.map.getLayer(routeId)) {
            this.map.removeLayer(routeId);
          }
          if (this.map.getSource(routeId)) {
            this.map.removeSource(routeId);
          }
        });
        this.routeOnMap.clear();

        // Clear routes and markers
        Object.values(this.routes).forEach((route) => {
          if (route.marker) {
            route.marker.remove();
          }
          if (route.routeLayer && this.map.getLayer(route.routeLayer)) {
            this.map.removeLayer(route.routeLayer);
          }
          if (route.routeSource && this.map.getSource(route.routeSource)) {
            this.map.removeSource(route.routeSource);
          }
          // Clear walking paths
          if (
            route.walkingPolylineStart &&
            this.map.getLayer(route.walkingPolylineStart)
          ) {
            this.map.removeLayer(route.walkingPolylineStart);
          }
          if (
            route.walkingPolylineStart &&
            this.map.getSource(route.walkingPolylineStart)
          ) {
            this.map.removeSource(route.walkingPolylineStart);
          }
          if (
            route.walkingPolylineEnd &&
            this.map.getLayer(route.walkingPolylineEnd)
          ) {
            this.map.removeLayer(route.walkingPolylineEnd);
          }
          if (
            route.walkingPolylineEnd &&
            this.map.getSource(route.walkingPolylineEnd)
          ) {
            this.map.removeSource(route.walkingPolylineEnd);
          }
        });
        this.routes = {};
        resolve(true);
      });
    },

    // Method to set optimal zoom level based on distance
    setOptimalZoom(origin, destination) {
      if (!this.map || !origin || !destination) return;

      // Calculate distance using Mapbox plugin utility
      const distance = this.$mapbox.utils.calculateDistance(
        [origin.lng, origin.lat],
        [destination.lng, destination.lat]
      );

      // Set zoom level based on distance (distance is in km)
      let optimalZoom = 12; // Default zoom

      if (distance < 1) {
        // Less than 1km
        optimalZoom = 15;
      } else if (distance < 5) {
        // Less than 5km
        optimalZoom = 14;
      } else if (distance < 20) {
        // Less than 20km
        optimalZoom = 13;
      } else if (distance < 50) {
        // Less than 50km
        optimalZoom = 12;
      } else {
        // More than 50km
        optimalZoom = 11;
      }

      // Ensure zoom is within bounds
      optimalZoom = Math.max(8, Math.min(18, optimalZoom));

      return optimalZoom;
    },

    // Side panel methods
    selectOrder(orderId) {
      this.activeOrderId = orderId;
      this.$emit("order-selected", orderId);
    },

    zoomToOrder(destination) {
      if (!this.map || !this.driverLocation) return;

      // Create bounds to include driver and the selected destination
      const bounds = new this.$mapbox.gl.LngLatBounds();
      bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);
      bounds.extend([destination.lng, destination.lat]);

      // Fit bounds with padding
      this.map.fitBounds(bounds, {
        padding: { top: 80, right: 80, bottom: 80, left: 80 },
        maxZoom: 16,
        duration: 0,
      });

      // Highlight the selected order
      this.activeOrderId = destination._id;
    },

    showOrderInfo(destination) {
      // Create and show a popup with detailed order information
      const content = `
        <div class='order-info-popup'>
          <h4>Order #${destination.orderId}</h4>
          <div class="info-section">
            <p><strong>Status:</strong> <span style="color: ${this.getStatusColor(
              destination.status
            )}">${destination.status || "PENDING"}</span></p>
            <p><strong>Address:</strong> ${
              destination.name || "Not available"
            }</p>
            <p><strong>ETA:</strong> ${destination.ETA || "Not available"}</p>
            <p><strong>Driver Location:</strong> ${
              this.driverLocation.lat
                ? `${this.driverLocation.lat.toFixed(
                    6
                  )}, ${this.driverLocation.lng.toFixed(6)}`
                : "Not available"
            }</p>
            <p><strong>Destination:</strong> ${
              destination.lat
                ? `${destination.lat.toFixed(6)}, ${destination.lng.toFixed(6)}`
                : "Not available"
            }</p>
          </div>
        </div>
      `;

      const popup = this.$mapbox.utils
        .createPopup()
        .setHTML(content)
        .setLngLat([destination.lng, destination.lat]);

      popup.addTo(this.map);

      // Auto-remove popup after 5 seconds
      setTimeout(() => {
        if (popup.isOpen()) {
          popup.remove();
        }
      }, 5000);
    },

    handleMarkerClick(locationInformation) {
      console.log('Marker clicked:', locationInformation);
      
      // Emit event for parent component
      this.$emit('marker-clicked', locationInformation);
      
      // Zoom to the clicked destination
      this.zoomToOrder(locationInformation);
      
      // Show order info popup
      this.showOrderInfo(locationInformation);
      
      // Set as active order
      this.selectOrder(locationInformation._id);
    },

    // Debug method to check marker event listeners
    debugMarkerEventListeners() {
      console.log('=== Debugging Marker Event Listeners ===');
      
      // Check driver marker
      if (this.driverMarker) {
        const driverEl = this.driverMarker.getElement();
        console.log('Driver marker element:', driverEl);
        console.log('Driver marker click listeners:', driverEl?.onclick);
      }
      
      // Check destination markers
      Object.values(this.routes).forEach((route, index) => {
        if (route.marker) {
          const markerEl = route.marker.getElement();
          console.log(`Destination marker ${index}:`, markerEl);
          console.log(`Destination marker ${index} click listeners:`, markerEl?.onclick);
        }
      });
    },

    // Test click functionality programmatically
    testMarkerClicks() {
      console.log('=== Testing Marker Clicks ===');
      
      // Test driver marker click
      if (this.driverMarker) {
        const driverEl = this.driverMarker.getElement();
        if (driverEl) {
          console.log('Testing driver marker click...');
          driverEl.click();
        }
      }
      
      // Test first destination marker click
      const firstRoute = Object.values(this.routes)[0];
      if (firstRoute && firstRoute.marker) {
        const markerEl = firstRoute.marker.getElement();
        if (markerEl) {
          console.log('Testing first destination marker click...');
          markerEl.click();
        }
      }
    },

    handleDriverMarkerClick() {
      console.log('Driver marker clicked');
      
      // Emit event for parent component
      this.$emit('driver-marker-clicked', this.driver);
      
      // Show driver info popup
      this.showDriverInfo();
      
      // Center map on driver location
      if (this.map && this.driverLocation) {
        this.map.setCenter([this.driverLocation.lng, this.driverLocation.lat]);
        this.map.setZoom(16);
      }
    },

    showDriverInfo() {
      const content = `
        <div class='driver-info-popup'>
          <h4>Driver Information</h4>
          <div class="info-section">
            <p><strong>Name:</strong> ${this.driver.name || 'Not available'}</p>
            <p><strong>Status:</strong> <span style="color: ${this.getStatusColor(
              this.driver.status
            )}">${this.driver.status || "UNKNOWN"}</span></p>
            <p><strong>Current Location:</strong> ${
              this.driverLocation.lat
                ? `${this.driverLocation.lat.toFixed(6)}, ${this.driverLocation.lng.toFixed(6)}`
                : "Not available"
            }</p>
            <p><strong>Bearing:</strong> ${this.driverLocation.bearing || 'Not available'}°</p>
            <p><strong>Orders:</strong> ${this.destinations.length}</p>
          </div>
        </div>
      `;

      const popup = this.$mapbox.utils
        .createPopup()
        .setHTML(content)
        .setLngLat([this.driverLocation.lng, this.driverLocation.lat]);

      popup.addTo(this.map);

      // Auto-remove popup after 5 seconds
      setTimeout(() => {
        if (popup.isOpen()) {
          popup.remove();
        }
      }, 5000);
    },
  },
};
</script>

<style scoped>
.map-container {
  height: 500px;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
}

.driver-marker {
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, filter 0.2s ease;
  /* filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3)); */
}

.driver-marker:hover {
  transform: scale(1.1);
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));
}

.driver-marker svg {
  width: 100%;
  height: 100%;
  /* filter: drop-shadow(0 1px 2px rgba(0,0,0,0.2)); */
}

.destination-marker {
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.4));
  transition: transform 0.2s ease, filter 0.2s ease;
}

.destination-marker:hover {
  transform: scale(1.1);
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.6));
}

.destination-marker img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.map-container {
  height: 500px;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
}

/* Layout */
.map-section {
  flex: 1;
  margin-right: 20px;
}
</style>
