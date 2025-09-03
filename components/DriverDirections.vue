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
  CustomMarkerMapbox,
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
      // New clustering system
      locationMarkers: new Map(), // Map to store markers by location key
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
      // Initialize Mapbox map using the plugin
      this.map = this.$mapbox.utils.createMap(this.mapId, {
        zoom: 16, // Zoom in on car
        center: [this.driverLocation.lng, this.driverLocation.lat], // Mapbox uses [lng, lat]
        minZoom: 12, // Keep closer zoom
        maxZoom: 18,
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
        this.handleDriverMarkerClick();
      });

      // Debug: Verify click event was added

      this.bounds = new this.$mapbox.gl.LngLatBounds();
      this.bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);

      this.updateAllRoutes();
      this.initialLoad = false;
    },
    async updateAllRoutes() {
      this.clearAllPaths();
      this.bounds = new this.$mapbox.gl.LngLatBounds();
      this.bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);

      if (this.destinations.length === 0) return;

      // Group destinations by location for clustering
      const locationGroups = new Map();

      this.destinations.forEach((dest) => {
        // Skip cancelled destinations
        if (dest.status.includes("CANCELLED")) {
          return;
        }

        const locationKey = this.generateLocationKey(dest.lat, dest.lng);

        if (!locationGroups.has(locationKey)) {
          locationGroups.set(locationKey, {
            lat: dest.lat,
            lng: dest.lng,
            items: [],
            hasDelivered: false,
            driverPointHistory: null,
          });
        }

        const group = locationGroups.get(locationKey);
        group.items.push(dest);

        // Check if any item in this group is delivered
        if (dest.status.includes("DELIVERED") && dest.driverPointHistory) {
          group.hasDelivered = true;
          group.driverPointHistory = dest.driverPointHistory;
        }
      });

      // Process each location group
      let previousValidPoint = this.driverLocation;

      for (const [locationKey, group] of locationGroups) {
        // Draw delivered route if any item in this group was delivered
        if (group.hasDelivered && group.driverPointHistory) {
          this.drawDeliveredRoute({
            _id: locationKey,
            lat: group.lat,
            lng: group.lng,
            driverPointHistory: group.driverPointHistory,
          });
        }

        // Draw route from previous point to current location group
        if (previousValidPoint) {
          await this.drawRoute(
            { lat: previousValidPoint.lat, lng: previousValidPoint.lng },
            { lat: group.lat, lng: group.lng },
            group
          );
        }

        previousValidPoint = { lat: group.lat, lng: group.lng };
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
    async drawRoute(origin, destination, locationGroup) {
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
                locationGroup,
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
    createOrUpdateRoute(route, locationGroup, origin, destination) {
      // For location groups, we need to determine the status color based on the group
      // Use the status of the first non-delivered item, or fallback to the first item
      const activeItems = locationGroup.items.filter(
        (item) => !item.status.includes("DELIVERED")
      );
      const representativeItem =
        activeItems.length > 0 ? activeItems[0] : locationGroup.items[0];

      const statusColor = this.getStatusColor(representativeItem.status);
      const locationKey = this.generateLocationKey(
        destination.lat,
        destination.lng
      );
      const existingRoute = this.routes[locationKey];

      if (existingRoute) {
        // Update existing route
        this.updateExistingRoute(
          existingRoute,
          route,
          locationGroup,
          statusColor
        );
      } else {
        // Create new route
        this.createNewRoute(
          route,
          locationGroup,
          statusColor,
          origin,
          destination
        );
      }
    },

    updateExistingRoute(existingRoute, route, locationGroup, statusColor) {
      // Get the location key from the existing route
      const locationKey = Object.keys(this.routes).find(
        (key) => this.routes[key] === existingRoute
      );

      if (!locationKey) return;

      // Remove existing route layer and walking paths
      if (this.map.getLayer(`route-${locationKey}`)) {
        this.map.removeLayer(`route-${locationKey}`);
      }
      if (this.map.getSource(`route-${locationKey}`)) {
        this.map.removeSource(`route-${locationKey}`);
      }

      // Update custom marker color if it exists
      if (existingRoute.customMarker) {
        existingRoute.customMarker.updateColor();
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
        this.map.removeLayer(existingRoute.walkingPolylineEnd);
      }

      // Add updated route
      this.map.addSource(`route-${locationKey}`, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: route.geometry,
        },
      });

      this.map.addLayer({
        id: `route-${locationKey}`,
        type: "line",
        source: `route-${locationKey}`,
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

      // Update info window content for location group
      const info = route.legs[0];
      const activeItems = locationGroup.items.filter(
        (item) => !item.status.includes("DELIVERED")
      );
      const representativeItem =
        activeItems.length > 0 ? activeItems[0] : locationGroup.items[0];

      let newContent = `
        <div class='rounded-xl'>
          <p>Distance: ${
            info?.distance
              ? `${Math.round((info.distance / 1000) * 10) / 10} km`
              : "N/A"
          }</p>
          <p>Duration: ${
            info?.duration ? `${Math.round(info.duration / 60)} min` : "N/A"
          }</p>`;

      if (locationGroup.items.length === 1) {
        // Single order at this location
        newContent += `
          <p>ETA: ${representativeItem.ETA || "N/A"}</p>
          <p>OrderId: #${
            representativeItem.orderId || representativeItem._id
          }</p>
          <p>Address: ${representativeItem.name || "N/A"}</p>`;
      } else {
        // Multiple orders at this location
        newContent += `
          <p>Orders at this location: ${locationGroup.items.length}</p>
          <p>Active orders: ${activeItems.length}</p>
          <p>Address: ${representativeItem.name || "N/A"}</p>`;
      }

      newContent += `</div>`;

      existingRoute.infoWindow.setHTML(newContent);
    },

    createNewRoute(route, locationGroup, statusColor, origin, destination) {
      const locationKey = this.generateLocationKey(
        destination.lat,
        destination.lng
      );

      // Add route source and layer
      this.map.addSource(`route-${locationKey}`, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: route.geometry,
        },
      });

      this.map.addLayer({
        id: `route-${locationKey}`,
        type: "line",
        source: `route-${locationKey}`,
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

      // Create destination marker using CustomMarkerMapbox with all items at this location
      const customMarker = new CustomMarkerMapbox(
        { lat: destination.lat, lng: destination.lng },
        locationGroup.items, // Pass all items at this location
        this.map,
        (items, clickedItemId) => {
          // Handle marker click - if clickedItemId is provided, it's a specific item
          if (clickedItemId) {
            const clickedItem = items.find(
              (item) => item._id === clickedItemId
            );
            if (clickedItem) {
              this.handleMarkerClick(clickedItem);
            }
          } else {
            // Center circle clicked - show info for the first active item
            const activeItem =
              items.find((item) => !item.status.includes("DELIVERED")) ||
              items[0];
            this.handleMarkerClick(activeItem);
          }
        },
        this.$mapbox.gl
      );

      // Add the custom marker to the map
      customMarker.addTo(this.map);

      // Get the marker instance for reference
      const endMarker = customMarker.getMarker();

      // Create info window for location group
      const info = route.legs[0];
      const activeItems = locationGroup.items.filter(
        (item) => !item.status.includes("DELIVERED")
      );
      const representativeItem =
        activeItems.length > 0 ? activeItems[0] : locationGroup.items[0];

      let content = `
        <div class='rounded-xl'>
          <p>Distance: ${
            info?.distance
              ? `${Math.round((info.distance / 1000) * 10) / 10} km`
              : "N/A"
          }</p>
          <p>Duration: ${
            info?.duration ? `${Math.round(info.duration / 60)} min` : "N/A"
          }</p>`;

      if (locationGroup.items.length === 1) {
        // Single order at this location
        content += `
          <p>ETA: ${representativeItem.ETA || "N/A"}</p>
          <p>OrderId: #${
            representativeItem.orderId || representativeItem._id
          }</p>
          <p>Address: ${representativeItem.name || "N/A"}</p>`;
      } else {
        // Multiple orders at this location
        content += `
          <p>Orders at this location: ${locationGroup.items.length}</p>
          <p>Active orders: ${activeItems.length}</p>
          <p>Address: ${representativeItem.name || "N/A"}</p>`;
      }

      content += `</div>`;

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
          this.map.addSource(`walking-start-${locationKey}`, {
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
            id: `walking-start-${locationKey}`,
            type: "line",
            source: `walking-start-${locationKey}`,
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

          walkingPolylineStart = `walking-start-${locationKey}`;
        }

        // Create walking path from route end to destination
        if (walkToDest) {
          this.map.addSource(`walking-end-${locationKey}`, {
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
            id: `walking-end-${locationKey}`,
            type: "line",
            source: `walking-end-${locationKey}`,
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

          walkingPolylineEnd = `walking-end-${locationKey}`;
        }
      }

      // Store references using location key
      this.routes[locationKey] = {
        marker: endMarker,
        customMarker: customMarker, // Store reference to CustomMarkerMapbox instance
        infoWindow: infoWindow,
        routeLayer: `route-${locationKey}`,
        routeSource: `route-${locationKey}`,
        walkingPolylineStart: walkingPolylineStart,
        walkingPolylineEnd: walkingPolylineEnd,
        items: locationGroup.items, // Store all items at this location
      };

      // Note: CustomMarkerMapbox handles its own click events through the callback
      // The hover behavior is now handled by the CustomMarkerMapbox class
      // Click behavior is handled in the CustomMarkerMapbox constructor callback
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

        // Update custom marker status if needed
        this.updateCustomMarkerStatus(firstDestination);
      }
    },

    updateSingleRoute(origin, destination, locationInformation) {
      // Find if this destination is part of a location group
      const locationKey = this.generateLocationKey(
        destination.lat,
        destination.lng
      );
      const existingRoute = this.routes[locationKey];

      if (existingRoute && existingRoute.items) {
        // Update the items in the existing route
        this.updateOrAddItem(existingRoute.items, locationInformation);

        // Update the custom marker if it exists
        if (existingRoute.customMarker) {
          existingRoute.customMarker.updateItems(existingRoute.items);
        }
      }

      this.$mapbox.utils
        .getDirections(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat],
          "driving"
        )
        .then((route) => {
          if (route) {
            // Create a location group with the single item for consistency
            const locationGroup = {
              lat: destination.lat,
              lng: destination.lng,
              items: [locationInformation],
            };

            this.createOrUpdateRoute(route, locationGroup, origin, destination);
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
          // Remove custom marker if it exists
          if (route.customMarker) {
            route.customMarker.remove();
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

        // Clear location markers
        this.locationMarkers.forEach((markerData) => {
          if (markerData.customMarker) {
            markerData.customMarker.remove();
          }
        });
        this.locationMarkers.clear();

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

    // Method to update custom marker status
    updateCustomMarkerStatus(locationInformation) {
      const locationKey = this.generateLocationKey(
        locationInformation.lat,
        locationInformation.lng
      );
      const route = this.routes[locationKey];
      if (route && route.customMarker) {
        // Update the items array with new status
        this.updateOrAddItem(route.items, locationInformation);
        route.customMarker.updateItems(route.items);
      }
    },

    // Helper method to generate location key for clustering
    generateLocationKey(lat, lng) {
      // Round to 6 decimal places for clustering (approximately 1 meter precision)
      const roundedLat = parseFloat(lat.toFixed(6));
      const roundedLng = parseFloat(lng.toFixed(6));
      return `loc_${roundedLat}_${roundedLng}`;
    },

    // Helper method to update or add item to array
    updateOrAddItem(array, newItem) {
      const index = array.findIndex((item) => item._id === newItem._id);
      if (index !== -1) {
        // If item exists, update it
        array[index] = { ...array[index], ...newItem };
      } else {
        // If item doesn't exist, add it
        array.push(newItem);
      }
    },

    // Method to remove a marker from the map
    removeLocationMarker(locationKey) {
      const markerData = this.locationMarkers.get(locationKey);
      if (!markerData) return;

      // Remove custom marker if exists
      if (markerData.customMarker) {
        markerData.customMarker.remove();
      }

      // Remove from the map
      this.locationMarkers.delete(locationKey);
    },

    // Side panel methods
    selectOrder(orderId) {
      this.activeOrderId = orderId;
      this.$emit("order-selected", orderId);
    },

    // Method to get all orders at a specific location
    getOrdersAtLocation(lat, lng) {
      const locationKey = this.generateLocationKey(lat, lng);
      const route = this.routes[locationKey];
      return route ? route.items : [];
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
      // Check if this destination is part of a location group
      const locationKey = this.generateLocationKey(
        destination.lat,
        destination.lng
      );
      const route = this.routes[locationKey];

      let content = `
        <div class='order-info-popup'>
          <h4>Order #${destination.orderId || destination._id}</h4>
          <div class="info-section">
            <p><strong>Status:</strong> <span style="color: ${this.getStatusColor(
              destination.status
            )}">${destination.status || "PENDING"}</span></p>
            <p><strong>Address:</strong> ${
              destination.name || "Not available"
            }</p>
            <p><strong>ETA:</strong> ${destination.ETA || "Not available"}</p>`;

      // Show location group information if multiple orders exist
      if (route && route.items && route.items.length > 1) {
        const activeItems = route.items.filter(
          (item) => !item.status.includes("DELIVERED")
        );
        content += `
            <p><strong>Orders at this location:</strong> ${route.items.length}</p>
            <p><strong>Active orders:</strong> ${activeItems.length}</p>`;
      }

      content += `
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
      // Emit event for parent component
      this.$emit("marker-clicked", locationInformation);

      // Emit hover events for consistency
      this.$emit("direction-hover", locationInformation._id);

      // Zoom to the clicked destination
      this.zoomToOrder(locationInformation);

      // Show order info popup
      this.showOrderInfo(locationInformation);

      // Set as active order
      this.selectOrder(locationInformation._id);

      // Clear hover after a delay
      setTimeout(() => {
        this.$emit("direction-hover-end", locationInformation._id);
      }, 1000);
    },

    // Debug method to check marker event listeners
    debugMarkerEventListeners() {},

    // Test click functionality programmatically
    testMarkerClicks() {

      // Test driver marker click
      if (this.driverMarker) {
        const driverEl = this.driverMarker.getElement();
        if (driverEl) {
          driverEl.click();
        }
      }

      // Test first destination marker click
      const firstRoute = Object.values(this.routes)[0];
      if (firstRoute && firstRoute.marker) {
        const markerEl = firstRoute.marker.getElement();
        if (markerEl) {
          markerEl.click();
        }
      }
    },

    handleDriverMarkerClick() {

      // Emit event for parent component
      this.$emit("driver-marker-clicked", this.driver);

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
            <p><strong>Name:</strong> ${this.driver.name || "Not available"}</p>
            <p><strong>Status:</strong> <span style="color: ${this.getStatusColor(
              this.driver.status
            )}">${this.driver.status || "UNKNOWN"}</span></p>
            <p><strong>Current Location:</strong> ${
              this.driverLocation.lat
                ? `${this.driverLocation.lat.toFixed(
                    6
                  )}, ${this.driverLocation.lng.toFixed(6)}`
                : "Not available"
            }</p>
            <p><strong>Bearing:</strong> ${
              this.driverLocation.bearing || "Not available"
            }°</p>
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

/* Layout */
.map-section {
  flex: 1;
  margin-right: 20px;
}
</style>
