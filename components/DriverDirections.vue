<!-- <template>
  <div>
    <div class="d-flex align-center justify-space-between py-5">
      <h3>Directions</h3>
    </div>
    <div class="map-holder-1 position-relative">
      <div :id="mapId" class="map-container"></div>
      <event-stream-driver-live-location v-if="driver" :id="driver?._id" @update="onUpdateDriverLiveLocation" />
      <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0">
        <div class="d-flex align-center justify-end pa-0 ma-0">
          <div class="col-6">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  CustomMarker,
  CustomMarkerMapbox,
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
      activePopup: undefined,
      routes: {},
      markers: new Map(), // Add this for managing markers like AllDeliveriesMapV1Mapbox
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
        zIndex: 1,
      },
      activeRouteOptions: {
        strokeOpacity: 0.8,
        strokeWeight: 5,
        zIndex: 2,
      },
      driverAnimationFrame: null,
      mapboxgl: null,
      showMarkerInfoInDialog: null, // Add this for marker click handling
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
      // Get Mapbox instance from the plugin
      this.mapboxgl = this.$mapbox.gl;

      // Create Mapbox map
      this.map = new this.mapboxgl.Map({
        container: this.mapId,
        style: this.$mapbox.defaultStyle,
        center: [this.driverLocation.lng, this.driverLocation.lat],
        zoom: 16,
        minZoom: 12,
        maxZoom: 18,
      });

      // Add navigation controls
      this.map.addControl(new this.mapboxgl.NavigationControl(), "top-right");

      // Add event listeners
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

      // Wait for map to load before adding markers
      this.map.on("load", () => {
        this.initializeDriverMarker();
        this.updateAllRoutes();
        this.initialLoad = false;
      });
    },

    initializeDriverMarker() {
      // Create driver marker element
      let icon = iconSelector(this.driver.status, this.driver.bearing);
      const markerElement = document.createElement("div");
      markerElement.innerHTML = icon;
      markerElement.style.width = "32px";
      markerElement.style.height = "32px";
      markerElement.style.cursor = "pointer";

      // Create Mapbox marker
      this.driverMarker = new this.mapboxgl.Marker({
        element: markerElement,
      })
        .setLngLat([this.driverLocation.lng, this.driverLocation.lat])
        .addTo(this.map);
    },
    async updateAllRoutes() {
      this.clearAllPaths();

      // Initialize bounds for Mapbox
      const bounds = new this.mapboxgl.LngLatBounds();
      bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);

      if (this.destinations.length === 0) return;

      // First, create all markers
      this.destinations.forEach((destination) => {
        // Skip cancelled destinations
        if (destination.status.includes("CANCELLED")) {
          return;
        }

        // Create point key like AllDeliveriesMapV1Mapbox
        const pointKey = `p_${destination.lat}_${destination.lng}`;
        const pointOnMap = this.markers.get(pointKey);
        const latLng = {
          lat: destination.lat,
          lng: destination.lng,
        };

        if (!pointOnMap) {
          // Create new marker
          this.createDestinationMarker(destination, pointKey, latLng);
        } else {
          // Update existing marker
          this.updateDestinationMarker(pointOnMap, destination, pointKey);
        }

        // For delivered destinations, draw historical path
        if (destination.status.includes("DELIVERED") && destination.driverPointHistory) {
          this.drawDeliveredRoute(destination);
        }

        // Add to bounds
        bounds.extend([destination.lng, destination.lat]);
      });

      // Then, draw routes between destinations (excluding delivered ones)
      let previousValidPoint = this.driverLocation;

      for (let i = 0; i < this.destinations.length; i++) {
        const currentDest = this.destinations[i];

        // Skip cancelled destinations
        if (currentDest.status.includes("CANCELLED")) {
          continue;
        }

        // Skip delivered destinations for route drawing (they have historical paths)
        if (currentDest.status.includes("DELIVERED")) {
          previousValidPoint = currentDest; // still update previous point
          continue;
        }

        // Draw route from previous point to current destination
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
      }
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

      // Create GeoJSON for the historical path
      const routeGeoJSON = {
        type: "Feature",
        properties: {
          id: `delivered-path-${destination._id}`,
          color: this.historyRouteOptions.strokeColor,
          opacity: this.historyRouteOptions.strokeOpacity,
          weight: this.historyRouteOptions.strokeWeight,
        },
        geometry: {
          type: "LineString",
          coordinates: coordinates,
        },
      };

      // Add source and layer for the historical path
      const sourceId = `delivered-path-source-${destination._id}`;
      const layerId = `delivered-path-layer-${destination._id}`;

      if (this.map.getSource(sourceId)) {
        this.map.removeLayer(layerId);
        this.map.removeSource(sourceId);
      }

      this.map.addSource(sourceId, {
        type: "geojson",
        data: routeGeoJSON,
      });

      this.map.addLayer({
        id: layerId,
        type: "line",
        source: sourceId,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": this.historyRouteOptions.strokeColor,
          "line-opacity": this.historyRouteOptions.strokeOpacity,
          "line-width": this.historyRouteOptions.strokeWeight,
        },
      });

      this.routeOnMap.set(`delivered-path-${destination._id}`, {
        sourceId,
        layerId,
      });
    },
    // ADD THIS: New method to create destination marker for delivered orders
    createDeliveredDestinationMarker(destination) {
      const routeId = destination._id;
      const statusColor = getStatusColor(destination.status);

      // Create popup content
      const content = `
    <div class='rounded-xl'>
      <p>Distance: Historical Path</p>
      <p>Status: ${destination.status}</p>
      <p>ETA: ${destination.ETA}</p>
      <p>OrderId: #${destination.orderId}</p>
      <p>Address: ${destination.name}</p>
    </div>
  `;

      // Create popup
      const popup = new this.mapboxgl.Popup({
        offset: 25,
        closeButton: false,
        closeOnClick: false,
      }).setHTML(content);

      // Create destination marker using CustomMarkerMapbox
      const customLabelMarker = new CustomMarkerMapbox(
        { lat: destination.lat, lng: destination.lng },
        [destination],
        destination.status,
        this.map,
        (items, clickedItemId) => {
          // Handle marker click - show popup
          if (this.activePopup) this.activePopup.remove();
          popup.setLngLat([destination.lng, destination.lat]).addTo(this.map);
          this.activePopup = popup;
          this.$emit("direction-hover", destination._id);
        },
        this.mapboxgl
      );

      // Add the custom marker to the map
      customLabelMarker.addTo(this.map);

      // Store references
      this.routes[routeId] = {
        marker: customLabelMarker,
        popup: popup,
        sourceId: null, // No route source for delivered orders
        layerId: null, // No route layer for delivered orders
      };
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

      // Create GeoJSON for the historical path
      const routeGeoJSON = {
        type: "Feature",
        properties: {
          id: `delivered-path-${destination._id}`,
          color: this.historyRouteOptions.strokeColor,
          opacity: this.historyRouteOptions.strokeOpacity,
          weight: this.historyRouteOptions.strokeWeight,
        },
        geometry: {
          type: "LineString",
          coordinates: coordinates,
        },
      };

      // Add source and layer for the historical path
      const sourceId = `delivered-path-source-${destination._id}`;
      const layerId = `delivered-path-layer-${destination._id}`;

      if (this.map.getSource(sourceId)) {
        this.map.removeLayer(layerId);
        this.map.removeSource(sourceId);
      }

      this.map.addSource(sourceId, {
        type: "geojson",
        data: routeGeoJSON,
      });

      this.map.addLayer({
        id: layerId,
        type: "line",
        source: sourceId,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": this.historyRouteOptions.strokeColor,
          "line-opacity": this.historyRouteOptions.strokeOpacity,
          "line-width": this.historyRouteOptions.strokeWeight,
        },
      });

      this.routeOnMap.set(`delivered-path-${destination._id}`, {
        sourceId,
        layerId,
      });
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

    // Create destination marker like AllDeliveriesMapV1Mapbox
    createDestinationMarker(destination, pointKey, latLng) {
      // Ensure status is properly set before creating marker
      if (!destination.status || destination.status.trim() === "") {
        destination.status = "QUEUE";
      }

      const customLabelMarker = new CustomMarkerMapbox(
        latLng,
        [destination],
        destination.status,
        this.map,
        (items, clickedItemId) => {
          this.showMarkerInfoInDialog = { pointKey, itemId: clickedItemId };
        },
        this.mapboxgl
      );

      // Add the custom marker to the map
      customLabelMarker.addTo(this.map);

      const markerInfo = {
        marker: null, // No default marker, only custom marker
        type: "point",
        items: [destination],
        customLabelMarker,
        status: destination.status,
      };

      this.markers.set(pointKey, markerInfo);
    },

    // Update destination marker like AllDeliveriesMapV1Mapbox
    updateDestinationMarker(pointOnMap, destination, pointKey) {
      // Update the items array for the CustomMarker (if it's a cluster)
      this.updateOrAddItem(pointOnMap.items, destination);

      if (pointOnMap.customLabelMarker) {
        // Update the existing CustomMarker instead of recreating it
        pointOnMap.customLabelMarker.updateItems(pointOnMap.items);
        pointOnMap.customLabelMarker.show();
      } else if (pointOnMap.items && pointOnMap.items.length > 0) {
        // Create new CustomMarker for existing point
        const latLng = {
          lat: destination.lat,
          lng: destination.lng,
        };

        pointOnMap.customLabelMarker = new CustomMarkerMapbox(
          latLng,
          pointOnMap.items,
          pointOnMap.status,
          this.map,
          (items, clickedItemId) => {
            this.showMarkerInfoInDialog = {
              pointKey,
              itemId: clickedItemId,
            };
          },
          this.mapboxgl
        );

        // Add the new custom marker to the map
        pointOnMap.customLabelMarker.addTo(this.map);
      }
    },

    // Helper method to update or add item to marker items array
    updateOrAddItem(items, newItem) {
      const existingIndex = items.findIndex(item => item._id === newItem._id);
      if (existingIndex >= 0) {
        // Update existing item
        items[existingIndex] = newItem;
      } else {
        // Add new item
        items.push(newItem);
      }
    },

    async drawRoute(origin, destination, locationInformation) {
      try {
        // Use Mapbox Directions API
        const route = await this.$mapbox.utils.getDirections(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat],
          "driving"
        );
        const isRouteExists = this.routes[locationInformation._id];
        if (route && !isRouteExists) {
          // Create route layer for driving directions
          this.createRouteLayer(route, locationInformation);
        }
      } catch (error) {
        console.error("Error getting directions:", error);
      }
    },

    createRouteLayer(route, locationInformation) {
      const isRouteExists = this.routes[locationInformation._id];
      if (!route || !route.geometry) return;

      const routeId = locationInformation._id;
      const statusColor = getStatusColor(locationInformation.status);

      // Create source and layer IDs
      const sourceId = `route-source-${routeId}`;
      const layerId = `route-layer-${routeId}`;

      // Add route source
      this.map.addSource(sourceId, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: route.geometry,
        },
      });

      // Add route layer
      this.map.addLayer({
        id: layerId,
        type: "line",
        source: sourceId,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": statusColor,
          "line-opacity": this.activeRouteOptions.strokeOpacity,
          "line-width": this.activeRouteOptions.strokeWeight,
        },
      });

      // Store route layer info
      this.routes[routeId] = {
        sourceId: sourceId,
        layerId: layerId,
      };
    },

    clearDriverBlinking() {
      if (this.driverAnimationFrame) {
        cancelAnimationFrame(this.driverAnimationFrame);
        this.driverAnimationFrame = null;
        if (this.driverMarker) {
          const markerElement = this.driverMarker.getElement();
          if (markerElement) {
            markerElement.style.opacity = 1;
          }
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
        const markerElement = marker.getElement();
        if (markerElement) {
          markerElement.style.opacity = opacity;
        }

        markerInfo.animationFrame = requestAnimationFrame(animate);
      };

      return requestAnimationFrame(animate);
    },
    smoothUpdateDirections(newLocation) {
      if (this.driverMarker) {
        this.driverMarker.setLngLat([newLocation.lng, newLocation.lat]);

        // Update marker icon
        const icon = iconSelector(this.driver.status, newLocation.bearing);
        const markerElement = this.driverMarker.getElement();
        markerElement.innerHTML = icon;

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
    async updateSingleRoute(origin, destination, locationInformation) {
      try {
        const route = await this.$mapbox.utils.getDirections(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat],
          "driving"
        );
        const isRouteExists = this.routes[locationInformation._id];
        if (route && !isRouteExists) {
          this.createRouteLayer(route, locationInformation);
        }
      } catch (error) {
        console.error("Error updating single route:", error);
      }
    },
    updateBounds(newLocation) {
      if (this.mapboxgl) {
        const bounds = new this.mapboxgl.LngLatBounds();
        bounds.extend([newLocation.lng, newLocation.lat]);
        this.destinations.forEach((dest) => {
          bounds.extend([dest.lng, dest.lat]);
        });
      }
    },

    zoomToProgressDestination() {
      if (!this.map || !this.driverLocation || !this.mapboxgl) return;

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
        const bounds = new this.mapboxgl.LngLatBounds();
        bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);
        bounds.extend([progressDestination.lng, progressDestination.lat]);

        // Fit bounds with controlled padding and optimal zoom
        this.map.fitBounds(bounds, {
          padding: { top: 80, right: 80, bottom: 80, left: 80 },
          maxZoom: optimalZoom, // Use calculated optimal zoom
        });
      }
    },

    clearAllPaths() {
      return new Promise((resolve) => {
        // Clear all route layers and sources
        this.routeOnMap.forEach((item) => {
          if (item.sourceId && item.layerId) {
            if (this.map.getLayer(item.layerId)) {
              this.map.removeLayer(item.layerId);
            }
            if (this.map.getSource(item.sourceId)) {
              this.map.removeSource(item.sourceId);
            }
          }
        });
        this.routeOnMap.clear();

        // Clear all markers like AllDeliveriesMapV1Mapbox
        this.markers.forEach((markerInfo) => {
          if (markerInfo.customLabelMarker) {
            markerInfo.customLabelMarker.remove();
          }
        });
        this.markers.clear();

        // Clear routes
        this.routes = {};
        resolve(true);
      });
    },

    // Method to set optimal zoom level based on distance
    setOptimalZoom(origin, destination) {
      if (!this.map || !origin || !destination) return;

      // Calculate distance using Mapbox utils or fallback calculation
      const distance =
        this.$mapbox.utils.calculateDistance(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat]
        ) * 1000; // Convert to meters

      // Set zoom level based on distance
      let optimalZoom = 12; // Default zoom

      if (distance < 1000) {
        // Less than 1km
        optimalZoom = 15;
      } else if (distance < 5000) {
        // Less than 5km
        optimalZoom = 14;
      } else if (distance < 20000) {
        // Less than 20km
        optimalZoom = 13;
      } else if (distance < 50000) {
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
  },
  beforeDestroy() {
    // Clean up map resources
    if (this.map) {
      this.clearAllPaths();
      if (this.driverMarker) {
        this.driverMarker.remove();
      }
      this.map.remove();
    }
  },
};
</script> -->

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
import {
  CustomMarker,
  CustomMarkerMapbox,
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
      activePopup: undefined,
      routes: {},
      markers: new Map(), // Add this for managing markers like AllDeliveriesMapV1Mapbox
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
        zIndex: 1,
      },
      activeRouteOptions: {
        strokeOpacity: 0.8,
        strokeWeight: 5,
        zIndex: 2,
      },
      driverAnimationFrame: null,
      mapboxgl: null,
      showMarkerInfoInDialog: null, // Add this for marker click handling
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
      // Get Mapbox instance from the plugin
      this.mapboxgl = this.$mapbox.gl;

      // Create Mapbox map
      this.map = new this.mapboxgl.Map({
        container: this.mapId,
        style: this.$mapbox.defaultStyle,
        center: [this.driverLocation.lng, this.driverLocation.lat],
        zoom: 16,
        minZoom: 12,
        maxZoom: 18,
      });

      // Add navigation controls
      this.map.addControl(new this.mapboxgl.NavigationControl(), "top-right");

      // Add event listeners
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

      // Wait for map to load before adding markers
      this.map.on("load", () => {
        this.initializeDriverMarker();
        this.updateAllRoutes();
        this.initialLoad = false;
      });
    },

    initializeDriverMarker() {
      // Create driver marker element
      let icon = iconSelector(this.driver.status, this.driver.bearing);
      const markerElement = document.createElement("div");
      markerElement.innerHTML = icon;
      markerElement.style.width = "32px";
      markerElement.style.height = "32px";
      markerElement.style.cursor = "pointer";

      // Create Mapbox marker
      this.driverMarker = new this.mapboxgl.Marker({
        element: markerElement,
      })
        .setLngLat([this.driverLocation.lng, this.driverLocation.lat])
        .addTo(this.map);
    },
    async updateAllRoutes() {
      this.clearAllPaths();

      // Initialize bounds for Mapbox
      const bounds = new this.mapboxgl.LngLatBounds();
      bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);

      if (this.destinations.length === 0) return;

      // First, create all markers
      this.destinations.forEach((destination) => {
        // Skip cancelled destinations
        if (destination.status.includes("CANCELLED")) {
          return;
        }

        // Create point key like AllDeliveriesMapV1Mapbox
        const pointKey = `p_${destination.lat}_${destination.lng}`;
        const pointOnMap = this.markers.get(pointKey);
        const latLng = {
          lat: destination.lat,
          lng: destination.lng,
        };

        if (!pointOnMap) {
          // Create new marker
          this.createDestinationMarker(destination, pointKey, latLng);
        } else {
          // Update existing marker
          this.updateDestinationMarker(pointOnMap, destination, pointKey);
        }

        // For delivered destinations, draw historical path
        if (destination.status.includes("DELIVERED") && destination.driverPointHistory) {
          this.drawDeliveredRoute(destination);
        }

        // Add to bounds
        bounds.extend([destination.lng, destination.lat]);
      });

      // Then, draw routes between destinations (excluding delivered ones)
      let previousValidPoint = this.driverLocation;

      for (let i = 0; i < this.destinations.length; i++) {
        const currentDest = this.destinations[i];

        // Skip cancelled destinations
        if (currentDest.status.includes("CANCELLED")) {
          continue;
        }

        // Skip delivered destinations for route drawing (they have historical paths)
        if (currentDest.status.includes("DELIVERED")) {
          previousValidPoint = currentDest; // still update previous point
          continue;
        }

        // Draw route from previous point to current destination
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
      }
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

      // Create GeoJSON for the historical path
      const routeGeoJSON = {
        type: "Feature",
        properties: {
          id: `delivered-path-${destination._id}`,
          color: this.historyRouteOptions.strokeColor,
          opacity: this.historyRouteOptions.strokeOpacity,
          weight: this.historyRouteOptions.strokeWeight,
        },
        geometry: {
          type: "LineString",
          coordinates: coordinates,
        },
      };

      // Add source and layer for the historical path
      const sourceId = `delivered-path-source-${destination._id}`;
      const layerId = `delivered-path-layer-${destination._id}`;

      if (this.map.getSource(sourceId)) {
        this.map.removeLayer(layerId);
        this.map.removeSource(sourceId);
      }

      this.map.addSource(sourceId, {
        type: "geojson",
        data: routeGeoJSON,
      });

      this.map.addLayer({
        id: layerId,
        type: "line",
        source: sourceId,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": this.historyRouteOptions.strokeColor,
          "line-opacity": this.historyRouteOptions.strokeOpacity,
          "line-width": this.historyRouteOptions.strokeWeight,
        },
      });

      this.routeOnMap.set(`delivered-path-${destination._id}`, {
        sourceId,
        layerId,
      });
    },
    // ADD THIS: New method to create destination marker for delivered orders
    createDeliveredDestinationMarker(destination) {
      const routeId = destination._id;
      const statusColor = getStatusColor(destination.status);

      // Create popup content
      const content = `
    <div class='rounded-xl'>
      <p>Distance: Historical Path</p>
      <p>Status: ${destination.status}</p>
      <p>ETA: ${destination.ETA}</p>
      <p>OrderId: #${destination.orderId}</p>
      <p>Address: ${destination.name}</p>
    </div>
  `;

      // Create popup
      const popup = new this.mapboxgl.Popup({
        offset: 25,
        closeButton: false,
        closeOnClick: false,
      }).setHTML(content);

      // Create destination marker using CustomMarkerMapbox
      const customLabelMarker = new CustomMarkerMapbox(
        { lat: destination.lat, lng: destination.lng },
        [destination],
        destination.status,
        this.map,
        (items, clickedItemId) => {
          // Handle marker click - show popup
          if (this.activePopup) this.activePopup.remove();
          popup.setLngLat([destination.lng, destination.lat]).addTo(this.map);
          this.activePopup = popup;
          this.$emit("direction-hover", destination._id);
        },
        this.mapboxgl
      );

      // Add the custom marker to the map
      customLabelMarker.addTo(this.map);

      // Store references
      this.routes[routeId] = {
        marker: customLabelMarker,
        popup: popup,
        sourceId: null, // No route source for delivered orders
        layerId: null, // No route layer for delivered orders
      };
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

      // Create GeoJSON for the historical path
      const routeGeoJSON = {
        type: "Feature",
        properties: {
          id: `delivered-path-${destination._id}`,
          color: this.historyRouteOptions.strokeColor,
          opacity: this.historyRouteOptions.strokeOpacity,
          weight: this.historyRouteOptions.strokeWeight,
        },
        geometry: {
          type: "LineString",
          coordinates: coordinates,
        },
      };

      // Add source and layer for the historical path
      const sourceId = `delivered-path-source-${destination._id}`;
      const layerId = `delivered-path-layer-${destination._id}`;

      if (this.map.getSource(sourceId)) {
        this.map.removeLayer(layerId);
        this.map.removeSource(sourceId);
      }

      this.map.addSource(sourceId, {
        type: "geojson",
        data: routeGeoJSON,
      });

      this.map.addLayer({
        id: layerId,
        type: "line",
        source: sourceId,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": this.historyRouteOptions.strokeColor,
          "line-opacity": this.historyRouteOptions.strokeOpacity,
          "line-width": this.historyRouteOptions.strokeWeight,
        },
      });

      this.routeOnMap.set(`delivered-path-${destination._id}`, {
        sourceId,
        layerId,
      });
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

    // Create destination marker like AllDeliveriesMapV1Mapbox
    createDestinationMarker(destination, pointKey, latLng) {
      // Ensure status is properly set before creating marker
      if (!destination.status || destination.status.trim() === "") {
        destination.status = "QUEUE";
      }

      const customLabelMarker = new CustomMarkerMapbox(
        latLng,
        [destination],
        destination.status,
        this.map,
        (items, clickedItemId) => {
          this.showMarkerInfoInDialog = { pointKey, itemId: clickedItemId };
        },
        this.mapboxgl
      );

      // Add the custom marker to the map
      customLabelMarker.addTo(this.map);

      const markerInfo = {
        marker: null, // No default marker, only custom marker
        type: "point",
        items: [destination],
        customLabelMarker,
        status: destination.status,
      };

      this.markers.set(pointKey, markerInfo);
    },

    // Update destination marker like AllDeliveriesMapV1Mapbox
    updateDestinationMarker(pointOnMap, destination, pointKey) {
      // Update the items array for the CustomMarker (if it's a cluster)
      this.updateOrAddItem(pointOnMap.items, destination);

      if (pointOnMap.customLabelMarker) {
        // Update the existing CustomMarker instead of recreating it
        pointOnMap.customLabelMarker.updateItems(pointOnMap.items);
        pointOnMap.customLabelMarker.show();
      } else if (pointOnMap.items && pointOnMap.items.length > 0) {
        // Create new CustomMarker for existing point
        const latLng = {
          lat: destination.lat,
          lng: destination.lng,
        };

        pointOnMap.customLabelMarker = new CustomMarkerMapbox(
          latLng,
          pointOnMap.items,
          pointOnMap.status,
          this.map,
          (items, clickedItemId) => {
            this.showMarkerInfoInDialog = {
              pointKey,
              itemId: clickedItemId,
            };
          },
          this.mapboxgl
        );

        // Add the new custom marker to the map
        pointOnMap.customLabelMarker.addTo(this.map);
      }
    },

    // Helper method to update or add item to marker items array
    updateOrAddItem(items, newItem) {
      const existingIndex = items.findIndex(item => item._id === newItem._id);
      if (existingIndex >= 0) {
        // Update existing item
        items[existingIndex] = newItem;
      } else {
        // Add new item
        items.push(newItem);
      }
    },

    async drawRoute(origin, destination, locationInformation) {
      try {
        // Use Mapbox Directions API
        const route = await this.$mapbox.utils.getDirections(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat],
          "driving"
        );
        
        const isRouteExists = this.routes[locationInformation._id];
        if (route && !isRouteExists) {
          // Create route layer for driving directions with walking paths
          this.createRouteLayer(route, locationInformation, origin, destination);
        }
      } catch (error) {
        console.error("Error getting directions:", error);
      }
    },

    createRouteLayer(route, locationInformation, origin, destination) {
      if (!route || !route.geometry) return;

      const routeId = locationInformation._id;
      const statusColor = getStatusColor(locationInformation.status);

      // Extract coordinates from the route geometry
      const fullPath = route.geometry.coordinates;
      const pathLength = fullPath.length;
      const firstPoint = fullPath[0];
      const lastPoint = fullPath[pathLength - 1];

      // Calculate distances to check if walking paths are needed
      const distanceFromOrigin = this.calculateDistance(
        { lat: origin.lat, lng: origin.lng },
        { lat: firstPoint[1], lng: firstPoint[0] }
      );

      const distanceToDest = this.calculateDistance(
        { lat: lastPoint[1], lng: lastPoint[0] },
        { lat: destination.lat, lng: destination.lng }
      );

      const walkFromOrigin = distanceFromOrigin > 10;
      const walkToDest = distanceToDest > 10;

      const originWalkPath = walkFromOrigin
        ? [[origin.lng, origin.lat], firstPoint]
        : [];

      const destinationWalkPath = walkToDest
        ? [lastPoint, [destination.lng, destination.lat]]
        : [];

      // Create source and layer IDs
      const drivingSourceId = `driving-source-${routeId}`;
      const drivingLayerId = `driving-layer-${routeId}`;

      // Add driving route source
      this.map.addSource(drivingSourceId, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: fullPath,
          },
        },
      });

      // Add driving route layer
      this.map.addLayer({
        id: drivingLayerId,
        type: "line",
        source: drivingSourceId,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": statusColor,
          "line-opacity": this.activeRouteOptions.strokeOpacity,
          "line-width": this.activeRouteOptions.strokeWeight,
        },
      });

      // Add walking paths if needed
      let walkingStartSourceId = null;
      let walkingStartLayerId = null;
      let walkingEndSourceId = null;
      let walkingEndLayerId = null;

      // 🟠 Dotted walking path from origin
      if (originWalkPath.length === 2) {
        walkingStartSourceId = `walking-start-source-${routeId}`;
        this.map.addSource(walkingStartSourceId, {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: {
              type: "LineString",
              coordinates: originWalkPath,
            },
          },
        });

        walkingStartLayerId = `walking-start-layer-${routeId}`;
        this.map.addLayer({
          id: walkingStartLayerId,
          type: "line",
          source: walkingStartSourceId,
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": statusColor,
            "line-width": 4,
            "line-opacity": 0.8,
            "line-dasharray": [2, 2],
          },
        });
      }

      // 🟢 Dotted walking path to destination
      if (destinationWalkPath.length === 2) {
        walkingEndSourceId = `walking-end-source-${routeId}`;
        this.map.addSource(walkingEndSourceId, {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: {
              type: "LineString",
              coordinates: destinationWalkPath,
            },
          },
        });

        walkingEndLayerId = `walking-end-layer-${routeId}`;
        this.map.addLayer({
          id: walkingEndLayerId,
          type: "line",
          source: walkingEndSourceId,
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": statusColor,
            "line-width": 4,
            "line-opacity": 0.8,
            "line-dasharray": [2, 2],
          },
        });
      }

      // Store route layer info
      this.routes[routeId] = {
        drivingSourceId: drivingSourceId,
        drivingLayerId: drivingLayerId,
        walkingStartSourceId: walkingStartSourceId,
        walkingStartLayerId: walkingStartLayerId,
        walkingEndSourceId: walkingEndSourceId,
        walkingEndLayerId: walkingEndLayerId,
      };
    },

    // Helper method to calculate distance between two points
    calculateDistance(point1, point2) {
      // Haversine formula to calculate distance between two points
      const R = 6371e3; // Earth radius in meters
      const φ1 = (point1.lat * Math.PI) / 180;
      const φ2 = (point2.lat * Math.PI) / 180;
      const Δφ = ((point2.lat - point1.lat) * Math.PI) / 180;
      const Δλ = ((point2.lng - point1.lng) * Math.PI) / 180;

      const a =
        Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
        Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

      return R * c; // Distance in meters
    },

    clearDriverBlinking() {
      if (this.driverAnimationFrame) {
        cancelAnimationFrame(this.driverAnimationFrame);
        this.driverAnimationFrame = null;
        if (this.driverMarker) {
          const markerElement = this.driverMarker.getElement();
          if (markerElement) {
            markerElement.style.opacity = 1;
          }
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
        const markerElement = marker.getElement();
        if (markerElement) {
          markerElement.style.opacity = opacity;
        }

        markerInfo.animationFrame = requestAnimationFrame(animate);
      };

      return requestAnimationFrame(animate);
    },
    smoothUpdateDirections(newLocation) {
      if (this.driverMarker) {
        this.driverMarker.setLngLat([newLocation.lng, newLocation.lat]);

        // Update marker icon
        const icon = iconSelector(this.driver.status, newLocation.bearing);
        const markerElement = this.driverMarker.getElement();
        markerElement.innerHTML = icon;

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
    async updateSingleRoute(origin, destination, locationInformation) {
      try {
        const route = await this.$mapbox.utils.getDirections(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat],
          "driving"
        );
        const isRouteExists = this.routes[locationInformation._id];
        if (route && !isRouteExists) {
          this.createRouteLayer(route, locationInformation, origin, destination);
        }
      } catch (error) {
        console.error("Error updating single route:", error);
      }
    },
    updateBounds(newLocation) {
      if (this.mapboxgl) {
        const bounds = new this.mapboxgl.LngLatBounds();
        bounds.extend([newLocation.lng, newLocation.lat]);
        this.destinations.forEach((dest) => {
          bounds.extend([dest.lng, dest.lat]);
        });
      }
    },

    zoomToProgressDestination() {
      if (!this.map || !this.driverLocation || !this.mapboxgl) return;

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
        const bounds = new this.mapboxgl.LngLatBounds();
        bounds.extend([this.driverLocation.lng, this.driverLocation.lat]);
        bounds.extend([progressDestination.lng, progressDestination.lat]);

        // Fit bounds with controlled padding and optimal zoom
        this.map.fitBounds(bounds, {
          padding: { top: 80, right: 80, bottom: 80, left: 80 },
          maxZoom: optimalZoom, // Use calculated optimal zoom
        });
      }
    },

    clearAllPaths() {
      return new Promise((resolve) => {
        // Clear all route layers and sources
        this.routeOnMap.forEach((item) => {
          if (item.sourceId && item.layerId) {
            if (this.map.getLayer(item.layerId)) {
              this.map.removeLayer(item.layerId);
            }
            if (this.map.getSource(item.sourceId)) {
              this.map.removeSource(item.sourceId);
            }
          }
        });
        this.routeOnMap.clear();

        // Clear all driving and walking routes
        Object.keys(this.routes).forEach(routeId => {
          const route = this.routes[routeId];
          
          if (route.drivingLayerId && this.map.getLayer(route.drivingLayerId)) {
            this.map.removeLayer(route.drivingLayerId);
          }
          if (route.drivingSourceId && this.map.getSource(route.drivingSourceId)) {
            this.map.removeSource(route.drivingSourceId);
          }
          if (route.walkingStartLayerId && this.map.getLayer(route.walkingStartLayerId)) {
            this.map.removeLayer(route.walkingStartLayerId);
          }
          if (route.walkingStartSourceId && this.map.getSource(route.walkingStartSourceId)) {
            this.map.removeSource(route.walkingStartSourceId);
          }
          if (route.walkingEndLayerId && this.map.getLayer(route.walkingEndLayerId)) {
            this.map.removeLayer(route.walkingEndLayerId);
          }
          if (route.walkingEndSourceId && this.map.getSource(route.walkingEndSourceId)) {
            this.map.removeSource(route.walkingEndSourceId);
          }
        });
        this.routes = {};

        // Clear all markers like AllDeliveriesMapV1Mapbox
        this.markers.forEach((markerInfo) => {
          if (markerInfo.customLabelMarker) {
            markerInfo.customLabelMarker.remove();
          }
        });
        this.markers.clear();

        resolve(true);
      });
    },

    // Method to set optimal zoom level based on distance
    setOptimalZoom(origin, destination) {
      if (!this.map || !origin || !destination) return;

      // Calculate distance using Mapbox utils or fallback calculation
      const distance =
        this.$mapbox.utils.calculateDistance(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat]
        ) * 1000; // Convert to meters

      // Set zoom level based on distance
      let optimalZoom = 12; // Default zoom

      if (distance < 1000) {
        // Less than 1km
        optimalZoom = 15;
      } else if (distance < 5000) {
        // Less than 5km
        optimalZoom = 14;
      } else if (distance < 20000) {
        // Less than 20km
        optimalZoom = 13;
      } else if (distance < 50000) {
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
  },
  beforeDestroy() {
    // Clean up map resources
    if (this.map) {
      this.clearAllPaths();
      if (this.driverMarker) {
        this.driverMarker.remove();
      }
      this.map.remove();
    }
  },
};
</script>