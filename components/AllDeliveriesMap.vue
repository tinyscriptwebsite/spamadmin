<template>
  <div class="col-12 mb-4">
    <div class="card rounded-4 overflow-hidden">
      <div id="map-holder-1" class="map-holder-1 position-relative">
        <div id="map" class="dmap-1 w-100"></div>
        <orders-point v-if="receivePoints" :id="id" :orderId="orderId" :client="client" :defaultQuery="dateFilter"
          :driver="driver" :postalCode="postalCode" :city="city" @points="afterReceiveNewPoints"
          @complete="afterCompleteDrawMarkersInMap" />
        <map-header :driversList="driversList" :lastTotalMinutesMap="lastTotalMinutesMap" :orders="orders"
          :total="total" @update="activeFocus" @open-map="showRouteOnMap" />
        <div class="map-holder-1-info-holder-2">
          <!-- Center Icon Button -->
          <v-btn v-if="map" icon class="center-icon-btn grey--text mb-2" style="background: white; margin-left: .5rem;"
            @click="centerMapToCurrentView" title="Center map to all car and delivery markers" elevation="2"
            color="white">
            <v-icon>{{ mdiCrosshairsGps }}</v-icon>
          </v-btn>

          <toggle-online-markers v-if="showDriver" :total="onlineTotal || 0" @toggle="toggleOnlineMarkers"
            :key="renderMarkerControllers + 'onm'" />
          <toggle-offline-markers v-if="showDriver" @toggle="toggleOfflineMarkers" :total="offlineTotal || 0"
            :key="renderMarkerControllers + 'ofm'" />
          <DialogBox v-model="showDialog" :title="dialogTitle" :data="driverOnlineOfflineList"
            :keys="{ idKey: 'id', firstKey: 'fullName', secondKey: 'phone' }" @select="zoomToDriver" />
          <!-- <search-address-on-map v-if="geocoder" :geocoder="geocoder" @update="afterSearchAddress" /> -->
          <!-- <v-card class="d-flex white align-start justify-center flex-column pa-1 rounded-xl pt-2 mb-1" outlined flat
            max-width="200">
            <v-checkbox v-model="enableDirections" hide-details class="rounded-xl" background-color="white"
              label="Directions" :on-icon="mdiCheck" :off-icon="mdiCircleOutline" />
            <v-checkbox v-model="enableTrafficLayer" hide-details class="rounded-xl" background-color="white"
              label="Traffic" :on-icon="mdiCheck" :off-icon="mdiCircleOutline" />
          </v-card> -->
        </div>
      </div>
      <OrderInformation v-if="orderInfo !== null && orderInfo?._id && orderInfo?.orderId" :key="orderInfo?._id"
        :useSingleDrawer="true" :driverId="orderInfo?.driver?._id"
        :lastTotalMinutes="lastTotalMinutesMap[orderInfo.orderId]" :id="orderInfo?._id" :text="orderInfo.orderId"
        @close="clearOrderInfo" :driversList="driversList" @open-chat="OpenExternalChat" />

      <ExternalChat v-model="showExternalChat" :orderId="currentChatOrderId" :driverName="currentChatDriverName" />
    </div>
    <v-dialog v-model="dialog" max-width="1200" persistent @click:outside="closeDialog" @keydown.esc="closeDialog">
      <v-card>
        <div class="d-flex align-center justify-space-between">
          <v-card-title>Destination Info ({{ dialogData?.length }})</v-card-title>
          <v-btn icon @click="closeDialog" class="mr-2">
            <v-icon>{{ mdiClose }}</v-icon>
          </v-btn>
        </div>
        <v-list>
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-center font-weight-bold">Order</th>
                  <th class="text-center font-weight-bold">Driver</th>
                  <th class="text-center font-weight-bold">Stop</th>
                  <th class="text-center font-weight-bold">Destination</th>
                  <th class="text-center font-weight-bold">ETA</th>
                  <th class="text-center font-weight-bold">Delay</th>
                  <th class="text-center font-weight-bold">Status</th>
                  <th class="text-center font-weight-bold">Trip Time</th>
                  <th class="text-center font-weight-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in dialogData" :key="item._id" class="text-center">
                  <td class="fw-medium">
                    <nuxt-link :to="`/orders/details/${item._id}`"
                      class="text-black fw-semibold text-decoration-underline">#{{ item.orderId }}</nuxt-link>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <nuxt-link :to="`/staffs/drivers/details/${item?.driver?._id}`">
                      {{ item?.driver?.fullName }}
                    </nuxt-link>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <span v-if="item.status !== 'RESCHEDULE_REQUEST'">
                      {{ item.orderSequence }} of {{ item.outOf }}
                    </span>
                    <span v-else>N/A</span>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <v-tooltip top>
                      <template v-slot:activator="{ on, attrs }">
                        <span v-bind="attrs" v-on="on">
                          {{ item?.address?.length > 20 ? item.address.slice(0, 20) : "" }} <br>
                          {{ item?.address?.length > 20 ? item.address.slice(20, 40) + "..." : item.address }}
                        </span>
                      </template>
                      {{ item?.address }}
                    </v-tooltip>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <span v-if="item.status !== 'RESCHEDULE_REQUEST'">
                      {{ formatTime(item.expectedDeliveryTime, "hh:mm A") }} <br> (in {{ item.remainingMinutes }} min)
                    </span>
                    <span v-else>N/A</span>
                  </td>
                  <td class="fw-medium text-no-wrap" v-if="isDelayed(item) && item.status !== 'RESCHEDULE_REQUEST'">
                    {{ item.status.includes("DELIVERED") ? "🔴" : "" }} {{ item.status.includes("PROGRESS") ||
                      item.status.includes("PENDING") || item.status === "RESCHEDULED" ? "🟡 Due in"
                      : "" }} {{
                      formatDelay(item, orders) }} <br> {{
                      item.status.includes("DELIVERED") ? "Late" : "" }}
                  </td>
                  <td v-else-if="item.status === 'RESCHEDULE_REQUEST'">N/A</td>
                  <td class="fw-medium text-no-wrap" v-else>🟢 On Time</td>
                  <td class="fw-medium text-no-wrap">
                    <span v-if="item.status !== 'RESCHEDULE_REQUEST'" :class="{
                      'badge badge-red-1': item.status?.includes('CANCELLED'),
                      'badge badge-yellow-1':
                        item.status?.includes('PROGRESS'),
                      'badge badge-green-1':
                        item.status?.includes('DELIVERED'),
                      'badge badge-blue-1': item.status?.includes('PENDING'),
                      'badge badge-cyan-1':
                        item.status?.includes('RESCHEDULED'),
                    }">
                      {{ item.status?.replaceAll("_", " ") }}</span>
                    <v-tooltip v-if="item.status === 'RESCHEDULE_REQUEST'" top>
                      <template v-slot:activator="{ on, attrs }">
                        <span style="max-width: 100%" v-bind="attrs" v-on="on" :class="{
                          'badge badge-purple-1':
                            item.status?.includes('RESCHEDULE_REQUEST'),
                        }">{{ item?.status?.replaceAll("_", " ") }}
                        </span>
                      </template>
                      <span class="d-inline-block text-truncate">
                        {{ item?.rescheduleReason }}
                      </span>
                    </v-tooltip>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <span v-if="item.status.includes('DELIVERED')">
                      {{ calculateDeliveryTime(item) || "N/A" }} <br>
                      (Arrived {{ formatTime(item?.deliveredAt, "hh:mm A") || "N/A" }})
                    </span>
                    <span v-else>N/A</span>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <v-btn icon style="cursor: pointer" v-if="item.status !== 'RESCHEDULE_REQUEST'"
                      @click="showOrderInfo(item)">
                      <i class="fa-solid fa-up-right-from-square"></i>
                    </v-btn>
                    <v-btn icon style="cursor: pointer" v-else>
                      <nuxt-link to="/orders/rescheduling-requests" style="cursor: pointer"><i
                          class="fa-solid fa-up-right-from-square" style="color: gray"></i></nuxt-link>
                    </v-btn>
                    <v-btn icon style="cursor: pointer" @click="showRouteOnMap(item)">
                      <i class=" fa-solid fa-map"></i>
                    </v-btn>
                    <v-btn icon style="cursor: pointer">
                      <i class=" fa-solid fa-phone"></i>
                    </v-btn>
                  </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
        </v-list>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import {
  // mdiCheck,
  // mdiCircleOutline,
  mdiClose,
  mdiCrosshairsGps,
  mdiPlay,
  mdiStop,
} from "@mdi/js";
import {
  createDriverMarkerElement,
  CustomMarkerMapbox,
  formatDelay,
  formatTime,
  getMarkerIconByStatus,
  getPriority,
  getStatusColor,
  isDelayed,
  updateDriverMarkerElement,
} from "~/utils/utils";
import OrderInformation from "./OrderInformation.vue";
import ExternalChat from "./ExternalChat.vue";
import { mapboxAccessToken } from "~/config";

export default {
  props: {
    showDriver: {
      type: Boolean,
      default: false,
    },
    driver: {
      type: String,
      default: "",
    },
    postalCode: {
      type: String,
      default: "",
    },
    city: {
      type: String,
      default: "",
    },
    orderId: {
      type: Number,
      default: null,
    },
    id: {
      type: String,
      default: "",
    },
    client: {
      type: String,
      default: "",
    },
    dateFilter: {
      type: String,
      default: "",
    },
    updateMapContent: {
      type: Number,
      default: 1,
    },
    orders: {
      type: Array,
      default: () => [],
    },
    date: {
      type: Object,
      default: () => { },
    },
    socketEvent: {
      type: [Boolean, Number],
      required: false,
      default: 0,
    },
  },
  data() {
    return {
      mdiClose,
      mdiCrosshairsGps,
      formatTime,
      formatDelay,
      isDelayed,
      intialLoad: true,
      showMarkerInfoInDialog: undefined,
      dialogData: undefined,
      lastRemainingMinutesMap: {},
      lastTotalMinutesMap: {},
      dialog: false,
      orderInfo: null,
      mdiPlay,
      mdiStop,
      // mdiCircleOutline,
      // mdiCheck,
      showOnlineMarkers: true,
      showOfflineMarkers: false,
      receivePoints: false,
      // enableTrafficLayer: false,
      // enableDirections: true,
      renderMarkerControllers: 1,
      interval: null,
      total: undefined,
      directionsService: undefined,
      activeInfoWindows: [], // Array to track multiple open info windows
      markers: new Map(),
      directions: new Map(),
      previewsDirections: new Map(),
      routeOnMap: new Map(),
      bounds: null,
      boundsDuration: 500,
      map: undefined,
      isInitialLoad: true,
      center: { lat: 23.0225, lng: 72.5714 }, // Default center (Ahmedabad, India)
      zoom: 20, // Default zoom level
      postalCodePolygon: null,
      cityPolygon: null,
      geocoder: null,
      trafficLayer: null,
      whiteColor: "#fff",
      cityAreaColor: "#dd7000",
      lastPopupOpened: new Map(),
      onlineTotal: undefined,
      offlineTotal: undefined,
      drivers: [],
      driversList: [],
      showDialog: false,
      dialogTitle: "",
      driverOnlineOfflineList: [],
      showExternalChat: false,
      currentChatOrderId: "",
      currentChatDriverName: "",
      localOrders: [], // Local copy of orders data
      currentMarkerKey: null, // Store the current marker key for filtering
      batchUpdateFrame: null, // For batch marker updates
      markerIconCache: new Map(), // Cache for marker icons to improve performance
      updateTimeout: null, // For debounced updates
      _mapClickListener: null, // Store map click listener reference
      refreshIntervalMs: 2000, // Increased from 2s to 10s
    };
  },
  computed: {
    // Check if Mapbox is ready
    isMapboxReady() {
      return !!(
        this.$mapbox &&
        this.$mapbox.gl &&
        this.$mapbox.gl.LngLatBounds &&
        this.map
      );
    },
  },
  mounted() {
    // Check if Mapbox plugin is available before proceeding
    if (!this.$mapbox || !this.$mapbox.utils || !this.$mapbox.gl) {
      console.error("Mapbox plugin not available at startup");
      this.$root.Notification.error(
        "Mapbox plugin not available. Please ensure the Mapbox plugin is properly configured."
      );
      return;
    }
    this.loadMapbox();
    this.setupGlobalEventDelegation();
  },
  beforeDestroy() {
    // Clear all routes from the map
    this.clearAllRoutes();

    // Clear any remaining intervals
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }

    // Clear batch update frame
    if (this.batchUpdateFrame) {
      cancelAnimationFrame(this.batchUpdateFrame);
      this.batchUpdateFrame = null;
    }

    // Clear update timeout
    if (this.updateTimeout) {
      clearTimeout(this.updateTimeout);
      this.updateTimeout = null;
    }

    // Clear map click listener
    if (this._mapClickListener && this.map) {
      this.map.off("click", this._mapClickListener);
      this._mapClickListener = null;
    }

    // Clear route calculation timeouts
    if (this.routeCalculationTimeouts) {
      this.routeCalculationTimeouts.forEach((timeoutId) => {
        clearTimeout(timeoutId);
      });
      this.routeCalculationTimeouts.clear();
    }

    // Clear route calculation queue
    if (this.routeCalculationQueue) {
      this.routeCalculationQueue.clear();
    }

    // Clear order status history
    if (this.orderStatusHistory) {
      this.orderStatusHistory.clear();
    }
  },
  watch: {
    async showMarkerInfoInDialog(newVal) {
      if (newVal) {
        // Handle both string (legacy) and object (new) formats
        let pointKey, itemId;
        if (typeof newVal === "string") {
          pointKey = newVal;
          itemId = null;
        } else if (newVal && typeof newVal === "object") {
          pointKey = newVal.pointKey;
          itemId = newVal.itemId;
        } else {
          return;
        }

        // Store the current marker key for filtering
        this.currentMarkerKey = pointKey;

        let x = this.markers.get(pointKey);
        if (x) {
          // Get the marker's location coordinates
          const markerLocation = x.items[0]?.destinationLocation?.coordinates;

          // Filter fresh orders based on the clicked marker's location
          let ordersToUse = x.items; // Default to cached data

          if (
            this.localOrders &&
            this.localOrders.length > 0 &&
            markerLocation
          ) {
            // Find orders that match this marker's location
            const matchingOrders = this.localOrders.filter(
              (order) =>
                order.destinationLocation &&
                order.destinationLocation.coordinates &&
                Math.abs(
                  order.destinationLocation.coordinates[1] - markerLocation[1]
                ) < 0.001 &&
                Math.abs(
                  order.destinationLocation.coordinates[0] - markerLocation[0]
                ) < 0.001
            );

            // Use fresh matching orders if found, otherwise use cached data
            ordersToUse = matchingOrders.length > 0 ? matchingOrders : x.items;
          }

          // If a specific itemId was clicked, filter to show only that item
          if (itemId) {
            ordersToUse = ordersToUse.filter((item) => item._id === itemId);
          }

          this.dialogData = ordersToUse.sort((a, b) => a.order - b.order);
          if (!this.dialogData || !Array.isArray(this.dialogData)) return [];

          const groups = {};

          for (const item of this.dialogData) {
            const driverName = item.driver?.fullName || "Unassigned Driver";

            if (!groups[driverName]) {
              groups[driverName] = [];
            }
            groups[driverName].push(item);
          }
          const data = Object.keys(groups).map((driverName) => {
            return {
              driverName,
              orders: groups[driverName]
                .sort((a, b) => {
                  const timeA = a.ETAValue;
                  const timeB = b.ETAValue;
                  return timeA - timeB;
                })
                .sort((a, b) => {
                  return getPriority(a.status) - getPriority(b.status);
                }),
            };
          });
          const list = [];
          for (const item of data) {
            if (item.orders.length > 0) {
              list.push(...item.orders);
            }
          }
          // Step 3: add `outOf` field for each driver
          const withOutOf = list.map((order) => {
            // count all pending + rescheduled orders of this driver
            const outOf = this.orders.filter(
              (o) =>
                o.driver?._id === order.driver?._id &&
                (o.status !== "RESCHEDULE_REQUEST")
            ).length;

            return {
              ...order,
              outOf,
            };
          });
          this.dialogData = withOutOf;
          this.dialog = true;
        }
      }
      setTimeout(() => {
        this.showMarkerInfoInDialog = undefined;
      }, 200);
    },
    socketEvent: {
      handler(newVal, oldVal) {
        if (newVal !== oldVal && newVal > 0) {
          this.receivePoints = true;
          this.clearMarkersForFilterChange().catch((err) => {
            console.error("Error clearing markers:", err);
          });
        }
      },
      immediate: false,
      deep: false,
    },
    async city(newVal, oldVal) {
      if (newVal !== oldVal) {
        // Handle city polygon
        if (this.cityPolygon) {
          // Remove Mapbox layers and sources
          this.cityPolygon.layerIds.forEach((layerId) => {
            if (this.map.getLayer(layerId)) {
              this.map.removeLayer(layerId);
            }
          });
          if (this.map.getSource(this.cityPolygon.sourceId)) {
            this.map.removeSource(this.cityPolygon.sourceId);
          }
          this.cityPolygon = null;
        }
        this.clearMarkersForFilterChange()
        // ✅ Only draw if city has a value
        if (newVal && newVal.trim() !== "") {
          await this.drawCityArea(newVal);
        }
      }
    },
    async postalCode(newVal, oldVal) {
      if (newVal !== oldVal) {
        // Handle postal code polygon
        if (this.postalCodePolygon) {
          // Remove Mapbox layers and sources
          this.postalCodePolygon.layerIds.forEach((layerId) => {
            if (this.map.getLayer(layerId)) {
              this.map.removeLayer(layerId);
            }
          });
          if (this.map.getSource(this.postalCodePolygon.sourceId)) {
            this.map.removeSource(this.postalCodePolygon.sourceId);
          }
          this.postalCodePolygon = null;
        }
        this.clearMarkersForFilterChange()

        if (newVal && newVal.trim() !== "") {
          // Draw postal code area and let it handle the zoom
          await this.drawPostalCodeArea(newVal);
        }
      }
    },
    async driver(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.clearMarkersForFilterChange()
      }
    },
    async client(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.clearMarkersForFilterChange()
      }
    },
    async orderId(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.clearMarkersForFilterChange()
      }
    },
    async dateFilter(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.clearMarkersForFilterChange()
      }
    },
    orders: {
      handler(newOrders) {
        // When orders data is updated from parent component, update local copy
        if (newOrders && newOrders.length > 0) {
          this.localOrders = [...newOrders]; // Create a copy of the orders

          // If dialog is open and we have a current marker, update dialog with filtered data
          if (this.dialog && this.currentMarkerKey) {
            this.updateDialogWithFreshData(
              this.localOrders,
              this.currentMarkerKey
            );
          }
        }
      },
      immediate: true, // Run immediately when component is created
      deep: false, // Changed from true to false to prevent recursive calls
    },
  },
  methods: {
    // Load Mapbox GL JS
    loadMapbox() {
      // Use Mapbox plugin
      if (this.$mapbox && this.$mapbox.utils && this.$mapbox.gl) {
        this.initMap();
      } else {
        this.$root.Notification.error(
          "Mapbox plugin not available. Please ensure the Mapbox plugin is properly configured."
        );
      }
    },

    // Initialize Mapbox map
    async initMap() {
      // Check if Mapbox plugin is available
      if (!this.$mapbox || !this.$mapbox.utils || !this.$mapbox.gl) {
        console.error("Mapbox plugin not available");
        this.$root.Notification.error("Mapbox plugin not available");
        return;
      }

      // Use Mapbox plugin for map creation
      this.map = this.$mapbox.utils.createMap("map", {
        center: [this.center.lng, this.center.lat],
        style:
          this.$mapbox.defaultStyle || "mapbox://styles/mapbox/streets-v12",
        // Explicitly enable all gesture controls
        scrollZoom: true,
        doubleClickZoom: true,
        dragPan: true,
        dragRotate: true,
        keyboard: true,
        touchZoomRotate: true,
      });

      // Navigation (zoom + compass + rotate)
      this.map.addControl(new this.$mapbox.gl.NavigationControl({
        showCompass: true,
        showZoom: true,
        visualizePitch: true, // enables pitch control
      }), "bottom-right");

      // Fullscreen button
      this.map.addControl(new this.$mapbox.gl.FullscreenControl(), "bottom-right");

      // Wait for map to load
      this.map.on("load", async () => {
        await this.setupMapSources();
        this.setupMapClickEvents();
        this.receivePoints = true;
        this.startAutoRefresh()
      });
      this.map.on("error", (e) => {
        console.error("Mapbox error:", e);
        this.$root.Notification.error("Map error occurred");
      });
    },

    // Helper method to ensure style is loaded before map operations
    async ensureStyleLoaded() {
      if (!this.map) return false;

      // Check if style is already loaded
      if (this.map.isStyleLoaded()) {
        return true;
      }

      // Wait for style to load
      return new Promise((resolve) => {
        if (this.map.isStyleLoaded()) {
          resolve(true);
        } else {
          this.map.once("styledata", () => {
            resolve(true);
          });
        }
      });
    },

    startAutoRefresh() {
      if (!this.interval) {
        this.interval = setInterval(() => {
          this.updateMap();
        }, this.refreshIntervalMs);
      }
    },

    // Stop refreshing
    stopAutoRefresh() {
      if (this.interval) {
        clearInterval(this.interval);
        this.interval = null;
      }
    },
    // Setup map sources
    async setupMapSources() {
      // Ensure style is loaded before adding sources/layers
      await this.ensureStyleLoaded();

      try {
        // Add custom source to hide POI labels
        this.map.addSource("custom-source", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: [],
          },
        });

        // Add a layer to hide POI labels
        this.map.addLayer({
          id: "hide-poi-labels",
          type: "symbol",
          source: "custom-source",
          layout: {
            "text-field": "",
            "icon-image": "",
          },
        });
      } catch (error) {
        console.error("Error setting up map sources:", error);
      }
    },

    // Setup map click events
    setupMapClickEvents() {
      this._mapClickListener = (e) => {
        // Handle map clicks if needed
      };
      this.map.on("click", this._mapClickListener);
    },

    // Helper method to create origin marker element
    createOriginMarkerElement(progress) {
      const element = document.createElement("div");
      element.style.width = "30px";
      element.style.height = "30px";
      element.style.backgroundImage = progress ? "url(/images/driver-progress.svg)" : "url(/images/driver-online.png)";
      element.style.backgroundSize = "contain";
      element.style.backgroundRepeat = "no-repeat";
      element.style.cursor = "pointer";
      element.title = "Driver Origin";
      return element;
    },

    // Helper method to create destination marker element
    createDestinationMarkerElement(status) {
      const element = document.createElement("div");
      element.style.width = "25px";
      element.style.height = "25px";
      element.style.position = "";
      element.title = "Delivery Destination";
      element.innerHTML = getMarkerIconByStatus(status);
      return element;
    },

    // Helper method to create markers using Mapbox plugin
    createMarker(options) {
      const marker = this.$mapbox.utils.createMarker(options);
      return marker;
    },

    // Helper method to create popups using Mapbox plugin
    createPopup(options) {
      if (!this.$mapbox || !this.$mapbox.utils) {
        return null;
      }
      try {
        const popup = this.$mapbox.utils.createPopup(options);
        return popup;
      } catch (error) {
        console.error("Error creating popup:", error);
        return null;
      }
    },

    // Helper method to create bounds using Mapbox plugin
    createBounds() {
      return new this.$mapbox.gl.LngLatBounds();
    },

    // Helper method to get marker position for bounds calculation
    getMarkerPosition(markerInfo) {
      if (markerInfo.type === "driver" && markerInfo.marker) {
        // For driver markers, use the marker's position
        const position = markerInfo.marker.getLngLat();
        if (position && position.lat && position.lng) {
          return { lat: position.lat, lng: position.lng };
        }
      } else if (markerInfo.type === "point") {
        // For order markers, prioritize customLabelMarker position
        if (
          markerInfo.customLabelMarker &&
          markerInfo.customLabelMarker.position
        ) {
          return markerInfo.customLabelMarker.position;
        }
      }
      return null;
    },

    // Check if Mapbox plugin is available
    isMapboxPluginAvailable() {
      return !!(this.$mapbox && this.$mapbox.utils && this.$mapbox.gl);
    },
    // Method to properly close dialog and clean up routes
    closeDialog() {
      // Reset the showing route state for all items
      if (this.dialogData) {
        this.dialogData.forEach((item) => {
          this.$delete(item, "_isShowingRoute");
        });
      }

      // Close the dialog
      this.dialog = false;

      // Clear dialog data to free memory
      this.dialogData = null;
      this.currentMarkerKey = null;
      this.showMarkerInfoInDialog = undefined;
    },

    // Method to clear all routes from the map
    clearAllRoutes() {
      if (this.dialogData) {
        this.dialogData.forEach((item) => {
          this.removeRouteFromMap(item);
        });
      }

      // Also clear any routes that might be stored on items not in dialogData
      this.markers.forEach((markerInfo) => {
        if (markerInfo.items) {
          markerInfo.items.forEach((item) => {
            if (item._directionsRenderer || item._actualPathRenderer) {
              this.removeRouteFromMap(item);
            }
          });
        }
      });
    },

    // async showRouteOnMap(item) {
    //   try {
    //     // Set loading state
    //     this.$set(item, "_isShowingRoute", true);

    //     // Close dialog directly without calling closeDialog to avoid circular dependency
    //     if (this.dialogData) {
    //       this.dialogData.forEach((dialogItem) => {
    //         this.$delete(dialogItem, "_isShowingRoute");
    //       });
    //     }
    //     this.dialog = false;
    //     this.dialogData = null;
    //     this.currentMarkerKey = null;
    //     this.showMarkerInfoInDialog = undefined;
    //     // Get driver's current location (last point in history)
    //     const driverPoints = item.driverPointHistory || [];

    //     const origin = {
    //       lat:
    //         driverPoints.length > 0
    //           ? driverPoints[0].lat
    //           : item.driver.location.coordinates[1],
    //       lng:
    //         driverPoints.length > 0
    //           ? driverPoints[0].lng
    //           : item.driver.location.coordinates[0],
    //     };

    //     const destination = {
    //       lat: item.destinationLocation.coordinates[1],
    //       lng: item.destinationLocation.coordinates[0],
    //     };

    //     // Clear any existing route for this item
    //     if (item._directionsRenderer) {
    //       // Remove Mapbox layers and sources
    //       const { sourceId, layerId } = item._directionsRenderer;
    //       if (this.map.getLayer(layerId)) {
    //         this.map.removeLayer(layerId);
    //       }
    //       if (this.map.getSource(sourceId)) {
    //         this.map.removeSource(sourceId);
    //       }
    //     }
    //     if (item._actualPathRenderer) {
    //       // Remove Mapbox layers and sources
    //       const { sourceId, layerId } = item._actualPathRenderer;
    //       if (this.map.getLayer(layerId)) {
    //         this.map.removeLayer(layerId);
    //       }
    //       if (this.map.getSource(sourceId)) {
    //         this.map.removeSource(sourceId);
    //       }
    //     }
    //     // Clear any existing origin marker for this item
    //     if (item._originMarker) {
    //       item._originMarker.remove();
    //     }

    //     // Add origin marker if order status includes "DELIVERED"
    //     if (item.status && item.status.includes("DELIVERED")) {
    //       const originMarker = this.createMarker({
    //         element: this.createOriginMarkerElement(),
    //         anchor: "bottom",
    //       }).setLngLat([origin.lng, origin.lat]);

    //       originMarker.addTo(this.map);

    //       // Store the marker reference on the item
    //       this.$set(item, "_originMarker", originMarker);
    //     }

    //     // Check if we have driver point history
    //     const hasDriverHistory = driverPoints.length > 1;

    //     if (hasDriverHistory) {
    //       // Only show actual path when driver history exists using Mapbox
    //       const sourceId = `actual-path-${item._id}`;
    //       const layerId = `actual-path-layer-${item._id}`;

    //       // Add source for actual path
    //       this.map.addSource(sourceId, {
    //         type: "geojson",
    //         data: {
    //           type: "Feature",
    //           properties: {},
    //           geometry: {
    //             type: "LineString",
    //             coordinates: driverPoints.map((p) => [p.lng, p.lat]),
    //           },
    //         },
    //       });

    //       // Add layer for actual path
    //       this.map.addLayer({
    //         id: layerId,
    //         type: "line",
    //         source: sourceId,
    //         layout: {
    //           "line-join": "round",
    //           "line-cap": "round",
    //         },
    //         paint: {
    //           "line-color": getStatusColor(item.status),
    //           "line-opacity": 0.8,
    //           "line-width": 4,
    //         },
    //       });

    //       this.$set(item, "_actualPathRenderer", { sourceId, layerId });

    //       // Add walking paths for better visualization
    //       const firstPoint = driverPoints[0];
    //       const lastPoint = driverPoints[driverPoints.length - 1];

    //       // Walking path from origin to first driver point (if they're different)
    //       const distanceFromOrigin = this.calculateDistance(
    //         { lat: origin.lat, lng: origin.lng },
    //         { lat: firstPoint.lat, lng: firstPoint.lng }
    //       );

    //       if (distanceFromOrigin > 10) {
    //         // Only show if distance is more than 10 meters using Mapbox
    //         const originWalkSourceId = `origin-walk-${item._id}`;
    //         const originWalkLayerId = `origin-walk-layer-${item._id}`;

    //         // Add source for origin walk path
    //         this.map.addSource(originWalkSourceId, {
    //           type: "geojson",
    //           data: {
    //             type: "Feature",
    //             properties: {},
    //             geometry: {
    //               type: "LineString",
    //               coordinates: [
    //                 [origin.lng, origin.lat],
    //                 [firstPoint.lng, firstPoint.lat],
    //               ],
    //             },
    //           },
    //         });

    //         // Add layer for origin walk path with dotted style
    //         this.map.addLayer({
    //           id: originWalkLayerId,
    //           type: "line",
    //           source: originWalkSourceId,
    //           layout: {
    //             "line-join": "round",
    //             "line-cap": "round",
    //           },
    //           paint: {
    //             "line-color": getStatusColor(item.status),
    //             "line-opacity": 0.6,
    //             "line-width": 3,
    //             "line-dasharray": [2, 2],
    //           },
    //         });

    //         this.$set(item, "_originWalkPath", {
    //           sourceId: originWalkSourceId,
    //           layerId: originWalkLayerId,
    //         });
    //       }

    //       // Walking path from last driver point to destination (if they're different)
    //       const distanceToDest = this.calculateDistance(
    //         { lat: lastPoint.lat, lng: lastPoint.lng },
    //         { lat: destination.lat, lng: destination.lng }
    //       );

    //       if (distanceToDest > 10) {
    //         // Only show if distance is more than 10 meters using Mapbox
    //         const destWalkSourceId = `dest-walk-${item._id}`;
    //         const destWalkLayerId = `dest-walk-layer-${item._id}`;

    //         // Add source for destination walk path
    //         this.map.addSource(destWalkSourceId, {
    //           type: "geojson",
    //           data: {
    //             type: "Feature",
    //             properties: {},
    //             geometry: {
    //               type: "LineString",
    //               coordinates: [
    //                 [lastPoint.lng, lastPoint.lat],
    //                 [destination.lng, destination.lat],
    //               ],
    //             },
    //           },
    //         });

    //         // Add layer for destination walk path with dotted style
    //         this.map.addLayer({
    //           id: destWalkLayerId,
    //           type: "line",
    //           source: destWalkSourceId,
    //           layout: {
    //             "line-join": "round",
    //             "line-cap": "round",
    //           },
    //           paint: {
    //             "line-color": getStatusColor(item.status),
    //             "line-opacity": 0.6,
    //             "line-width": 3,
    //             "line-dasharray": [2, 2],
    //           },
    //         });

    //         this.$set(item, "_destWalkPath", {
    //           sourceId: destWalkSourceId,
    //           layerId: destWalkLayerId,
    //         });
    //       }

    //       // Fit bounds to show actual path using Mapbox
    //       const bounds = this.createBounds();

    //       // Include all driver points in bounds
    //       driverPoints.forEach((point) => {
    //         bounds.extend([point.lng, point.lat]);
    //       });

    //       // Also include destination and origin
    //       bounds.extend([destination.lng, destination.lat]);
    //       bounds.extend([origin.lng, origin.lat]);

    //       this.map.fitBounds(bounds, { padding: 100, duration: this.boundsDuration });
    //     } else {
    //       // Show planned route only when no driver history exists using Mapbox Directions API
    //       try {
    //         const response = await fetch(
    //           `https://api.mapbox.com/directions/v5/mapbox/driving/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?geometries=geojson&access_token=${mapboxAccessToken}`
    //         );

    //         if (response.ok) {
    //           const data = await response.json();

    //           if (data.routes && data.routes.length > 0) {
    //             const route = data.routes[0];
    //             const sourceId = `planned-route-${item._id}`;
    //             const layerId = `planned-route-layer-${item._id}`;

    //             // Add source for planned route
    //             this.map.addSource(sourceId, {
    //               type: "geojson",
    //               data: route.geometry,
    //             });

    //             // Add layer for planned route
    //             this.map.addLayer({
    //               id: layerId,
    //               type: "line",
    //               source: sourceId,
    //               layout: {
    //                 "line-join": "round",
    //                 "line-cap": "round",
    //               },
    //               paint: {
    //                 "line-color": getStatusColor(item.status),
    //                 "line-opacity": 1.0,
    //                 "line-width": 5,
    //               },
    //             });

    //             this.$set(item, "_directionsRenderer", { sourceId, layerId });
    //             // Add walking paths for better visualization
    //             const firstPoint = driverPoints[0];
    //             const lastPoint = driverPoints[driverPoints.length - 1];

    //             // Walking path from origin to first driver point (if they're different)
    //             const distanceFromOrigin = this.calculateDistance(
    //               { lat: origin.lat, lng: origin.lng },
    //               { lat: firstPoint.lat, lng: firstPoint.lng }
    //             );

    //             if (distanceFromOrigin > 10) {
    //               // Only show if distance is more than 10 meters using Mapbox
    //               const originWalkSourceId = `planned-origin-walk-${item._id}`;
    //               const originWalkLayerId = `planned-origin-walk-layer-${item._id}`;

    //               // Add source for origin walk path
    //               this.map.addSource(originWalkSourceId, {
    //                 type: "geojson",
    //                 data: {
    //                   type: "Feature",
    //                   properties: {},
    //                   geometry: {
    //                     type: "LineString",
    //                     coordinates: [
    //                       [origin.lng, origin.lat],
    //                       [firstPoint.lng, firstPoint.lat],
    //                     ],
    //                   },
    //                 },
    //               });

    //               // Add layer for origin walk path with dotted style
    //               this.map.addLayer({
    //                 id: originWalkLayerId,
    //                 type: "line",
    //                 source: originWalkSourceId,
    //                 layout: {
    //                   "line-join": "round",
    //                   "line-cap": "round",
    //                 },
    //                 paint: {
    //                   "line-color": getStatusColor(item.status),
    //                   "line-opacity": 0.6,
    //                   "line-width": 3,
    //                   "line-dasharray": [2, 2],
    //                 },
    //               });

    //               this.$set(item, "_originWalkPath", {
    //                 sourceId: originWalkSourceId,
    //                 layerId: originWalkLayerId,
    //               });
    //             }

    //             // Walking path from last driver point to destination (if they're different)
    //             const distanceToDest = this.calculateDistance(
    //               { lat: lastPoint.lat, lng: lastPoint.lng },
    //               { lat: destination.lat, lng: destination.lng }
    //             );

    //             if (distanceToDest > 10) {
    //               // Only show if distance is more than 10 meters using Mapbox
    //               const destWalkSourceId = `planned-dest-walk-${item._id}`;
    //               const destWalkLayerId = `planned-dest-walk-layer-${item._id}`;

    //               // Add source for destination walk path
    //               this.map.addSource(destWalkSourceId, {
    //                 type: "geojson",
    //                 data: {
    //                   type: "Feature",
    //                   properties: {},
    //                   geometry: {
    //                     type: "LineString",
    //                     coordinates: [
    //                       [lastPoint.lng, lastPoint.lat],
    //                       [destination.lng, destination.lat],
    //                     ],
    //                   },
    //                 },
    //               });

    //               // Add layer for destination walk path with dotted style
    //               this.map.addLayer({
    //                 id: destWalkLayerId,
    //                 type: "line",
    //                 source: destWalkSourceId,
    //                 layout: {
    //                   "line-join": "round",
    //                   "line-cap": "round",
    //                 },
    //                 paint: {
    //                   "line-color": getStatusColor(item.status),
    //                   "line-opacity": 0.6,
    //                   "line-width": 3,
    //                   "line-dasharray": [2, 2],
    //                 },
    //               });

    //               this.$set(item, "_destWalkPath", {
    //                 sourceId: destWalkSourceId,
    //                 layerId: destWalkLayerId,
    //               });
    //             }
    //             // Fit bounds to show planned route using Mapbox
    //             const bounds = this.createBounds();
    //             bounds.extend([origin.lng, origin.lat]);
    //             bounds.extend([destination.lng, destination.lat]);

    //             this.map.fitBounds(bounds, { padding: 100, duration: this.boundsDuration });
    //           }
    //         }
    //       } catch (error) {
    //         console.error("Error fetching planned route:", error);
    //       }

    //       // Store the renderer reference on the item (already done above)
    //     }

    //     // Ensure map click events are properly set up after showing route
    //     this.ensureMapClickEvents();

    //     // Automatically remove after 10 seconds
    //     setTimeout(() => {
    //       this.removeRouteFromMap(item);
    //     }, 10000);
    //   } catch (error) {
    //     console.error("Error showing route:", error);
    //     this.$root.Notification.error("Could not display route");
    //   } finally {
    //     this.$set(item, "_isShowingRoute", false);
    //   }
    // },

    async showRouteOnMap(item) {
      try {
        // Set loading state
        this.$set(item, "_isShowingRoute", true);

        // Close dialog directly without calling closeDialog to avoid circular dependency
        if (this.dialogData) {
          this.dialogData.forEach((dialogItem) => {
            this.$delete(dialogItem, "_isShowingRoute");
          });
        }
        this.dialog = false;
        this.dialogData = null;
        this.currentMarkerKey = null;
        this.showMarkerInfoInDialog = undefined;

        // Get driver's current location (last point in history)
        const driverPoints = item.driverPointHistory || [];

        const origin = {
          lat:
            driverPoints.length > 0
              ? driverPoints[0].lat
              : item.driver.location.coordinates[1],
          lng:
            driverPoints.length > 0
              ? driverPoints[0].lng
              : item.driver.location.coordinates[0],
        };

        const destination = {
          lat: item.destinationLocation.coordinates[1],
          lng: item.destinationLocation.coordinates[0],
        };


        // 🔹 Helper function to add walking path
        const addWalkingPath = (from, to, prefix, aboveLayerId) => {
          const distance = this.calculateDistance(from, to);

          if (distance > 10) {
            const sourceId = `${prefix}-walk-${item._id}`;
            const layerId = `${prefix}-walk-layer-${item._id}`;

            if (this.map.getLayer(layerId)) this.map.removeLayer(layerId);
            if (this.map.getSource(sourceId)) this.map.removeSource(sourceId);

            this.map.addSource(sourceId, {
              type: "geojson",
              data: {
                type: "Feature",
                properties: {},
                geometry: {
                  type: "LineString",
                  coordinates: [
                    [from.lng, from.lat],
                    [to.lng, to.lat],
                  ],
                },
              },
            });

            this.map.addLayer(
              {
                id: layerId,
                type: "line",
                source: sourceId,
                layout: {
                  "line-join": "round",
                  "line-cap": "round",
                },
                paint: {
                  "line-color": getStatusColor(item.status),
                  "line-opacity": 0.6,
                  "line-width": 3,
                  "line-dasharray": [2, 2],
                },
              },
              aboveLayerId // ensure it renders above the main route
            );

            return { sourceId, layerId };
          }
          return null;
        };

        // Clear any existing route for this item
        if (item._directionsRenderer) {
          const { sourceId, layerId } = item._directionsRenderer;
          if (this.map.getLayer(layerId)) this.map.removeLayer(layerId);
          if (this.map.getSource(sourceId)) this.map.removeSource(sourceId);
        }
        if (item._actualPathRenderer) {
          const { sourceId, layerId } = item._actualPathRenderer;
          if (this.map.getLayer(layerId)) this.map.removeLayer(layerId);
          if (this.map.getSource(sourceId)) this.map.removeSource(sourceId);
        }
        if (item._originMarker) {
          item._originMarker.remove();
        }

        // Add origin marker if delivered
        if (item.status && item.status.includes("DELIVERED")) {
          const originMarker = this.createMarker({
            element: this.createOriginMarkerElement(),
            anchor: "bottom",
          }).setLngLat([origin.lng, origin.lat]);

          originMarker.addTo(this.map);
          this.$set(item, "_originMarker", originMarker);
        }

        // Check if we have driver history
        const hasDriverHistory = driverPoints.length > 1;

        if (hasDriverHistory) {
          // Actual path
          const sourceId = `actual-path-${item._id}`;
          const layerId = `actual-path-layer-${item._id}`;

          this.map.addSource(sourceId, {
            type: "geojson",
            data: {
              type: "Feature",
              properties: {},
              geometry: {
                type: "LineString",
                coordinates: driverPoints.map((p) => [p.lng, p.lat]),
              },
            },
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
              "line-color": getStatusColor(item.status),
              "line-opacity": 0.8,
              "line-width": 4,
            },
          });

          this.$set(item, "_actualPathRenderer", { sourceId, layerId });

          const firstPoint = driverPoints[0];
          const lastPoint = driverPoints[driverPoints.length - 1];

          // Walking paths
          this.$set(item, "_originWalkPath", addWalkingPath(origin, firstPoint, "origin", layerId));
          this.$set(item, "_destWalkPath", addWalkingPath(lastPoint, destination, "dest", layerId));

          // Fit bounds
          const bounds = this.createBounds();
          driverPoints.forEach((p) => bounds.extend([p.lng, p.lat]));
          bounds.extend([destination.lng, destination.lat]);
          bounds.extend([origin.lng, origin.lat]);
          this.map.fitBounds(bounds, { padding: 100, duration: this.boundsDuration });
        } else {
          // Planned route
          try {
            const response = await fetch(
              `https://api.mapbox.com/directions/v5/mapbox/driving/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?geometries=geojson&access_token=${mapboxAccessToken}`
            );

            if (response.ok) {
              const data = await response.json();

              if (data.routes && data.routes.length > 0) {
                const route = data.routes[0];
                const sourceId = `planned-route-${item._id}`;
                const layerId = `planned-route-layer-${item._id}`;

                this.map.addSource(sourceId, {
                  type: "geojson",
                  data: route.geometry,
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
                    "line-color": getStatusColor(item.status),
                    "line-opacity": 1.0,
                    "line-width": 5,
                  },
                });

                this.$set(item, "_directionsRenderer", { sourceId, layerId });

                // Use fallback when no driver points
                const firstPoint = {
                  lat: route.geometry.coordinates[0][1],
                  lng: route.geometry.coordinates[0][0],
                }
                const lastPoint = {
                  lat: route.geometry.coordinates[route.geometry.coordinates.length - 1][1],
                  lng: route.geometry.coordinates[route.geometry.coordinates.length - 1][0],
                }
                this.$set(item, "_originWalkPath", addWalkingPath(origin, firstPoint, "planned-origin", layerId));
                this.$set(item, "_destWalkPath", addWalkingPath(lastPoint, destination, "planned-dest", layerId));

                const bounds = this.createBounds();
                bounds.extend([origin.lng, origin.lat]);
                bounds.extend([destination.lng, destination.lat]);
                this.map.fitBounds(bounds, { padding: 100, duration: this.boundsDuration });
              }
            }
          } catch (error) {
            console.error("Error fetching planned route:", error);
          }
        }

        this.ensureMapClickEvents();

        // Auto remove after 10s
        setTimeout(() => {
          this.removeRouteFromMap(item);
        }, 10000);
      } catch (error) {
        console.error("Error showing route:", error);
        this.$root.Notification.error("Could not display route");
      } finally {
        this.$set(item, "_isShowingRoute", false);
      }
    },
    async drawPostalCodeArea(areaCode) {
      try {
        // Use Mapbox Geocoding API
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${areaCode}.json?access_token=${mapboxAccessToken}&types=postcode`
        );
        const data = await response.json();

        if (data.features && data.features.length > 0) {
          const feature = data.features[0];
          const center = feature.center;
          this.map.setCenter(center);

          // Handle boundary coordinates for accurate highlight
          if (feature.bbox) {
            const [minLng, minLat, maxLng, maxLat] = feature.bbox;
            const coords = [
              [maxLng, maxLat],
              [maxLng, minLat],
              [minLng, minLat],
              [minLng, maxLat],
              [maxLng, maxLat],
            ];

            try {
              // Remove existing polygon if it exists
              if (this.postalCodePolygon) {
                this.map.removeLayer("postal-code-polygon");
                this.map.removeSource("postal-code-source");
              }

              // Add source for the polygon
              this.map.addSource("postal-code-source", {
                type: "geojson",
                data: {
                  type: "Feature",
                  properties: {},
                  geometry: {
                    type: "Polygon",
                    coordinates: [coords],
                  },
                },
              });

              // Add layer for the polygon
              this.map.addLayer({
                id: "postal-code-polygon",
                type: "fill",
                source: "postal-code-source",
                paint: {
                  "fill-color": "#ff0000",
                  "fill-opacity": 0.3,
                },
              });

              // Add stroke layer
              this.map.addLayer({
                id: "postal-code-stroke",
                type: "line",
                source: "postal-code-source",
                paint: {
                  "line-color": "#ff0000",
                  "line-opacity": 0.8,
                  "line-width": 2,
                },
              });

              // Store polygon info
              this.postalCodePolygon = {
                sourceId: "postal-code-source",
                layerIds: ["postal-code-polygon", "postal-code-stroke"],
              };

              // Fit bounds to the polygon
              const bounds = this.createBounds();
              coords.forEach((coord) => bounds.extend(coord));
              this.map.fitBounds(bounds, { padding: 100, duration: this.boundsDuration });
              // ⏳ Remove polygon after 10 seconds
              setTimeout(() => {
                if (this.postalCodePolygon) {
                  this.postalCodePolygon.layerIds.forEach((layerId) => {
                    if (this.map.getLayer(layerId)) this.map.removeLayer(layerId);
                  });
                  if (this.map.getSource(this.postalCodePolygon.sourceId)) {
                    this.map.removeSource(this.postalCodePolygon.sourceId);
                  }
                  this.postalCodePolygon = null;
                }
              }, 10000);
            } catch (error) {
              console.warn("Error creating postal code polygon:", error);
            }
          } else {
            this.map.setCenter(center);
          }
        } else {
          console.warn("Postal code geocoding failed: No results found");
        }
      } catch (error) {
        console.warn("Error in postal code geocoding:", error);
      }
    },
    async drawCityArea(city) {
      try {
        // Use Mapbox Geocoding API
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${city}.json?access_token=${mapboxAccessToken}&types=place`
        );
        const data = await response.json();

        if (data.features && data.features.length > 0) {
          const feature = data.features[0];
          const center = feature.center;
          this.map.setCenter(center);

          if (feature.bbox) {
            const [minLng, minLat, maxLng, maxLat] = feature.bbox;
            const coords = [
              [maxLng, maxLat],
              [maxLng, minLat],
              [minLng, minLat],
              [minLng, maxLat],
              [maxLng, maxLat],
            ];

            try {
              // Remove existing polygon if it exists
              if (this.cityPolygon) {
                this.cityPolygon.layerIds.forEach((layerId) => {
                  if (this.map.getLayer(layerId)) {
                    this.map.removeLayer(layerId);
                  }
                });
                if (this.map.getSource("city-source")) {
                  this.map.removeSource("city-source");
                }
              }

              // Add source for the polygon
              this.map.addSource("city-source", {
                type: "geojson",
                data: {
                  type: "Feature",
                  properties: {},
                  geometry: {
                    type: "Polygon",
                    coordinates: [coords],
                  },
                },
              });

              // Add layer for the polygon
              this.map.addLayer({
                id: "city-polygon",
                type: "fill",
                source: "city-source",
                paint: {
                  "fill-color": this.cityAreaColor || "#0000ff",
                  "fill-opacity": 0.3,
                },
              });

              // Add stroke layer
              this.map.addLayer({
                id: "city-stroke",
                type: "line",
                source: "city-source",
                paint: {
                  "line-color": this.cityAreaColor || "#0000ff",
                  "line-opacity": 0.8,
                  "line-width": 2,
                },
              });

              // Store polygon info
              this.cityPolygon = {
                sourceId: "city-source",
                layerIds: ["city-polygon", "city-stroke"],
              };

              // Manually calculate the bounds
              const bounds = this.createBounds();
              coords.forEach((coord) => bounds.extend(coord));
              this.map.fitBounds(bounds, { padding: 100, duration: this.boundsDuration });
              // ⏳ Remove polygon after 10 seconds
              setTimeout(() => {
                if (this.cityPolygon) {
                  this.cityPolygon.layerIds.forEach((layerId) => {
                    if (this.map.getLayer(layerId)) this.map.removeLayer(layerId);
                  });
                  if (this.map.getSource(this.cityPolygon.sourceId)) {
                    this.map.removeSource(this.cityPolygon.sourceId);
                  }
                  this.cityPolygon = null;
                }
              }, 10000);
            } catch (error) {
              console.warn("Error creating city polygon:", error);
            }
          } else {
            this.map.setCenter(center);
          }
        } else {
          console.warn("City geocoding failed: No results found");
        }
      } catch (error) {
        console.warn("Error in city geocoding:", error);
      }
    },
    async updateMap() {
      try {
        await this.getData()

        if (!this.drivers.length) return;

        // Skip expensive operations if data hasn't changed significantly
        const hasSignificantChanges = this.detectSignificantChanges();

        if (!hasSignificantChanges) {
          return;
        }

        const currentDate = new Date().getDate();

        if (new Date(this.date.end).getDate() === currentDate) {
          if (this.orderId || this.client || this.postalCode || this.city) {
            this.drivers = this.drivers.filter(item => {
              return this.orders.some(order => order.driver && order.driver._id === item.driver._id);
            });
          }
          await this.batchProcessDrivers(this.drivers);
        }
      }
      catch (error) {
        console.error("Error updating map:", error);
      }
    },
    // 🚀 ENHANCED: Detect significant changes including driver status, blink, and location
    detectSignificantChanges() {
      if (!this.drivers || this.drivers.length === 0) return true;

      // Check for any important changes in driver data
      const hasImportantChanges = this.drivers.some((driver) => {
        const existingMarker = this.markers.get(driver.driver._id);
        if (!existingMarker) return true; // New driver

        const existingDriver = existingMarker.driver;
        if (!existingDriver) return true; // No existing driver data

        // 1. Check location changes (more than 5 meters for better responsiveness)
        const currentPos = existingMarker.marker?.getLngLat();
        if (currentPos) {
          const newLat = driver.driver.lat;
          const newLng = driver.driver.lng;

          const distance = this.calculateDistance(currentPos, {
            lat: newLat,
            lng: newLng,
          });
          if (distance > 5) {
            // Reduced threshold for better responsiveness
            return true;
          }
        }

        // 2. Check blink status changes
        const oldBlink = existingDriver.isBlink;
        const newBlink = driver.driver.isBlink;
        if (oldBlink !== newBlink) {
          return true;
        }

        // 3. Check online/offline status changes
        const oldOnline = existingDriver.isOnline;
        const newOnline = driver.driver.isOnline;
        if (oldOnline !== newOnline) {
          return true;
        }

        // 4. Check bearing changes (driver direction)
        const oldBearing = existingDriver.bearing;
        const newBearing = driver.driver.bearing;
        if (oldBearing !== newBearing) {
          return true;
        }

        // 5. Check order status changes
        const oldOrderStatus = existingDriver.activeDriverOrder?.status;
        const newOrderStatus = driver.order?.status;
        if (oldOrderStatus !== newOrderStatus) {
          return true;
        }

        // 6. Check remaining minutes for urgent updates
        const oldRemainingMinutes =
          existingDriver.activeDriverOrder?.remainingMinutes;
        const newRemainingMinutes = driver.order?.remainingMinutes;
        if (oldRemainingMinutes !== newRemainingMinutes) {
          // If remaining minutes is less than 10, always update
          if (newRemainingMinutes < 10) {
            return true;
          }
          // For other changes, check if difference is significant
          if (Math.abs(oldRemainingMinutes - newRemainingMinutes) > 2) {
            return true;
          }
        }

        // 7. Check if driver has a new order assigned
        const oldOrderId = existingDriver.activeDriverOrder?.orderId;
        const newOrderId = driver.order?.orderId;
        if (oldOrderId !== newOrderId) {
          return true;
        }

        return false; // No significant changes detected
      });

      if (hasImportantChanges) {
      } else {
      }

      return hasImportantChanges;
    },
    // 🚀 NEW: Batch process drivers for better performance
    async batchProcessDrivers(drivers) {
      const batchSize = 5; // Process 5 drivers at a time
      const batches = [];

      for (let i = 0; i < drivers.length; i += batchSize) {
        batches.push(drivers.slice(i, i + batchSize));
      }

      for (const batch of batches) {
        await this.processDriverBatch(batch);
        // Small delay between batches to prevent UI blocking
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
    },

    // // 🚀 NEW: Process a batch of drivers
    // async processDriverBatch(driverBatch) {

    //   for (const item of driverBatch) {
    //     // Skip if driver has no valid coordinates
    //     if (!item.driver.lat || !item.driver.lng || isNaN(item.driver.lat) || isNaN(item.driver.lng)) {
    //       console.warn("Invalid coordinates for driver:", item.driver._id, item.driver.lat, item.driver.lng);
    //       continue;
    //     }

    //     const newPosition = {
    //       lat: item.driver.lat,
    //       lng: item.driver.lng,
    //     };
    //     const icon = iconSelector(item.order?.status, item.driver.bearing);
    //     const isBlink = item.driver?.isBlink === true;

    //     // Get or create marker info
    //     let markerInfo = this.markers.get(item.driver._id);
    //     const { infoContent } =
    //       this.createInfoWindow(item.driver, item.total, item.order);
    //     if (markerInfo) {
    //       // Update existing marker - exactly like DriverDirections.vue
    //       const marker = markerInfo.marker;

    //       marker.setLngLat([newPosition.lng, newPosition.lat]);
    //       const icon = iconSelector(item.order?.status, item.driver.bearing);
    //       marker.getElement().innerHTML = icon;
    //       // 🟢 Preserve popup state
    //       const wasOpen =
    //         markerInfo.infoWindow && markerInfo.infoWindow.isOpen();

    //       markerInfo.infoWindow.setHTML(infoContent);
    //       marker.setPopup(markerInfo.infoWindow);

    //       if (wasOpen && !markerInfo.infoWindow.isOpen()) {
    //         // Reopen if it was open before update
    //         markerInfo.infoWindow.addTo(this.map);
    //       }
    //       markerInfo.isOnline = item.driver.isOnline;
    //       markerInfo.driver = item.driver; // Update driver data
    //       // Clear any existing animation
    //       this.clearMarkerAnimation(markerInfo);

    //       // Set new animation if delayed
    //       if (isBlink) {
    //         this.startSmoothBlinking(markerInfo);
    //       } else {
    //         // For Mapbox markers, reset opacity
    //         if (marker.getElement) {
    //           const element = marker.getElement();
    //           if (element) {
    //             element.style.opacity = "1";
    //           }
    //         }
    //       }

    //       // Update visibility based on current settings
    //       if (markerInfo.isOnline) {
    //         if (this.showOnlineMarkers) {
    //           markerInfo.marker.addTo(this.map);
    //         } else {
    //           markerInfo.marker.remove();
    //         }
    //       } else {
    //         if (this.showOfflineMarkers) {
    //           markerInfo.marker.addTo(this.map);
    //         } else {
    //           markerInfo.marker.remove();
    //         }
    //       }
    //     } else {
    //       // Create new marker using Mapbox - exactly like DriverDirections.vue
    //       const marker = this.$mapbox.utils
    //         .createMarker({
    //           element: createDriverMarkerElement(icon, item.driver.fullName),
    //         })
    //         .setLngLat([+newPosition.lng, +newPosition.lat]);
    //       const infoWindow = this.createPopup({
    //         closeButton: false,
    //         closeOnClick: false,
    //         className: "custom-popup",
    //         maxWidth: "350px",
    //         anchor: "bottom",
    //         offset: [0, -10]
    //       });


    //       if (infoWindow) {
    //         infoWindow.setHTML(infoContent);
    //         // ✅ rebind listeners every update
    //         marker.setPopup(infoWindow);
    //       }

    //       // Create new marker info
    //       markerInfo = {
    //         marker,
    //         infoWindow,
    //         isOnline: item.driver.isOnline,
    //         driver: item.driver,
    //         type: "driver",
    //         animationFrame: null,
    //         startTime: null,
    //       };

    //       // Set animation if delayed
    //       if (isBlink) {
    //         this.startSmoothBlinking(markerInfo);
    //       } else {
    //         // For Mapbox markers, reset opacity
    //         if (marker.getElement) {
    //           const element = marker.getElement();
    //           if (element) {
    //             element.style.opacity = "1";
    //           }
    //         }
    //       }
    //       // Store in the map
    //       this.markers.set(item.driver._id, markerInfo);
    //     }
    //     // ✅ Auto-popup when remainingMinutes changes
    //     if (
    //       item.order &&
    //       item.order.status?.includes("PROGRESS") &&
    //       item.order.remainingMinutes !== undefined &&
    //       item.order.remainingMinutes !== null &&
    //       item.order.remainingMinutes < 7
    //     ) {
    //       const orderId = item.order.orderId;
    //       const prevRemaining = this.lastPopupOpened.get(orderId);
    //       const currentRemaining = item.order.remainingMinutes;

    //       // Case 1: remainingMinutes changed
    //       if (prevRemaining !== currentRemaining) {
    //         if (markerInfo && markerInfo.marker && markerInfo.infoWindow) {
    //           if (!markerInfo.infoWindow.isOpen()) {
    //             // Popup closed → open it
    //             setTimeout(() => {
    //               try {
    //                 markerInfo.marker.togglePopup();
    //                 this.lastPopupOpened.set(orderId, currentRemaining);
    //               } catch (error) {
    //                 console.error("❌ Error auto-opening popup:", error);
    //               }
    //             }, 100);
    //           } else {
    //             // Popup already open → just update tracker
    //             this.lastPopupOpened.set(orderId, currentRemaining);
    //           }
    //         }
    //       } else {
    //         // Case 2: remainingMinutes same → do nothing
    //         if (!this.lastPopupOpened.has(orderId)) {
    //           this.lastPopupOpened.set(orderId, currentRemaining);
    //         }
    //       }
    //     } else if (item.order) {
    //       // Clean up when order not in progress anymore
    //       this.lastPopupOpened.delete(item.order.orderId);
    //     }

    //     // Control initial visibility based on online/offline status and current settings
    //     if (markerInfo.isOnline) {
    //       // Online drivers should be visible if showOnlineMarkers is true
    //       if (this.showOnlineMarkers) {
    //         markerInfo.marker.addTo(this.map);
    //       }
    //     } else {
    //       // Offline drivers should be visible if showOfflineMarkers is true
    //       if (this.showOfflineMarkers) {
    //         markerInfo.marker.addTo(this.map);
    //       }
    //     }
    //     // Handle route calculation for in-progress orders with performance optimization
    //     if (item.order && item.order.lat && item.order.lng) {
    //       const todayInProgress =
    //         item.order.status.includes("PROGRESS") &&
    //         new Date(item.order.updatedAt).getDate() ===
    //         new Date(this.date?.end).getDate();
    //       const exist = this.orders.find(
    //         (order) => order.orderId === item.order.orderId
    //       );
    //       if (todayInProgress && exist) {

    //         const driverLocation = {
    //           lat: item.driver.lat,
    //           lng: item.driver.lng,
    //         }
    //         // Queue route calculation instead of calling directly
    //         this.calculateAndDisplayRoute(
    //           driverLocation,
    //           {
    //             lat: item.order.lat,
    //             lng: item.order.lng,
    //           },
    //           item.driver,
    //           item.order.driverPointHistory[0] ? item.order.driverPointHistory[0] : driverLocation,
    //         );
    //       }
    //     }
    //   }
    //   if (this.isInitialLoad) {
    //     this.isInitialLoad = false;
    //     this.toggleOnlineMarkers(true)
    //   }
    // },

    // 🚀 NEW: Process a batch of drivers
    async processDriverBatch(driverBatch) {
      for (const item of driverBatch) {

        // Skip if driver has no valid coordinates
        if (
          !item.driver.lat ||
          !item.driver.lng ||
          isNaN(item.driver.lat) ||
          isNaN(item.driver.lng)
        ) {
          console.warn(
            "⚠️ Invalid coordinates → Skipping driver:",
            item.driver._id,
            item.driver.lat,
            item.driver.lng
          );
          continue;
        }

        const newPosition = {
          lat: item.driver.lat,
          lng: item.driver.lng,
        };

        const isBlink = item.driver?.isBlink === true;

        // Get or create marker info
        let markerInfo = this.markers.get(item.driver._id);
        const { infoContent } = this.createInfoWindow(
          item.driver,
          item.total,
          item.order
        );

        if (markerInfo) {
          // Update marker position & icon
          const marker = markerInfo.marker;
          marker.setLngLat([newPosition.lng, newPosition.lat]);
          const element = marker.getElement?.();
          if (element) {
            updateDriverMarkerElement(element, item.order?.status, item.driver.bearing);
          }
          // Preserve popup state
          const wasOpen = markerInfo.infoWindow && markerInfo.infoWindow.isOpen();

          markerInfo.infoWindow.setHTML(infoContent);
          marker.setPopup(markerInfo.infoWindow);

          if (wasOpen && !markerInfo.infoWindow.isOpen()) {
            markerInfo.infoWindow.addTo(this.map);
          }

          // Update markerInfo data
          markerInfo.isOnline = item.driver.isOnline;
          markerInfo.driver = item.driver;

          // Reset animation
          this.clearMarkerAnimation(markerInfo);
          if (isBlink) {
            this.startSmoothBlinking(markerInfo);
          } else {
            const element = marker.getElement?.();
            if (element) element.style.opacity = "1";
          }

          // Visibility handling
          if (markerInfo.isOnline) {
            if (this.showOnlineMarkers) {
              markerInfo.marker.addTo(this.map);
            } else {
              markerInfo.marker.remove();
            }
          } else {
            if (this.showOfflineMarkers) {
              markerInfo.marker.addTo(this.map);
            } else {
              markerInfo.marker.remove();
            }
          }
        } else {
          const marker = this.$mapbox.utils
            .createMarker({
              element: createDriverMarkerElement(item.driver.fullName, item.order?.status, item.driver.bearing),
              anchor: "center",
            })
            .setLngLat([newPosition.lng, newPosition.lat]);

          const infoWindow = this.createPopup({
            closeButton: false,
            closeOnClick: false,
            className: "custom-popup",
            maxWidth: "350px",
            anchor: "bottom",
            offset: [0, -10],
          });

          if (infoWindow) {
            infoWindow.setHTML(infoContent);
            marker.setPopup(infoWindow);
          }

          markerInfo = {
            marker,
            infoWindow,
            isOnline: item.driver.isOnline,
            driver: item.driver,
            type: "driver",
            animationFrame: null,
            startTime: null,
          };

          if (isBlink) {
            this.startSmoothBlinking(markerInfo);
          } else {
            const element = marker.getElement?.();
            if (element) element.style.opacity = "1";
          }

          this.markers.set(item.driver._id, markerInfo);
        }

        // Auto-popup when remainingMinutes < 7
        if (
          item.order &&
          item.order.status?.includes("PROGRESS") &&
          item.order.remainingMinutes !== undefined &&
          item.order.remainingMinutes !== null &&
          item.order.remainingMinutes < 7
        ) {
          const orderId = item.order.orderId;
          const prevRemaining = this.lastPopupOpened.get(orderId);
          const currentRemaining = item.order.remainingMinutes;
          if (prevRemaining !== currentRemaining) {
            if (markerInfo && markerInfo.marker && markerInfo.infoWindow) {
              if (!markerInfo.infoWindow.isOpen()) {
                setTimeout(() => {
                  try {
                    markerInfo.marker.togglePopup();
                    this.lastPopupOpened.set(orderId, currentRemaining);
                  } catch (error) {
                    console.error("❌ Error auto-opening popup:", error);
                  }
                }, 100);
              } else {
                this.lastPopupOpened.set(orderId, currentRemaining);
              }
            }
          } else {
            if (!this.lastPopupOpened.has(orderId)) {
              this.lastPopupOpened.set(orderId, currentRemaining);
            }
          }
        } else if (item.order) {
          this.lastPopupOpened.delete(item.order.orderId);
        }

        // Initial visibility handling
        if (markerInfo.isOnline) {
          if (this.showOnlineMarkers) {
            markerInfo.marker.addTo(this.map);
          }
        } else {
          if (this.showOfflineMarkers) {
            markerInfo.marker.addTo(this.map);
          }
        }

        // Route calculation (only in-progress orders)
        if (item.order && item.order.lat && item.order.lng) {
          const todayInProgress =
            item.order.status.includes("PROGRESS") &&
            new Date(item.order.updatedAt).getDate() ===
            new Date(this.date?.end).getDate();
          const exist = this.orders.find(
            (order) => order.orderId === item.order.orderId
          );
          if (todayInProgress && exist) {
            const driverLocation = {
              lat: item.driver.lat,
              lng: item.driver.lng,
            };
            this.calculateAndDisplayRoute(
              driverLocation,
              {
                lat: item.order.lat,
                lng: item.order.lng,
              },
              item.driver,
              item.order.driverPointHistory[0]
                ? item.order.driverPointHistory[0]
                : driverLocation
            );
          }
        }
      }
      if (this.isInitialLoad) {
        this.isInitialLoad = false;
        this.toggleOnlineMarkers(true);
      }
    },

    // Setup global event delegation (call this once in mounted())
    setupGlobalEventDelegation() {
      // Listen for clicks on the map container
      this.mapContainer = this.map.getContainer();

      this.mapContainer.addEventListener('click', (e) => {
        // Use event delegation with a helper function to find the target element
        const findTargetElement = (element, className) => {
          while (element && !element.classList.contains(className)) {
            element = element.parentElement;
            if (!element || element === this.mapContainer) return null;
          }
          return element;
        };

        // Check if click is on or inside a view order button
        const viewOrderBtn = findTargetElement(e.target, 'view-order-btn');
        if (viewOrderBtn) {
          e.preventDefault();
          e.stopPropagation();

          const driverId = viewOrderBtn.dataset.driverId;
          const orderId = viewOrderBtn.dataset.orderId;

          // Find the marker info for this driver
          const markerInfo = this.markers.get(driverId);
          if (markerInfo) {
            const payload = {
              driverChatId: driverId,
              orderId: orderId,
              orderNumber: markerInfo.driver.order?.orderId,
              lastTotalMinutes: this.lastTotalMinutesMap[orderId] || 0,
            };
            this.$emit("openOrder", payload);
          }
        }

        // Check if click is on or inside a view chat button
        const viewChatBtn = findTargetElement(e.target, 'view-chat-btn');
        if (viewChatBtn) {
          e.preventDefault();
          e.stopPropagation();

          const orderId = viewChatBtn.dataset.orderId;
          this.$emit("openChat", orderId);
        }

        // Check if click is on or inside a close popup button
        const closePopupBtn = findTargetElement(e.target, 'close-popup-btn');
        if (closePopupBtn) {
          e.preventDefault();
          e.stopPropagation();

          const driverId = closePopupBtn.dataset.driverId;
          const markerInfo = this.markers.get(driverId);
          if (markerInfo) {
            markerInfo.infoWindow.remove();
          }
        }
      });
    },
    startSmoothBlinking(markerInfo) {
      // Clear any existing animation first
      this.clearMarkerAnimation(markerInfo);

      const marker = markerInfo.marker;
      const duration = 2000; // 2 seconds for one complete cycle
      let startTime = null;
      let lastUpdateTime = 0;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;

        // Throttle animation updates to prevent excessive DOM manipulation
        if (timestamp - lastUpdateTime < 16) {
          // ~60fps
          markerInfo.animationFrame = requestAnimationFrame(animate);
          return;
        }
        lastUpdateTime = timestamp;

        const elapsed = timestamp - startTime;
        const progress = (elapsed % duration) / duration;

        // Use sine wave for smooth pulsing
        const opacity = 0.3 + 0.7 * Math.sin(progress * Math.PI * 2);
        const element = marker.getElement();
        if (element && element.style) {
          // Only update opacity if it's different to prevent unnecessary repaints
          const currentOpacity = element.style.opacity;
          if (currentOpacity !== opacity.toString()) {
            element.style.opacity = opacity;
          }
        }

        // Continue animation only if marker still exists and is blinking
        if (markerInfo.marker && markerInfo.driver?.isBlink) {
          markerInfo.animationFrame = requestAnimationFrame(animate);
        } else {
          if (element && element.style) {
            element.style.opacity = "1";
          }
        }
      };

      // Start animation
      markerInfo.animationFrame = requestAnimationFrame(animate);
    },
    clearMarkerAnimation(markerInfo) {
      if (markerInfo.animationFrame) {
        cancelAnimationFrame(markerInfo.animationFrame);
        markerInfo.animationFrame = null;
      }
      if (markerInfo.marker) {
        const element = markerInfo.marker.getElement();
        if (element) {
          element.style.opacity = "1";
        }
      }
    },
    removeRouteFromMap(item) {
      if (item._directionsRenderer) {
        // Remove Mapbox layers and sources
        const { sourceId, layerId } = item._directionsRenderer;
        if (this.map.getLayer(layerId)) {
          this.map.removeLayer(layerId);
        }
        if (this.map.getSource(sourceId)) {
          this.map.removeSource(sourceId);
        }
        this.$delete(item, "_directionsRenderer");
      }
      if (item._actualPathRenderer) {
        // Remove Mapbox layers and sources
        const { sourceId, layerId } = item._actualPathRenderer;
        if (this.map.getLayer(layerId)) {
          this.map.removeLayer(layerId);
        }
        if (this.map.getSource(sourceId)) {
          this.map.removeSource(sourceId);
        }
        this.$delete(item, "_actualPathRenderer");
      }
      if (item._originWalkPath) {
        // Remove Mapbox layers and sources
        const { sourceId, layerId } = item._originWalkPath;
        if (this.map.getLayer(layerId)) {
          this.map.removeLayer(layerId);
        }
        if (this.map.getSource(sourceId)) {
          this.map.removeSource(sourceId);
        }
        this.$delete(item, "_originWalkPath");
      }
      if (item._destWalkPath) {
        // Remove Mapbox layers and sources
        const { sourceId, layerId } = item._destWalkPath;
        if (this.map.getLayer(layerId)) {
          this.map.removeLayer(layerId);
        }
        if (this.map.getSource(sourceId)) {
          this.map.removeSource(sourceId);
        }
        this.$delete(item, "_destWalkPath");
      }
      if (item._originMarker) {
        // Remove Mapbox marker
        item._originMarker.remove();
        this.$delete(item, "_originMarker");
      }

      // Reset the showing route state
      this.$delete(item, "_isShowingRoute");

      // Ensure map click events are restored
      this.ensureMapClickEvents();
    },

    // Method to ensure map click events are properly set up
    ensureMapClickEvents() {
      // Remove any existing map click listener to prevent duplicates
      if (this._mapClickListener && this.map) {
        this.map.off("click", this._mapClickListener);
      }

      // Add a map click listener for debugging to understand what's happening
      this._mapClickListener = (e) => {
        // Don't close info windows on map click - let them stay open
        // Info windows will only close when their specific close button is clicked
      };

      if (this.map) {
        this.map.on("click", this._mapClickListener);
      }
    },
    // Remove the duplicate beforeDestroy method since it's already defined above
    OpenExternalChat(payload) {
      this.currentChatOrderId = payload?._id;
      this.currentChatDriverName = payload?.driverName;
      this.showExternalChat = true;
    },
    // Distance calculation using Mapbox plugin
    calculateDistance(point1, point2) {
      return (
        this.$mapbox.utils.calculateDistance(
          [point1.lng, point1.lat],
          [point2.lng, point2.lat]
        ) * 1000
      ); // Convert km to meters
    },
    calculateDeliveryTime(item) {
      const deliveryTime = new Date(item.deliveryStarted).getTime() / 60000;
      const deliveredAt = new Date(item.deliveredAt).getTime() / 60000;

      const totalMinutes = Math.floor(deliveredAt - deliveryTime);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      let result = "";
      if (hours > 0) result += `${hours}h `;
      if (minutes > 0 || hours === 0) result += `${minutes} min`;

      return result.trim();
    },

    afterReceiveNewPoints(newPoints) {
      newPoints.forEach((point) => {
        let pointKey = `p_${point.destinationLocation.coordinates[1]}_${point.destinationLocation.coordinates[0]}`;
        const pointOnMap = this.markers.get(pointKey);
        const latLng = {
          lat: point.destinationLocation.coordinates[1],
          lng: point.destinationLocation.coordinates[0],
        };
        if (!pointOnMap) {
          // Ensure status is properly set before creating marker
          if (!point.status || point.status.trim() === "") {
            point.status = "QUEUE";
          }

          const customLabelMarker = new CustomMarkerMapbox(
            latLng,
            [point],
            point.status,
            this.map,
            (items, clickedItemId) => {
              this.showMarkerInfoInDialog = { pointKey, itemId: clickedItemId };
            },
            this.$mapbox.gl
          );

          // Add the custom marker to the map
          customLabelMarker.addTo(this.map);

          // Set the position property for proper bounds calculation
          customLabelMarker.position = {
            lat: latLng.lat,
            lng: latLng.lng,
          };

          const markerInfo = {
            marker: null, // No default marker, only custom marker
            type: "point",
            items: [point],
            customLabelMarker,
          };

          this.markers.set(pointKey, markerInfo);
        } else {
          // Always update the items array for the CustomMarker (if it's a cluster)
          // This ensures pointOnMap.items reflects the latest data for the cluster
          this.updateOrAddItem(pointOnMap.items, point);
          if (pointOnMap.customLabelMarker) {
            // Update the existing CustomMarker instead of recreating it
            pointOnMap.customLabelMarker.updateItems(pointOnMap.items);

            // Ensure marker is visible since it passed the filter check
            pointOnMap.customLabelMarker.show();
          } else if (pointOnMap.items && pointOnMap.items.length > 0) {
            // Creating new custom marker for existing point

            // Create new CustomMarker only if it doesn't exist and has items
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
              this.$mapbox.gl
            );

            // Add the new custom marker to the map
            pointOnMap.customLabelMarker.addTo(this.map);

            // Set the position property for proper bounds calculation
            pointOnMap.customLabelMarker.position = {
              lat: latLng.lat,
              lng: latLng.lng,
            };
          }
        }
        // Path drawing
        if (
          point.status.includes("DELIVERED") &&
          new Date(point.deliveredAt).getDate() !== new Date().getDate()
        ) {
          this.drawPathOnMap(point._id, point.status, point.driverPointHistory);
        }
      });
    },
    toggleOnlineMarkers(onlineIsActive) {
      if (this.city && this.city.trim() !== "" || this.postalCode !== this.postalCode) {
        return;
      }
      if (this.city || this.postalCode) {
      }
      let bounds = this.createBounds();
      let useBounds = false;

      this.markers.forEach((markerInfo) => {
        // Skip if marker doesn't exist
        const isDriverSpecific =
          this.driver && this.driver !== "" && this.driver !== null;
        const isTargetDriver =
          isDriverSpecific && markerInfo.driver?._id === this.driver;
        // Show/hide logic
        if (isDriverSpecific) {
          // For specific driver view
          if (onlineIsActive && markerInfo.isOnline && isTargetDriver) {
            markerInfo.marker.addTo(this.map);

            const position = markerInfo.marker.getLngLat();
            if (position) {
              bounds.extend([position.lng, position.lat]);
              useBounds = true;
            }
          } else if (!onlineIsActive && markerInfo.isOnline) {
            markerInfo.marker.remove();
          }
        } else {
          if (onlineIsActive) {
            // Show online markers
            if (markerInfo.isOnline || markerInfo.type === "point") {
              if (markerInfo.type === "driver") markerInfo.marker.addTo(this.map);
              const position = this.getMarkerPosition(markerInfo);
              if (position) {
                bounds.extend([position.lng, position.lat]);
                useBounds = true;
              }
            }
          } else {
            // Hide online markers
            if (markerInfo.isOnline) {
              markerInfo.marker.remove();
            }
          }
        }
      });

      if (useBounds && bounds.isEmpty() === false && bounds._sw && bounds._ne) {
        // Additional validation to ensure bounds are valid
        const sw = bounds.getSouthWest();
        const ne = bounds.getNorthEast();
        if (
          sw &&
          ne &&
          !isNaN(sw.lat) &&
          !isNaN(sw.lng) &&
          !isNaN(ne.lat) &&
          !isNaN(ne.lng)
        ) {
          this.map.fitBounds(bounds, {
            padding: 100,
            duration: this.boundsDuration
          });
        }
      }
    },

    toggleOfflineMarkers(offlineIsActive) {
      this.showOfflineMarkers = offlineIsActive;
      this.dialogTitle = "Offline Drivers Info";

      const markersArray = Array.from(this.markers.values());

      if (offlineIsActive) {
        // Show offline markers and prepare list
        this.driverOnlineOfflineList = this.drivers
          .filter((driver) => !driver.driver?.isOnline)
          .map((driver) => {
            const markerInfo = markersArray.find(
              (m) =>
                m.driver?._id === driver.driver?._id ||
                m._id === driver.driver?._id
            );

            // Show the offline marker if it exists
            if (markerInfo?.marker) {
              markerInfo.marker.addTo(this.map);
            }

            return {
              ...driver.driver,
              _marker: markerInfo,
            };
          });

        this.showDialog = true;
      } else {
        // Close dialog, hide offline markers, show online ones
        this.showDialog = false;
        this.showOfflineMarkers = false;
        this.toggleOnlineMarkers(true);
        this.showOnlineMarkers = true;

        this.drivers
          .filter((driver) => !driver.driver?.isOnline)
          .forEach((driver) => {
            const markerInfo = markersArray.find(
              (m) =>
                m.driver?._id === driver.driver?._id ||
                m._id === driver.driver?._id
            );
            if (markerInfo?.marker) {
              markerInfo.marker.remove();
            }
          });
      }
    },
    updateOrAddItem(array, newItem) {
      // Find the index of the item in the array
      const index = array.findIndex((item) => item._id === newItem._id);
      if (index !== -1) {
        // If item exists, update it
        array[index] = { ...array[index], ...newItem };
      } else {
        // If item doesn't exist, add it
        array.push(newItem);
      }
    },
    zoomToDriver(selectedDriver) {
      if (selectedDriver._marker) {
        // First ensure the marker is visible
        selectedDriver._marker.marker.setMap(this.map);

        // Then zoom to it
        const position = selectedDriver._marker.marker.getPosition();
        this.map.setCenter(position);
        this.map.setZoom(15);

        // Close the dialog
        this.showDialog = false;
      }
    },
    async drawPathOnMap(id, status, routeCoordinates) {
      // Ensure style is loaded
      await this.ensureStyleLoaded();

      // Determine route color
      const color = getStatusColor(status);
      if (!color) {
        console.warn(`No color defined for status "${status}". Defaulting to blue.`);
      }

      // Format coordinates
      const coordinates = routeCoordinates.map((coord) => [
        coord.lng ?? coord[0],
        coord.lat ?? coord[1],
      ]);

      if (!coordinates.length) {
        console.error("No valid coordinates provided for route:", id);
        return;
      }

      // If route already exists, remove old source & layer to redraw
      const existingRoute = this.routeOnMap.get(id);
      if (existingRoute) {
        try {
          if (this.map.getLayer(existingRoute.layerId)) this.map.removeLayer(existingRoute.layerId);
          if (this.map.getSource(existingRoute.sourceId)) this.map.removeSource(existingRoute.sourceId);
        } catch (err) {
          console.warn("Error removing existing route:", err);
        }
      }

      const sourceId = `route-source-${id}`;
      const layerId = `route-layer-${id}`;

      try {
        // Add new source
        this.map.addSource(sourceId, {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: {
              type: "LineString",
              coordinates,
            },
          },
        });

        // Add new layer above most existing layers for visibility
        this.map.addLayer({
          id: layerId,
          type: "line",
          source: sourceId,
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": color || "#0000FF",
            "line-width": 4,
            "line-opacity": 1.0,
          },
        });
      } catch (error) {
        console.error("Error adding route source or layer:", error);
        return;
      }

      // Save route info
      this.routeOnMap.set(id, { sourceId, layerId, coordinates });
      return { sourceId, layerId, coordinates };
    },

    async afterCompleteDrawMarkersInMap(e) {
      this.receivePoints = false;
    },
    showOrderInfo(item) {
      this.orderInfo = {
        ...item,
        totalMinutes: this.lastTotalMinutesMap[item.orderId] || 0,
      };

      // Close dialog directly to avoid circular dependency
      if (this.dialogData) {
        this.dialogData.forEach((dialogItem) => {
          this.$delete(dialogItem, "_isShowingRoute");
        });
      }
      this.dialog = false;
      this.dialogData = null;
      this.currentMarkerKey = null;
      this.showMarkerInfoInDialog = undefined;
    },
    clearOrderInfo() {
      this.orderInfo = null;
      this.showExternalChat = false;
    },
    async clearMarkersForFilterChange() {
      // Clear all markers from the map with proper cleanup
      this.markers.forEach((markerData) => {
        // Clear any ongoing animations
        if (markerData.animationFrame) {
          cancelAnimationFrame(markerData.animationFrame);
          markerData.animationFrame = null;
        }

        // Remove the marker from the map
        if (markerData.marker) {
          // Mapbox handles event listener cleanup automatically
          markerData.marker.remove();
        }

        // Close and remove the info window
        if (markerData.infoWindow) {
          markerData.infoWindow.remove();
        }

        // Remove custom label marker if exists
        if (markerData.customLabelMarker) {
          // Properly clean up the CustomMarker by calling onRemove first
          if (typeof markerData.customLabelMarker.onRemove === "function") {
            markerData.customLabelMarker.onRemove();
          }
          // Then remove from map
          markerData.customLabelMarker.remove();
        }
      });

      // Clear all routes from the map
      this.routeOnMap.forEach((route, key) => {
        if (route && route.layerId && route.sourceId) {
          this.map.removeLayer(route.layerId);
          this.map.removeSource(route.sourceId);
        }
      });

      // Clear all directions from the map
      this.directions.forEach((direction, routeKey) => {
        // Remove origin marker if it exists (stored in this.markers with routeKey + '-origin')
        const originMarkerKey = routeKey + '-origin';
        const originMarker = this.markers.get(originMarkerKey);
        if (originMarker && originMarker.marker) {
          originMarker.marker.remove();
        }
        this.markers.delete(originMarkerKey);

        if (direction.marker) {
          direction.marker.remove();
        }

        // Remove driving route
        if (
          direction.drivingPolyline &&
          direction.drivingPolyline.layerId &&
          direction.drivingPolyline.sourceId
        ) {
          this.map.removeLayer(direction.drivingPolyline.layerId);
          this.map.removeSource(direction.drivingPolyline.sourceId);
        }

        // Remove walking routes
        if (
          direction.walkingPolylineStart &&
          direction.walkingPolylineStart.layerId &&
          direction.walkingPolylineStart.sourceId
        ) {
          this.map.removeLayer(direction.walkingPolylineStart.layerId);
          this.map.removeSource(direction.walkingPolylineStart.sourceId);
        }

        if (
          direction.walkingPolylineEnd &&
          direction.walkingPolylineEnd.layerId &&
          direction.walkingPolylineEnd.sourceId
        ) {
          this.map.removeLayer(direction.walkingPolylineEnd.layerId);
          this.map.removeSource(direction.walkingPolylineEnd.sourceId);
        }

        if (direction.infoWindow) {
          direction.infoWindow.remove();
        }
      });
      // Clear current popup if it exists
      if (this.currentPopup) {
        this.currentPopup.remove();
        this.currentPopup = null;
      }
      // Clear previewsDirections if it exists (declared but not used in current code)
      if (this.previewsDirections) {
        this.previewsDirections.clear();
      }

      // Clear all data structures
      this.markers.clear();
      this.routeOnMap.clear();
      this.directions.clear();
      // Reset bounds
      this.bounds = this.createBounds();

      // Force re-render of points component - this will trigger orders-point to refetch data
      this.receivePoints = false;
      await this.$nextTick();
      this.receivePoints = true;
      this.isInitialLoad = true
      this.updateMap();
    },
    activeFocus(target) {
      let bounds = this.createBounds();
      let useBounds = false;

      // First, handle destination markers (points)
      this.markers.forEach((markerInfo) => {
        if (markerInfo.type === "point") {
          markerInfo.items.map((item) => {
            let statusCondition = item?.status?.includes(target);

            // For points, use the helper method to get position
            const position = this.getMarkerPosition(markerInfo);
            if (position && statusCondition) {
              bounds.extend([position.lng, position.lat]);
              if (!useBounds) useBounds = true;
            }
          });
        }
      });

      // Then, handle driver markers (origin points)
      this.markers.forEach((markerInfo) => {
        if (markerInfo.type === "driver" && markerInfo.driver) {
          const driver = markerInfo.driver;
          const driverOrderStatus = driver.activeDriverOrder?.status;
          // Check if driver has an order matching the target status
          // First check the driver's current order
          if (driverOrderStatus && driverOrderStatus.includes(target)) {
            const position = this.getMarkerPosition(markerInfo);
            if (position) {
              bounds.extend([position.lng, position.lat]);
              if (!useBounds) useBounds = true;
            }
          }

          // Also check if driver has any orders in the orders array with target status
          if (this.orders && this.orders.length > 0) {
            const driverHasOrderWithStatus = this.orders.some(
              (order) =>
                order.driver &&
                order.driver._id === driver._id &&
                order.status &&
                order.status.includes(target)
            );

            if (driverHasOrderWithStatus) {
              const position = this.getMarkerPosition(markerInfo);
              if (position) {
                bounds.extend([position.lng, position.lat]);
                if (!useBounds) useBounds = true;
              }
            }
          }
        }
      });

      if (useBounds) {
        this.map.fitBounds(bounds, { padding: 100, duration: this.boundsDuration });
      }
    },
    async getData() {
      try {
        let url = `/api/v1/dashboard/all-deliveries-map?${this.dateFilter}`;
        if (this.driver?.length > 0) url += `&driver=${this.driver}`;
        if (this.city?.length > 0) url += `&city=${this.city}`;
        if (this.postalCode?.length > 0)
          url += `&destination=${this.postalCode}`;
        if (this.client?.length > 0) url += `&client=${this.client}`;
        if (this.id?.length && this.orderId !== null) url += `&_id=${this.id}`;
        if (this.orderId !== null) url += `&orderId=${this.orderId}`;

        const { data } = await this.$axios({
          url,
          method: "get",
          timeout: 10000,
        });
        if (data.status) {
          this.total = data.data.total;
          this.onlineTotal = data.data.online;
          this.offlineTotal = data.data.offline;
          this.drivers = data.data.drivers;
          this.driversList = this.drivers
            .filter((driver) => driver.order !== null)
            .map((driver) => driver.driver);
          this.$emit("driversList", this.driversList);
        } else if (data.message) this.$root.Notification.error(data.message);
      } catch (e) {
        if (e?.response?.data?.message)
          this.$root.Notification.error(e?.response?.data?.message);
        else console.error("An unexpected error occurred. Map: " + e);
      }
    },
    createInfoWindow(driver, total, order) {
      let progressPercentage = 0;
      let progressBarContent = "";
      let progressBarActivity = "";
      let content = "";
      let shouldBlink = false;
      let shouldAlwaysShow = false;

      // Generate unique IDs for all elements in this info window
      const uniqueId = `close-info-window-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`;
      const viewOrderId = `view-order-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`;
      const viewChatId = `view-chat-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`;
      total;
      if (order) {
        // First, check if order is delivered - if so, explicitly disable blinking
        if (order.status.includes("DELIVERED")) {
          shouldBlink = false;
        }
        // Check for blinking condition - this should work for any PROGRESS order with remaining minutes < 7
        else if (
          order?.status?.includes("PROGRESS") &&
          order.remainingMinutes !== undefined &&
          order.remainingMinutes !== null
        ) {
          let remainingMinutes = order.remainingMinutes;

          // If remainingMinutes is invalid, use last known value
          if (
            remainingMinutes === null ||
            remainingMinutes === undefined ||
            remainingMinutes === 0 ||
            isNaN(remainingMinutes)
          ) {
            remainingMinutes = this.lastRemainingMinutesMap[order.orderId] || 0;
          } else {
            this.lastRemainingMinutesMap[order.orderId] = remainingMinutes;
          }

          // Check if remaining minutes is less than 7 minutes - this should trigger blinking
          if (remainingMinutes <= 7 && remainingMinutes > 0) {
            shouldAlwaysShow = true;
            shouldBlink = true;
          }
        }

        // Separate block for progress bar calculation (requires deliveryStarted and ETAValue)
        if (
          order?.status?.includes("PROGRESS") &&
          order.deliveryStarted &&
          (order.ETAValue || order.updatedTotalMinutes)
        ) {
          // Initialize or get the last known total minutes from state
          this.lastTotalMinutesMap[order.orderId] = order.updatedTotalMinutes;
          let totalMinutes =
            this.lastTotalMinutesMap[order.orderId] ||
            Math.floor(order.ETAValue);
          let remainingMinutes = order.remainingMinutes;

          // If remainingMinutes is invalid, use last known value
          if (
            remainingMinutes === null ||
            remainingMinutes === undefined ||
            remainingMinutes === 0 ||
            isNaN(remainingMinutes)
          ) {
            remainingMinutes =
              this.lastRemainingMinutesMap[order.orderId] || totalMinutes;
          } else {
            this.lastRemainingMinutesMap[order.orderId] = remainingMinutes;
          }

          // Store both values in state for next iteration
          this.lastRemainingMinutesMap[order.orderId] = remainingMinutes;
          const elapsedMinutes = totalMinutes - remainingMinutes;
          progressPercentage =
            totalMinutes > 0
              ? Math.min(
                Math.max((elapsedMinutes / totalMinutes) * 100, 0),
                100
              )
              : 0;
        }

        if (
          order.status.includes("PENDING") ||
          order.status === "RESCHEDULED" ||
          order.status === "RESCHEDULE_REQUEST"
        ) {
          content =
            order.status === "RESCHEDULE_REQUEST"
              ? "Update At: " +
              this.formatTime(order.expectedDeliveryTime || order.updatedAt)
              : "ETA: " +
              this.formatTime(order.expectedDeliveryTime || order.updatedAt);
        } else if (order.status.includes("PROGRESS")) {
          // Use the calculated remainingMinutes (which now has fallback logic)
          const remaining = this.lastRemainingMinutesMap[order.orderId] || 1;
          content = `ETA: ${remaining} Minutes`;
        } else if (order.status.includes("DELIVERED")) {
          content = this.formatTime(order.deliveredAt);
        }

        if (order?.status?.includes("DELIVERED")) {
          progressBarContent = `<div class="progress-bar rounded-4 bg-green-1" style="width: 100%"></div>`;
          progressBarActivity = `<p class="order-status-text-2 text-green-1">${order?.status}</p>`;
        } else if (
          order?.status?.includes("PENDING") ||
          order?.status === "RESCHEDULED"
        ) {
          progressBarContent = `<div class="progress-bar rounded-4" style="width: 0%"></div>`;
          progressBarActivity = `<p class="order-status-text-2 ${order?.status === "RESCHEDULED" ? "text-cyan-1" : "text-blue-1"
            }">${order?.status}</p>`;
        } else if (order?.status?.includes("IN_PROGRESS")) {
          progressBarContent = `<div class="progress-bar rounded-4 bg-orange-1" style="width: ${progressPercentage}%"></div>`;
          progressBarActivity = `<p class="order-status-text-2 text-orange-1">${order?.status}</p>`;
        } else if (order?.status?.includes("CANCELLED")) {
          progressBarContent = `<div class="progress-bar rounded-4 bg-red-1" style="width: 100%"></div>`;
          progressBarActivity = `<p class="order-status-text-2 text-red-1">${order?.status}</p>`;
        }
      }

      // Progress bar line content
      let progressBarLineContent = this.createProgressBar([
        { class: "bg-blue-1 fw-medium", value: total?.pending || 0 },
        { class: "bg-orange-1 fw-medium", value: total?.inProgress || 0 },
        { class: "bg-green-1 fw-medium", value: total?.delivered || 0 },
        { class: "bg-red-1 fw-medium", value: total?.cancelled || 0 },
        { class: "bg-cyan-1 fw-medium", value: total?.rescheduled || 0 },
        {
          class: "bg-purple-1 fw-medium",
          value: total?.rescheduleRequest || 0,
        },
      ]);

      // Constructing infoContent
      let blinkClass = shouldBlink ? "blinking-info-window" : "";
      if (shouldBlink) {
      } else if (order?.status?.includes("DELIVERED")) {
      }
      let infoContent = `
    <div class="map-popup ${blinkClass}" style="overflow: visible; box-shadow: none !important; user-select: none;">
      <div class="map-pop-header">
        <div class="map-pop-header-left">
          <div class="map-pop-dp-holder">
            <img src="${driver?.avatar
          ? `http://api.spamadmin.cloud/files/${driver?.avatar}`
          : "/images/user-placeholder.webp"
        }"
              width="40" height="40" alt="${driver?.fullName
        }" class="object-fit-cover w-100 h-100">
          </div>
          <div class="map-pop-cntnt-holder">
            <span class="badge badge-${driver?.isOnline ? "online-1" : "offline-1"
        }">
              ${driver?.isOnline ? "Online" : "Offline"}
            </span>
            <p class="map-pop-text-1">${driver?.fullName}</p>
        <button id="${uniqueId}" class="close-popup-btn" data-driver-id="${driver._id}"
  style="
    position: absolute;
    top: -10px !important;
    right: -10px !important;
    width: 24px;
    height: 24px;
    background: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 50%;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    z-index: 20;
    line-height: 1;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    transition: all 0.1s ease;
  ">×</button>
          </div>
        </div>`;

      infoContent += `
        <div class="map-pop-header-right">
          <a class="map-pop-link-1" title="View Order Details">
            <i class="fa-solid fa-up-right-from-square view-order-btn" id="${viewOrderId}" data-driver-id="${driver._id}" data-order-id="${order?._id || ''}"></i>
          </a>
          ${order
          ? `<a class="text-link-2" title="Chat with Driver"">
            <img id="${viewChatId}" src="/images/chat-icon.png" width="18" height="18" alt="Chat" class="view-chat-btn" data-order-id="${order?._id || ''}">
          </a>`
          : ""
        }
        </div>`;

      infoContent += `</div> `; // Close map-pop-header
      if (order) {
        infoContent += `
          <div class="map-pop-body my-2" >
        <div class="order-status-bar d-flex justify-content-between">
          <p class="order-status-text-1">${content}</p>
          ${progressBarActivity}
        </div>
        <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Delivery Progress" style="height: 8px">
          ${progressBarContent}
        </div>
         <div class="order-status-bar d-flex justify-content-between">
        <p class="order-status-text-1 opacity-75 mt-1">${order?.destination} - #${order?.orderId}</p>
        <p class="order-status-text-1 opacity-75 mt-1">Client Mobile: ${order?.client?.phone}</p>
        </div>
      </div > `;
      }

      infoContent += `
          <div class="map-pop-footer py-2 border-top" >
      <p class="map-pop-text-2">
        <img src="/images/solar_box-linear.svg" width="18" alt="Orders" class="me-1">
        Total Orders (${total?.total || 0})
      </p>
      <div class="progress rounded-4 mt-1" role="progressbar" style="height: 15px">
        ${progressBarLineContent}
      </div>
      <div class="d-flex flex-wrap mt-1">
        <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1">
          <span class="d-inline me-1 bg-blue-1" style="width:6px; height:6px; border-radius: 100%"></span> Pending
        </p>
        <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1">
          <span class="d-inline me-1 bg-orange-1" style="width:6px; height:6px; border-radius: 100%"></span> In-Progress
        </p>
        <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1">
          <span class="d-inline me-1 bg-green-1" style="width:6px; height:6px; border-radius: 100%"></span> Delivered
        </p>
        <p class="map-pop-text-3 d-flex align-items-center flex-grow-1">
          <span class="d-inline me-1 bg-red-1" style="width:6px; height:6px; border-radius: 100%"></span> Cancelled
        </p>
        </div>
        <div class="d-flex flex-wrap">
        <p class="map-pop-text-3 d-flex align-items-center me-1">
          <span class="d-inline me-1 bg-purple-1" style="width:6px; height:6px; border-radius: 100%"></span> Request
        </p>
        <p class="map-pop-text-3 d-flex align-items-center me-1">
          <span class="d-inline me-1 bg-cyan-1" style="width:6px; height:6px; border-radius: 100%"></span> Rescheduled
        </p>
        </div>
    </div >
  </div> `;
      return { infoContent, uniqueId, viewOrderId, viewChatId };
    },
    createProgressBar(data) {
      let progressBarHTML = "";
      const totalValue = data.reduce((sum, item) => sum + item.value, 0);

      data.forEach((item) => {
        const width = (item.value / totalValue) * 100;
        progressBarHTML += `<div class="progress-bar ${item.class}" style = "width: ${width}%;font-size: 11px;" > ${item.value}</div>\n`;
      });

      return progressBarHTML;
    },
    async calculateAndDisplayRoute(origin, destination, driver, orderStartingPoint) {
      try {
        const routeKey = `driver_${driver._id}`;

        // Performance optimization: Debounce route calculations
        if (
          this.routeCalculationTimeouts &&
          this.routeCalculationTimeouts.has(routeKey)
        ) {
          clearTimeout(this.routeCalculationTimeouts.get(routeKey));
        }

        // Initialize timeout map if it doesn't exist
        if (!this.routeCalculationTimeouts) {
          this.routeCalculationTimeouts = new Map();
        }

        return new Promise((resolve) => {
          const timeoutId = setTimeout(async () => {
            try {
              await this.performRouteCalculation(
                origin,
                destination,
                driver,
                routeKey, orderStartingPoint
              );
              resolve();
            } catch (error) {
              console.error("Error in debounced route calculation:", error);
              resolve();
            } finally {
              this.routeCalculationTimeouts.delete(routeKey);
            }
          }, 500);

          this.routeCalculationTimeouts.set(routeKey, timeoutId);
        });
      } catch (error) {
        console.error("Error in calculateAndDisplayRoute:", error);
      }
    },
    // Add this method to your class to handle the popup
    showOriginPopup(marker, driver) {
      // Remove any existing popup first
      if (this.currentPopup) {
        this.currentPopup.remove();
      }

      // Create popup content
      const popupId = `popup-${driver._id}-${Date.now()}`;
      const popupContent = document.createElement('div');
      popupContent.className = popupId
      popupContent.innerHTML = `
    <div class="popup-header" style="postion: relative;">
      <h6>Origin Point</h6>
    </div>
    <div class="popup-content">
      <p><strong>Driver:</strong> ${driver?.fullName || 'Unknown'}</p>
      <p><strong>Start At:</strong> ${this.formatTime(driver.activeDriverOrder.deliveryStarted, "hh:mm a")}</p>
      <p><strong>Address:</strong> ${driver.activeDriverOrder.address}</p>
      <p><strong>Status:</strong> ${driver?.activeDriverOrder?.status || 'N/A'}</p>
    </div>
  `;

      // Create and show popup
      const popup = new mapboxgl.Popup({
        closeOnClick: false,
        closeButton: true,
        offset: 25
      })
        .setDOMContent(popupContent)
        .setLngLat(marker.getLngLat())
        .addTo(this.map);

      // Store current popup reference
      this.currentPopup = popup;
      return
    },

    async performRouteCalculation(origin, destination, driver, routeKey, orderStartingPoint) {
      try {
        // Performance optimization: Check if we need to recalculate the route


        try {
          let originMarkerData = this.markers.get(routeKey + '-origin');
          if (!originMarkerData) {
            const originMarker = this.createMarker({
              element: this.createOriginMarkerElement(true),
              anchor: "bottom",
            }).setLngLat([orderStartingPoint?.lng, orderStartingPoint?.lat]);

            originMarker.addTo(this.map);

            originMarkerData = { marker: originMarker, type: 'origin' };
            this.markers.set(routeKey + '-origin', originMarkerData);

            originMarker.getElement().addEventListener('click', () => {
              this.showOriginPopup(originMarker, driver);
            });
          } else {
            originMarkerData.marker.setLngLat([orderStartingPoint?.lng, orderStartingPoint?.lat]);
          }

        } catch (markerError) {
          console.error("Marker creation/update failed:", markerError);
        }

        // Use Mapbox plugin utility
        const route = await this.$mapbox.utils.getDirections(
          [origin.lng, origin.lat],
          [destination.lng, destination.lat],
          "driving"
        );
        const data = { routes: [route] };

        if (data.routes && data.routes.length > 0) {

          const route = data.routes[0];
          const fullPath = route.geometry.coordinates;
          const pathLength = fullPath.length;
          const firstPoint = fullPath[0];
          const lastPoint = fullPath[pathLength - 1];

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

          let mapHasRoute = this.directions.get(routeKey);

          if (mapHasRoute) {

            if (mapHasRoute.drivingPolyline?.layerId) {
              this.map.removeLayer(mapHasRoute.drivingPolyline.layerId);
              this.map.removeSource(mapHasRoute.drivingPolyline.sourceId);
            }
            if (mapHasRoute.walkingPolylineStart?.layerId) {
              this.map.removeLayer(mapHasRoute.walkingPolylineStart.layerId);
              this.map.removeSource(mapHasRoute.walkingPolylineStart.sourceId);
            }
            if (mapHasRoute.walkingPolylineEnd?.layerId) {
              this.map.removeLayer(mapHasRoute.walkingPolylineEnd.layerId);
              this.map.removeSource(mapHasRoute.walkingPolylineEnd.sourceId);
            }
          }

          let drivingPolyline = null;
          let walkingPolylineStart = null;
          let walkingPolylineEnd = null;

          // if (this.enableDirections) {
          const statusColor = getStatusColor(
            driver.activeDriverOrder?.status
          );

          // 🚗 Solid driving path
          const drivingSourceId = `driving-source-${routeKey}`;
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

          const drivingLayerId = `driving-layer-${routeKey}`;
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
              "line-width": 4,
              "line-opacity": 1.0,
            },
          });

          drivingPolyline = {
            sourceId: drivingSourceId,
            layerId: drivingLayerId,
          };

          // 🟠 Dotted walking path from origin
          if (originWalkPath.length === 2) {
            const walkingStartSourceId = `walking-start-source-${routeKey}`;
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

            const walkingStartLayerId = `walking-start-layer-${routeKey}`;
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

            walkingPolylineStart = {
              sourceId: walkingStartSourceId,
              layerId: walkingStartLayerId,
            };
          }

          // 🟢 Dotted walking path to destination
          if (destinationWalkPath.length === 2) {
            const walkingEndSourceId = `walking-end-source-${routeKey}`;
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

            const walkingEndLayerId = `walking-end-layer-${routeKey}`;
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

            walkingPolylineEnd = {
              sourceId: walkingEndSourceId,
              layerId: walkingEndLayerId,
            };
          }
          // }

          let end;
          // Save everything with caching information
          this.directions.set(routeKey, {
            drivingPolyline,
            walkingPolylineStart,
            walkingPolylineEnd,
            marker: end,
            lastCalculated: Date.now(),
            lastOrigin: { lat: origin.lat, lng: origin.lng },
            lastDestination: { lat: destination.lat, lng: destination.lng },
          });

          // Note: Map click listener removed as per user request
          // Info windows will only close when their specific close button is clicked

          this.updatePointStatus(
            driver?.activeDriverOrder?._id,
            driver?.activeDriverOrder?.status
          );
        }
      } catch (error) {
        console.warn("Error calculating route:", error);
      }
    },
    updateDirectionColor(status, directionsRenderer) {
      let color = getStatusColor(status);
      directionsRenderer.setOptions({
        map: this.map,
        polylineOptions: {
          strokeColor: color,
          strokeOpacity: 1.0,
          strokeWeight: 5,
        },
      });
    },
    updatePointStatus(id, status) {
      let point = this.markers.get(id);
      if (point) point.status = status;
      this.markers.set(id, { ...point });
    },
    centerMapToCurrentView() {
      let bounds = this.createBounds();
      let useBounds = false;
      this.markers.forEach((markerInfo) => {
        // Show online markers
        if (markerInfo.isOnline || markerInfo.type === "point") {
          if (markerInfo.type === "driver") markerInfo.marker.addTo(this.map);
          const position = this.getMarkerPosition(markerInfo);
          if (position) {
            bounds.extend([position.lng, position.lat]);
            useBounds = true;
          }
        }
      });

      if (useBounds && bounds.isEmpty() === false && bounds._sw && bounds._ne) {
        // Additional validation to ensure bounds are valid
        const sw = bounds.getSouthWest();
        const ne = bounds.getNorthEast();
        if (
          sw &&
          ne &&
          !isNaN(sw.lat) &&
          !isNaN(sw.lng) &&
          !isNaN(ne.lat) &&
          !isNaN(ne.lng)
        ) {
          this.map.fitBounds(bounds, {
            padding: 100,
            duration: this.boundsDuration
          });
        }
      }
    }
  },
};
</script>
