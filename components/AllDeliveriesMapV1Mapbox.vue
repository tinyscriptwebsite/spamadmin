<template>
  <div class="col-12 mb-4">
    <div v-if="mapLoading">
      <v-progress-linear indeterminate height="10" class="rounded-xl"></v-progress-linear>
    </div>
    <div class="card rounded-4 overflow-hidden">
      <div id="map-holder-1" class="map-holder-1 position-relative">
        <div id="map" class="dmap-1 w-100"></div>
        <orders-point v-if="receivePoints" :id="id" :orderId="orderId" :client="client" :defaultQuery="dateFilter"
          :driver="driver" :postalCode="postalCode" :city="city" @points="afterReceiveNewPoints"
          @complete="afterCompleteDrawMarkersInMap" />
        <map-header :driversList="driversList" :lastTotalMinutesMap="lastTotalMinutesMap" :orders="orders"
          :total="total" @update="activeFocus" @open-map="showRouteOnMap" @refresh-data="handleRefreshData" />
        <div class="map-holder-1-info-holder-2">
          <!-- Center Icon Button -->
          <v-btn v-if="map" icon class="center-icon-btn grey--text mb-2" @click="centerMapToCurrentView"
            title="Center map to all car and delivery markers" elevation="2" color="white">
            <v-icon>{{ mdiCrosshairsGps }}</v-icon>
          </v-btn>

          <toggle-online-markers v-if="showDriver" :total="onlineTotal || 0" @toggle="toggleOnlineMarkers"
            :key="renderMarkerControllers + 'onm'" />
          <toggle-offline-markers v-if="showDriver" @toggle="toggleOfflineMarkers" :total="offlineTotal || 0"
            :key="renderMarkerControllers + 'ofm'" />
          <DialogBox v-model="showDialog" :title="dialogTitle" :data="driverOnlineOfflineList"
            :keys="{ idKey: 'id', firstKey: 'fullName', secondKey: 'phone' }" @select="zoomToDriver" />
          <!-- <search-address-on-map v-if="geocoder" :geocoder="geocoder" @update="afterSearchAddress" /> -->
          <v-card class="d-flex white align-start justify-center flex-column pa-1 rounded-xl pt-2 mb-1" outlined flat
            max-width="200">
            <v-checkbox v-model="enableDirections" hide-details class="rounded-xl" background-color="white"
              label="Directions" :on-icon="mdiCheck" :off-icon="mdiCircleOutline" />
            <v-checkbox v-model="enableTrafficLayer" hide-details class="rounded-xl" background-color="white"
              label="Traffic" :on-icon="mdiCheck" :off-icon="mdiCircleOutline" />
          </v-card>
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
        <v-simple-table dense class="p-0">
          <thead>
            <tr>
              <th class="text-center font-weight-bold text-no-wrap">
                Order Seq
              </th>
              <th class="text-center font-weight-bold">Order</th>
              <th class="text-center font-weight-bold text-no-wrap">
                Delivery Time
              </th>
              <th class="text-center font-weight-bold">Driver</th>
              <th class="text-center font-weight-bold">Duration</th>
              <th class="text-center font-weight-bold">ETA</th>
              <th class="text-center font-weight-bold">Late by</th>
              <th class="text-center font-weight-bold">Destination</th>
              <th class="text-center font-weight-bold">Status</th>
              <th class="text-center font-weight-bold">Details</th>
              <th class="text-center font-weight-bold">View Route</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in dialogData" :key="item._id" class="text-center">
              <td class="fw-medium">
                {{ item.orderSequence }}
              </td>
              <td>
                <nuxt-link :to="`/orders/details/${item._id}`"
                  class="text-black fw-semibold text-decoration-underline">#{{ item.orderId }}</nuxt-link>
              </td>
              <td class="fw-medium text-no-wrap">
                {{ calculateDeliveryTime(item) || "-" }}
              </td>
              <td class="fw-medium text-no-wrap">
                <nuxt-link :to="`/staffs/drivers/details/${item.driver._id}`"
                  class="text-black fw-semibold text-decoration-underline">{{ item.driver.fullName }}</nuxt-link>
              </td>
              <td class="fw-medium text-no-wrap">{{ item.ETAValue }}</td>
              <td class="fw-medium text-no-wrap">
                {{ formatTime(item.expectedDeliveryTime) }}
              </td>
              <td class="fw-medium text-no-wrap" v-if="isDelayed(item)">
                {{ formatDelay(item, orders) }}
              </td>
              <td class="fw-medium text-no-wrap" v-else>-</td>
              <td class="fw-medium text-no-wrap">{{ item.destination }}</td>
              <td class="!w-fit">
                <span v-if="item.status !== 'RESCHEDULE_REQUEST'" :class="{
                  'badge badge-red-1': item.status?.includes('CANCELLED'),
                  'badge badge-purple-1':
                    item.status?.includes('RESCHEDULE_REQUEST'),
                  'badge badge-yellow-1': item.status?.includes('PROGRESS'),
                  'badge badge-green-1': item.status?.includes('DELIVERED'),
                  'badge badge-blue-1': item.status?.includes('PENDING'),
                  'badge badge-cyan-1': item.status?.includes('RESCHEDULED'),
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
              <td class="pa-1">
                <v-btn icon style="cursor: pointer" v-if="item.status !== 'RESCHEDULE_REQUEST'"
                  @click="showOrderInfo(item)">
                  <i class="fa-solid fa-up-right-from-square"></i>
                </v-btn>
                <nuxt-link v-else to="/orders/rescheduling-requests" class="text-black" style="cursor: pointer"><i
                    class="fa-solid fa-up-right-from-square"></i></nuxt-link>
              </td>
              <td class="fw-medium text-no-wrap">
                <v-btn v-if="!item._isShowingRoute" small @click="showRouteOnMap(item)" color="primary">View
                  Route</v-btn>
                <v-btn v-else small @click="removeRouteFromMap(item)" color="error">Clear Route</v-btn>
              </td>
            </tr>
          </tbody>
        </v-simple-table>
        <!-- Accordion End -->
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import {
  mdiCheck,
  mdiCircleOutline,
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
  iconSelector,
  isDelayed,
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
      mapRefreshInterval: null,
      isMapRefreshing: false,
      orderInfo: null,
      mdiPlay,
      mdiStop,
      mdiCircleOutline,
      mdiCheck,
      showOnlineMarkers: true,
      showOfflineMarkers: false,
      receivePoints: false,
      enableTrafficLayer: false,
      enableDirections: true,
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
      filterChangeTimeout: null, // Timeout for debouncing filter changes
      map: undefined,
      mapLoading: false,
      center: { lat: 23.0225, lng: 72.5714 }, // Default center (Ahmedabad, India)
      zoom: 12, // Default zoom level
      postalCodePolygon: null,
      cityPolygon: null,
      geocoder: null,
      trafficLayer: null,
      whiteColor: "#fff",
      cityAreaColor: "#dd7000",
      onlineTotal: undefined,
      offlineTotal: undefined,
      drivers: [],
      driversList: [],
      once: true,
      showDialog: false,
      dialogTitle: "",
      driverOnlineOfflineList: [],
      headers: [],
      showExternalChat: false,
      currentChatOrderId: "",
      currentChatDriverName: "",
      localOrders: [], // Local copy of orders data
      currentMarkerKey: null, // Store the current marker key for filtering
      batchUpdateFrame: null, // For batch marker updates
      markerIconCache: new Map(), // Cache for marker icons to improve performance
      updateTimeout: null, // For debounced updates
      isFiltering: false, // Flag to track when filters are being applied
      _mapClickListener: null, // Store map click listener reference

      // 🚀 NEW PERFORMANCE OPTIMIZATIONS
      lastUpdateTime: 0, // Track last successful update
      updateDebounceMs: 1000, // Minimum time between updates (5 seconds)
      smartRefreshEnabled: true, // Enable smart refresh logic
      pendingUpdates: 0, // Track pending update requests
      maxPendingUpdates: 3, // Maximum pending updates before forcing refresh
      lastDataHash: "", // Hash of last data to detect changes
      isTabVisible: true, // Track if tab is visible
      refreshIntervalMs: 2000, // Increased from 2s to 10s
      forceRefreshTimeout: null, // Timeout for forced refresh
      updateQueue: [], // Queue for batched updates
      isProcessingQueue: false, // Flag to prevent concurrent queue processing
    };
  },
  computed: {
    // Computed property to track active filters for debugging
    activeFilters() {
      const filters = {};
      if (this.driver) filters.driver = this.driver;
      if (this.client) filters.client = this.client;
      if (this.orderId) filters.orderId = this.orderId;
      if (this.city) filters.city = this.city;
      if (this.postalCode) filters.postalCode = this.postalCode;
      if (this.dateFilter) filters.dateFilter = this.dateFilter;
      return filters;
    },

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
    this.startSmartRefreshInterval();
    this.setupVisibilityListener();
  },
  beforeDestroy() {
    this.clearMapRefreshInterval();
    this.cleanupMarkers(); // Call the new cleanup method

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

    // Clear filter change timeout
    if (this.filterChangeTimeout) {
      clearTimeout(this.filterChangeTimeout);
      this.filterChangeTimeout = null;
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
          this.dialogData = list;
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
        if (newVal && newVal?.length) {
          // Draw city area and let it handle the zoom
          await this.drawCityArea(newVal);
          // Then handle filter change for data filtering (skip zoom since it's already handled)
          await this.handleFilterChange(true);
        } else {
          // If city filter is cleared, handle filter change to reset view
          await this.handleFilterChange();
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
        if (newVal && newVal?.length) {
          // Draw postal code area and let it handle the zoom
          await this.drawPostalCodeArea(newVal);
          // Then handle filter change for data filtering (skip zoom since it's already handled)
          await this.handleFilterChange(true);
        } else {
          // If postal code filter is cleared, handle filter change to reset view
          await this.handleFilterChange();
        }
      }
    },
    async driver(newVal, oldVal) {
      if (newVal !== oldVal) {
        await this.handleFilterChange();
      }
    },
    async client(newVal, oldVal) {
      if (newVal !== oldVal) {
        await this.handleFilterChange();
      }
    },
    async orderId(newVal, oldVal) {
      if (newVal !== oldVal) {
        await this.handleFilterChange();
      }
    },
    async dateFilter(newVal, oldVal) {
      if (newVal !== oldVal) {
        await this.handleFilterChange();
      }
    },
    // Watcher for active filters to help with debugging
    activeFilters: {
      handler(newFilters, oldFilters) {
        // Log filter changes for debugging
        if (JSON.stringify(newFilters) !== JSON.stringify(oldFilters)) {
        }
      },
      deep: true,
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
    enableDirections(newVal) {
      this.updateDirectionsOnMap(newVal);
    },
    enableTrafficLayer(newVal) {
      if (newVal) {
        if (!this.trafficLayer) {
          // Add traffic layer using Mapbox
          this.map.addLayer({
            id: "traffic-layer",
            type: "raster",
            source: {
              type: "raster",
              tiles: [
                "https://api.mapbox.com/styles/v1/mapbox/streets-v11/tiles/{z}/{x}/{y}?access_token=" +
                mapboxAccessToken,
              ],
              tileSize: 256,
            },
            paint: {
              "raster-opacity": 0.7,
            },
          });
          this.trafficLayer = "traffic-layer";
        }
      } else if (this.trafficLayer) {
        // Remove traffic layer
        if (this.map.getLayer(this.trafficLayer)) {
          this.map.removeLayer(this.trafficLayer);
        }
        if (this.map.getSource(this.trafficLayer)) {
          this.map.removeSource(this.trafficLayer);
        }
        this.trafficLayer = null;
      }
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
        zoom: this.zoom,
        center: [this.center.lng, this.center.lat],
        minZoom: 8,
        maxZoom: 22,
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

      // Wait for map to load
      this.map.on("load", async () => {
        this.mapLoading = false;
        await this.setupMapSources();
        this.setupMapClickEvents();
        this.addMapEventListeners(); // Add popup repositioning event listeners
        this.receivePoints = true;
      });

      // Handle map errors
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
    createOriginMarkerElement() {
      const element = document.createElement("div");
      element.style.width = "30px";
      element.style.height = "30px";
      element.style.backgroundImage = "url(/images/driver-online.png)";
      element.style.backgroundSize = "contain";
      element.style.backgroundRepeat = "no-repeat";
      element.style.cursor = "default";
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

        // Clear any existing route for this item
        if (item._directionsRenderer) {
          // Remove Mapbox layers and sources
          const { sourceId, layerId } = item._directionsRenderer;
          if (this.map.getLayer(layerId)) {
            this.map.removeLayer(layerId);
          }
          if (this.map.getSource(sourceId)) {
            this.map.removeSource(sourceId);
          }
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
        }
        // Clear any existing origin marker for this item
        if (item._originMarker) {
          item._originMarker.remove();
        }

        // Add origin marker if order status includes "DELIVERED"
        if (item.status && item.status.includes("DELIVERED")) {
          const originMarker = this.createMarker({
            element: this.createOriginMarkerElement(),
            anchor: "bottom",
          }).setLngLat([origin.lng, origin.lat]);

          originMarker.addTo(this.map);

          // Store the marker reference on the item
          this.$set(item, "_originMarker", originMarker);
        }

        // Check if we have driver point history
        const hasDriverHistory = driverPoints.length > 1;

        if (hasDriverHistory) {
          // Only show actual path when driver history exists using Mapbox
          const sourceId = `actual-path-${item._id}`;
          const layerId = `actual-path-layer-${item._id}`;

          // Add source for actual path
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

          // Add layer for actual path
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

          // Add walking paths for better visualization
          const firstPoint = driverPoints[0];
          const lastPoint = driverPoints[driverPoints.length - 1];

          // Walking path from origin to first driver point (if they're different)
          const distanceFromOrigin = this.calculateDistance(
            { lat: origin.lat, lng: origin.lng },
            { lat: firstPoint.lat, lng: firstPoint.lng }
          );

          if (distanceFromOrigin > 10) {
            // Only show if distance is more than 10 meters using Mapbox
            const originWalkSourceId = `origin-walk-${item._id}`;
            const originWalkLayerId = `origin-walk-layer-${item._id}`;

            // Add source for origin walk path
            this.map.addSource(originWalkSourceId, {
              type: "geojson",
              data: {
                type: "Feature",
                properties: {},
                geometry: {
                  type: "LineString",
                  coordinates: [
                    [origin.lng, origin.lat],
                    [firstPoint.lng, firstPoint.lat],
                  ],
                },
              },
            });

            // Add layer for origin walk path with dotted style
            this.map.addLayer({
              id: originWalkLayerId,
              type: "line",
              source: originWalkSourceId,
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
            });

            this.$set(item, "_originWalkPath", {
              sourceId: originWalkSourceId,
              layerId: originWalkLayerId,
            });
          }

          // Walking path from last driver point to destination (if they're different)
          const distanceToDest = this.calculateDistance(
            { lat: lastPoint.lat, lng: lastPoint.lng },
            { lat: destination.lat, lng: destination.lng }
          );

          if (distanceToDest > 10) {
            // Only show if distance is more than 10 meters using Mapbox
            const destWalkSourceId = `dest-walk-${item._id}`;
            const destWalkLayerId = `dest-walk-layer-${item._id}`;

            // Add source for destination walk path
            this.map.addSource(destWalkSourceId, {
              type: "geojson",
              data: {
                type: "Feature",
                properties: {},
                geometry: {
                  type: "LineString",
                  coordinates: [
                    [lastPoint.lng, lastPoint.lat],
                    [destination.lng, destination.lat],
                  ],
                },
              },
            });

            // Add layer for destination walk path with dotted style
            this.map.addLayer({
              id: destWalkLayerId,
              type: "line",
              source: destWalkSourceId,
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
            });

            this.$set(item, "_destWalkPath", {
              sourceId: destWalkSourceId,
              layerId: destWalkLayerId,
            });
          }

          // Fit bounds to show actual path using Mapbox
          const bounds = this.createBounds();

          // Include all driver points in bounds
          driverPoints.forEach((point) => {
            bounds.extend([point.lng, point.lat]);
          });

          // Also include destination and origin
          bounds.extend([destination.lng, destination.lat]);
          bounds.extend([origin.lng, origin.lat]);

          this.map.fitBounds(bounds, { padding: 200 });
        } else {
          // Show planned route only when no driver history exists using Mapbox Directions API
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

                // Add source for planned route
                this.map.addSource(sourceId, {
                  type: "geojson",
                  data: route.geometry,
                });

                // Add layer for planned route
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

                // Fit bounds to show planned route using Mapbox
                const bounds = this.createBounds();
                bounds.extend([origin.lng, origin.lat]);
                bounds.extend([destination.lng, destination.lat]);

                this.map.fitBounds(bounds, { padding: 200 });
              }
            }
          } catch (error) {
            console.error("Error fetching planned route:", error);
          }

          // Store the renderer reference on the item (already done above)
        }

        // Ensure map click events are properly set up after showing route
        this.ensureMapClickEvents();

        // Automatically remove after 10 seconds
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

    // Method to close all open info windows
    closeAllInfoWindows() {

      // Close all active popups using the safe close method
      this.activeInfoWindows.forEach((popupData) => {
        if (popupData && popupData.popup) {
          this.safelyClosePopup(popupData.popup);
        }
      });

      // Clear our tracking
      this.activeInfoWindows = [];
    },

    // Method to add an info window to the active list
    addActiveInfoWindow(infoWindow, driverId = null) {
      // Create a unique identifier for the popup
      const popupId =
        driverId ||
        `popup_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Check if popup already exists by driverId or popup reference
      const existingPopup = this.activeInfoWindows.find(
        (p) => (driverId && p.driverId === driverId) || p.popup === infoWindow
      );

      if (!existingPopup) {
        const popupData = {
          popup: infoWindow,
          id: popupId,
          driverId: driverId,
        };

        this.activeInfoWindows.push(popupData);
        // Add close event listener
        this.addInfoWindowCloseListener(infoWindow);

        // Ensure proper positioning for Mapbox popups
        this.ensurePopupPositioning(infoWindow);
      }
    },

    // Method to remove an info window from the active list
    removeActiveInfoWindow(infoWindow, driverId = null) {

      // Try to find by driverId first, then by popup reference
      let index = -1;

      if (driverId) {
        index = this.activeInfoWindows.findIndex(
          (p) => p.driverId === driverId
        );
      }

      if (index === -1) {
        index = this.activeInfoWindows.findIndex((p) => p.popup === infoWindow);
      }

      if (index > -1) {
        this.activeInfoWindows.splice(index, 1);
      } else {
        console.warn(`[removeActiveInfoWindow] Popup not found in activeInfoWindows for driverId=${driverId}`);
      }
    },

    // Method to add close event listener to an info window
    addInfoWindowCloseListener(infoWindow) {
      // For Mapbox popups, listen for close events
      infoWindow.on("close", () => {
        // Find the associated order to check if it's delivered
        let order = null;
        for (let [id, markerInfo] of this.markers) {
          if (markerInfo.infoWindow === infoWindow) {
            order = markerInfo.driver?.activeDriverOrder;
            break;
          }
        }

        // Don't reopen popups for delivered orders
        if (order && order.status && order.status.includes("DELIVERED")) {
          this.removeActiveInfoWindow(infoWindow);
          return;
        }

        // Check if this popup was manually closed (has a flag indicating manual close)
        if (infoWindow._manuallyClosed) {
          this.removeActiveInfoWindow(infoWindow);
          // Clear the flag for future use
          delete infoWindow._manuallyClosed;
          return;
        }

        // Check if this popup should stay open for in-progress orders
        if (this.shouldKeepPopupOpen(infoWindow)) {
          // Reopen the popup immediately
          setTimeout(() => {
            if (infoWindow && (!infoWindow.isOpen || !infoWindow.isOpen())) {
              // Find the associated marker to properly reopen the popup
              let associatedMarker = null;
              let driverId = null;
              for (let [id, markerInfo] of this.markers) {
                if (markerInfo.infoWindow === infoWindow) {
                  associatedMarker = markerInfo.marker;
                  driverId = markerInfo.driver?._id;
                  break;
                }
              }

              if (associatedMarker) {
                // Use togglePopup to properly show the popup
                associatedMarker.togglePopup();
              } else {
                // Fallback: manually add to map
                infoWindow.addTo(this.map);
              }
              this.addActiveInfoWindow(infoWindow, driverId);
            }
          }, 50);
          return; // Don't remove from active windows
        }
        this.removeActiveInfoWindow(infoWindow);
      });

      // Also listen for open events to ensure proper tracking
      infoWindow.on("open", () => {
        // Clear the manually closed flag when popup opens
        if (infoWindow._manuallyClosed) {
          delete infoWindow._manuallyClosed;
        }

        // Find the associated driver ID and order
        let driverId = null;
        let order = null;
        for (let [id, markerInfo] of this.markers) {
          if (markerInfo.infoWindow === infoWindow) {
            driverId = markerInfo.driver?._id;
            order = markerInfo.driver?.activeDriverOrder;
            break;
          }
        }

        // Don't track popups for delivered orders
        if (order && order.status && order.status.includes("DELIVERED")) {
          return;
        }

        // Ensure popup is tracked
        if (!this.isPopupAlreadyOpen(infoWindow, driverId)) {
          this.addActiveInfoWindow(infoWindow, driverId);
        }
      });
    },

    // Method to check if a popup should stay open for in-progress orders
    shouldKeepPopupOpen(infoWindow) {
      if (!infoWindow) {
        return false;
      }

      // Check if this is a persistent popup
      if (infoWindow._isPersistent) {
        // Find the marker info for this popup
        for (let [driverId, markerInfo] of this.markers) {
          if (markerInfo.infoWindow === infoWindow) {
            // Don't keep persistent popups open for delivered orders
            if (markerInfo.driver && markerInfo.driver.activeDriverOrder) {
              const order = markerInfo.driver.activeDriverOrder;
              if (order.status && order.status.includes("DELIVERED")) {
                return false;
              }
            }

            // Keep persistent popups open for any non-delivered order
            return true;
          }
        }
        return false;
      }

      // Find the marker info for this popup
      for (let [driverId, markerInfo] of this.markers) {
        if (markerInfo.infoWindow === infoWindow) {
          // Don't keep popups open for delivered orders
          if (markerInfo.driver && markerInfo.driver.activeDriverOrder) {
            const order = markerInfo.driver.activeDriverOrder;
            if (order.status && order.status.includes("DELIVERED")) {
              return false;
            }
          }

          // Check if this is for an in-progress order
          if (markerInfo.driver && markerInfo.driver.activeDriverOrder) {
            const order = markerInfo.driver.activeDriverOrder;
            if (order.status && order.status.includes("PROGRESS")) {
              // Only keep popup open if remaining minutes < 7 (regardless of how it was opened)
              let remainingMinutes = order.remainingMinutes;

              // If remainingMinutes is invalid, use last known value
              if (
                remainingMinutes === null ||
                remainingMinutes === undefined ||
                remainingMinutes === 0 ||
                isNaN(remainingMinutes)
              ) {
                remainingMinutes =
                  this.lastRemainingMinutesMap[order.orderId] || 0;
              }

              // Only keep popup open if remaining minutes is less than 7 and greater than 0
              if (remainingMinutes < 7 && remainingMinutes > 0) {
                return true;
              }
            }
          }
          break;
        }
      }
      return false;
    },

    // Method to add map event listeners for popup repositioning
    addMapEventListeners() {
      if (!this.map) return;

      // Debounce popup repositioning to prevent excessive calls
      let repositionTimeout = null;

      const debouncedReposition = () => {
        if (repositionTimeout) {
          clearTimeout(repositionTimeout);
        }
        repositionTimeout = setTimeout(() => {
          this.repositionAllPopups();
        }, 100); // 100ms debounce
      };

      // Reposition popups when map zoom changes (debounced)
      // this.map.on("zoom", debouncedReposition);

      // Reposition popups when map moves (debounced)
      // this.map.on("move", debouncedReposition);
    },

    // Method to reposition all active popups
    repositionAllPopups() {
      this.activeInfoWindows.forEach((infoWindow) => {
        if (infoWindow) {
          this.ensurePopupPositioning(infoWindow);
        }
      });
    },

    // Method to force popup repositioning relative to its marker
    forcePopupReposition(infoWindow, marker) {
      if (!infoWindow || !marker || !this.map) return;

      // Use requestAnimationFrame for immediate positioning without delay
      requestAnimationFrame(() => {
        try {
          // Get marker position
          const markerLngLat = marker.getLngLat();
          // Force popup to recalculate its position
          if (infoWindow._update && typeof infoWindow._update === "function") {
            infoWindow._update();
          }

          // Ensure popup is properly positioned relative to its marker
          if (infoWindow._container) {
            const container = infoWindow._container;
            if (container && container.style) {
              // Ensure popup stays within map bounds
              container.style.zIndex = "2";
              container.style.position = "absolute";

              // Check if popup has order content (taller) or no order content (shorter)
              const hasOrderContent = container.querySelector(".map-pop-body");
              const zoom = this.map.getZoom();

              // Adjust offset based on content type and zoom level
              let offsetY = -25; // Default offset

              if (hasOrderContent) {
                // Popup with order content (taller) - needs more offset
                if (zoom < 10) {
                  offsetY = -40; // Larger offset for lower zoom levels
                } else if (zoom > 15) {
                  offsetY = -25; // Smaller offset for higher zoom levels
                } else {
                  offsetY = -30; // Medium offset for normal zoom
                }
              } else {
                // Popup without order content (shorter) - needs less offset
                if (zoom < 10) {
                  offsetY = -30; // Larger offset for lower zoom levels
                } else if (zoom > 15) {
                  offsetY = -15; // Smaller offset for higher zoom levels
                } else {
                  offsetY = -20; // Medium offset for normal zoom
                }
              }

              // Apply dynamic offset
              if (infoWindow.setOffset) {
                infoWindow.setOffset([0, offsetY]);
              }
            }
          }
        } catch (error) {
          console.warn("Error forcing popup reposition:", error);
        }
      });
    },

    // Method to get count of open info windows (for debugging)
    getOpenInfoWindowsCount() {
      return this.activeInfoWindows.length;
    },

    // Method to ensure proper popup positioning
    ensurePopupPositioning(infoWindow) {
      if (!infoWindow || !this.map) return;

      // Use requestAnimationFrame for smoother positioning
      requestAnimationFrame(() => {
        try {
          // Only update if popup is still valid and visible
          if (!infoWindow._container || !infoWindow._container.parentNode) {
            return;
          }

          // Force popup to recalculate its position
          if (infoWindow._update && typeof infoWindow._update === "function") {
            infoWindow._update();
          }

          // Ensure popup is properly positioned relative to its marker
          if (infoWindow._container) {
            const container = infoWindow._container;
            if (container && container.style) {
              // Ensure popup stays within map bounds
              container.style.zIndex = "2";
              container.style.position = "absolute";

              // Check if popup has order content (taller) or no order content (shorter)
              const hasOrderContent = container.querySelector(".map-pop-body");
              const zoom = this.map.getZoom();

              // Adjust offset based on content type and zoom level
              let offsetY = -25; // Default offset

              if (hasOrderContent) {
                // Popup with order content (taller) - needs more offset
                if (zoom < 10) {
                  offsetY = -40; // Larger offset for lower zoom levels
                } else if (zoom > 15) {
                  offsetY = -25; // Smaller offset for higher zoom levels
                } else {
                  offsetY = -30; // Medium offset for normal zoom
                }
              } else {
                // Popup without order content (shorter) - needs less offset
                if (zoom < 10) {
                  offsetY = -30; // Larger offset for lower zoom levels
                } else if (zoom > 15) {
                  offsetY = -15; // Smaller offset for higher zoom levels
                } else {
                  offsetY = -20; // Medium offset for normal zoom
                }
              }

              // Apply dynamic offset only if it's different from current
              if (infoWindow.setOffset) {
                infoWindow.setOffset([0, offsetY]);
              }
            }
          }
        } catch (error) {
          console.warn("Error ensuring popup positioning:", error);
        }
      });
    },

    // Method to ensure marker element is properly set up for clicking
    ensureMarkerClickability(markerElement, driverId, order) {
      if (!markerElement) return;

      // Ensure the element has proper clickable styles
      markerElement.style.pointerEvents = "auto";
      markerElement.style.cursor = "pointer !important"; // Force pointer cursor
      markerElement.style.userSelect = "none";
      markerElement.style.webkitUserSelect = "none";
      markerElement.style.mozUserSelect = "none";
      markerElement.style.msUserSelect = "none";
      markerElement.style.background = "transparent";
      markerElement.style.border = "none";
      markerElement.style.outline = "none";

      // Add a data attribute to identify clickable markers
      markerElement.setAttribute("data-clickable", "true");
      markerElement.setAttribute("data-driver-id", driverId);

      // Ensure the element is not disabled
      markerElement.removeAttribute("disabled");
      markerElement.removeAttribute("readonly");

      // Force a reflow to ensure styles are applied
      markerElement.offsetHeight;
    },

    // Remove the duplicate beforeDestroy method since it's already defined above
    OpenExternalChat(payload) {
      this.currentChatOrderId = payload?._id;
      this.currentChatDriverName = payload?.driverName;
      this.showExternalChat = true;
    },
    // 🚀 OPTIMIZED: Smart refresh with visibility and change detection
    async startSmartRefreshInterval() {
      this.clearMapRefreshInterval();

      // Initial load
      await this.refreshMapData();

      // Set up smart interval (10 seconds instead of 2)
      this.mapRefreshInterval = setInterval(async () => {
        await this.smartRefreshMapData();
      }, this.refreshIntervalMs);
    },

    // 🚀 ENHANCED: Smart refresh logic with urgent update detection
    async smartRefreshMapData() {
      // Skip if tab is not visible (save resources)
      if (!this.isTabVisible) {
        return;
      }

      // Check for urgent updates that should bypass normal timing
      const hasUrgentUpdates = this.checkForUrgentUpdates();

      // Skip if too soon since last update (unless urgent)
      const now = Date.now();
      if (
        !hasUrgentUpdates &&
        now - this.lastUpdateTime < this.updateDebounceMs
      ) {
        return;
      }

      // Skip if already refreshing
      if (this.isMapRefreshing) {
        this.pendingUpdates++;
        if (this.pendingUpdates >= this.maxPendingUpdates || hasUrgentUpdates) {
          this.pendingUpdates = 0;
        } else {
          return;
        }
      }

      await this.refreshMapData();
    },

    // 🚀 NEW: Check for urgent updates that need immediate attention
    checkForUrgentUpdates() {
      if (!this.drivers || this.drivers.length === 0) return false;

      return this.drivers.some((driver) => {
        const existingMarker = this.markers.get(driver.driver._id);
        if (!existingMarker || !existingMarker.driver) return false;

        const existingDriver = existingMarker.driver;

        // 1. Check for very low remaining minutes (urgent)
        const remainingMinutes = driver.order?.remainingMinutes;
        if (remainingMinutes !== undefined && remainingMinutes < 5) {
          return true;
        }

        // 2. Check for blink status changes (urgent for attention)
        if (existingDriver.isBlink !== driver.driver.isBlink) {
          return true;
        }

        // 3. Check for order status changes to critical states
        const newOrderStatus = driver.order?.status;
        const oldOrderStatus = existingDriver.activeDriverOrder?.status;
        if (newOrderStatus !== oldOrderStatus) {
          const criticalStatuses = ["CANCELLED", "DELIVERED", "IN_PROGRESS"];
          if (
            criticalStatuses.some((status) => newOrderStatus?.includes(status))
          ) {
            return true;
          }
        }

        // 4. Check for offline drivers becoming online (urgent for assignment)
        if (!existingDriver.isOnline && driver.driver.isOnline) {
          return true;
        }

        return false;
      });
    },

    // 🚀 ENHANCED: Setup visibility listener with real-time monitoring
    setupVisibilityListener() {
      document.addEventListener("visibilitychange", () => {
        this.isTabVisible = !document.hidden;
        if (this.isTabVisible) {
          // Tab became visible, refresh data
          this.smartRefreshMapData();
        }
      });
    },

    // Handle real-time driver updates - exactly like DriverDirections.vue
    handleDriverUpdate(driverId, updates) {
      const marker = this.markers.get(driverId);
      if (!marker) {
        return;
      }

      // Apply immediate updates to marker - same approach as DriverDirections.vue
      if (updates.location) {
        const newPosition = {
          lat: updates.location.lat,
          lng: updates.location.lng,
        };
        marker.marker.setLngLat([newPosition.lng, newPosition.lat]);
        marker.driver.lat = updates.location.lat;
        marker.driver.lng = updates.location.lng;
      }
      if (updates.isBlink !== undefined) {
        marker.driver.isBlink = updates.isBlink;
        if (updates.isBlink) {
          this.startSmoothBlinking(marker);
        } else {
          this.clearMarkerAnimation(marker);
        }
      }

      if (updates.isOnline !== undefined) {
        marker.driver.isOnline = updates.isOnline;
        marker.isOnline = updates.isOnline;

        // Update visibility based on current settings
        if (updates.isOnline) {
          if (this.showOnlineMarkers) {
            marker.marker.addTo(this.map);
          } else {
            marker.marker.remove();
          }
        } else {
          if (this.showOfflineMarkers) {
            marker.marker.addTo(this.map);
          } else {
            marker.marker.remove();
          }
        }
      }

      if (updates.orderStatus) {
        marker.driver.activeDriverOrder = marker.driver.activeDriverOrder || {};
        marker.driver.activeDriverOrder.status = updates.orderStatus;

        // For Mapbox, update the popup content directly
        if (marker.infoWindow) {
          const { infoContent } = this.createInfoWindow(
            marker.driver,
            marker.total,
            marker.driver.activeDriverOrder
          );
          marker.infoWindow.setHTML(infoContent);
        }
      }

      if (updates.remainingMinutes !== undefined) {
        marker.driver.activeDriverOrder = marker.driver.activeDriverOrder || {};
        marker.driver.activeDriverOrder.remainingMinutes =
          updates.remainingMinutes;
      }
    },
    // 🚀 ENHANCED: Refresh with detailed change detection and performance tracking
    async refreshMapData() {
      if (this.isMapRefreshing) {
        return;
      }

      this.isMapRefreshing = true;
      const startTime = performance.now();

      try {
        const oldDataHash = this.lastDataHash;
        const changeSummary = this.getChangeSummary();

        await this.updateMap();

        // Update timing and hash
        this.lastUpdateTime = Date.now();
        this.lastDataHash = this.generateDataHash();

        const duration = performance.now() - startTime;

        // Log detailed change information
        if (oldDataHash !== this.lastDataHash) {
        } else {
        }

        // Log performance metrics
      } catch (error) {
        console.error("Error refreshing map data:", error);
      } finally {
        this.isMapRefreshing = false;
        this.pendingUpdates = 0;
      }
    },

    // 🚀 ENHANCED: Generate hash for data change detection with driver-specific details
    generateDataHash() {
      const driverDetails =
        this.drivers?.map((driver) => ({
          id: driver.driver._id,
          lat: driver.driver.lat,
          lng: driver.driver.lng,
          isOnline: driver.driver.isOnline,
          isBlink: driver.driver.isBlink,
          bearing: driver.driver.bearing,
          orderStatus: driver.order?.status,
          orderId: driver.order?.orderId,
          remainingMinutes: driver.order?.remainingMinutes,
        })) || [];

      const data = {
        drivers: this.drivers?.length || 0,
        orders: this.orders?.length || 0,
        total: this.total,
        onlineTotal: this.onlineTotal,
        offlineTotal: this.offlineTotal,
        driverDetails: driverDetails,
      };
      return JSON.stringify(data);
    },

    // 🚀 NEW: Get detailed change summary for debugging
    getChangeSummary() {
      if (!this.drivers || this.drivers.length === 0) return "No drivers data";

      const changes = [];

      this.drivers.forEach((driver) => {
        const existingMarker = this.markers.get(driver.driver._id);
        if (!existingMarker || !existingMarker.driver) {
          changes.push(`New driver: ${driver.driver.fullName}`);
          return;
        }

        const existingDriver = existingMarker.driver;
        const driverChanges = [];

        // Check location
        const currentPos = existingMarker.marker?.getLngLat();
        if (currentPos) {
          const distance = this.calculateDistance(
            { lat: currentPos.lat, lng: currentPos.lng },
            { lat: driver.driver.lat, lng: driver.driver.lng }
          );
          if (distance > 5) {
            driverChanges.push(`moved ${distance.toFixed(1)}m`);
          }
        }

        // Check blink status
        if (existingDriver.isBlink !== driver.driver.isBlink) {
          driverChanges.push(
            `blink: ${existingDriver.isBlink} → ${driver.driver.isBlink}`
          );
        }

        // Check online status
        if (existingDriver.isOnline !== driver.driver.isOnline) {
          driverChanges.push(
            `online: ${existingDriver.isOnline} → ${driver.driver.isOnline}`
          );
        }

        // Check order status
        const oldStatus = existingDriver.activeDriverOrder?.status;
        const newStatus = driver.order?.status;
        if (oldStatus !== newStatus) {
          driverChanges.push(`order: ${oldStatus} → ${newStatus}`);
        }

        // Check remaining minutes
        const oldMinutes = existingDriver.activeDriverOrder?.remainingMinutes;
        const newMinutes = driver.order?.remainingMinutes;
        if (oldMinutes !== newMinutes) {
          driverChanges.push(`ETA: ${oldMinutes} → ${newMinutes} min`);
        }

        if (driverChanges.length > 0) {
          changes.push(
            `${driver.driver.fullName}: ${driverChanges.join(", ")}`
          );
        }
      });

      return changes.length > 0 ? changes.join("; ") : "No changes detected";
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

    clearMapRefreshInterval() {
      if (this.mapRefreshInterval) {
        clearInterval(this.mapRefreshInterval);
        this.mapRefreshInterval = null;
      }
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
      // Always filter points based on current filters
      const filteredPoints = newPoints.filter((point) => {
        return this.matchesCurrentFilters(point);
      });

      // Batch marker updates for better performance
      const markerUpdates = [];

      filteredPoints.forEach((point) => {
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

          const markerInfo = {
            marker: null, // No default marker, only custom marker
            type: "point",
            items: [point],
            customLabelMarker,
          };

          this.markers.set(pointKey, markerInfo);

          // Add to batch updates
          markerUpdates.push(() => {
            // Any additional updates can be added here
          });
        } else {
          // Always update the items array for the CustomMarker (if it's a cluster)
          // This ensures pointOnMap.items reflects the latest data for the cluster
          this.updateOrAddItem(pointOnMap.items, point);

          // Remove filtered items from the marker and check if it should be kept
          const shouldKeepMarker =
            this.removeFilteredItemsFromMarker(pointOnMap);
          if (!shouldKeepMarker) {
            this.removeMarker(pointKey);
            return; // Skip further processing for this marker
          }

          // If we're filtering and this marker has no items, remove it immediately
          if (this.isFiltering && pointOnMap.items.length === 0) {
            this.removeMarker(pointKey);
            return;
          }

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

      // Execute batch updates
      if (markerUpdates.length > 0) {
        this.batchUpdateMarkers(markerUpdates);
      }

      // Final cleanup: remove any markers that have no items
      const markersToRemove = [];
      this.markers.forEach((markerInfo, markerKey) => {
        if (
          markerInfo.type === "point" &&
          (!markerInfo.items || markerInfo.items.length === 0)
        ) {
          markersToRemove.push(markerKey);
        }
      });
      markersToRemove.forEach((markerKey) => {
        this.removeMarker(markerKey);
      });

      setTimeout(async () => {
        this.toggleOnlineMarkers(true);
        this.receivePoints = false;

        // If we're filtering, zoom to the filtered results
        if (this.isFiltering || this.hasActiveFilters()) {
          // Only zoom if we have valid data and markers
          if (this.orders && this.orders.length > 0 && this.markers.size > 0) {
            await this.zoomToFilteredResults();
          } else {
            // If no valid data, don't zoom to default center - keep current view
            // Do not change map center or zoom when no orders are found
          }
        }
      }, 1000);
    },
    pointBoxInformation(body) {
      return ` <div class='rounded-xl'>
                <p>Distance : ${body.distance}</p>
                <p>Duration : ${body.duration}</p>
                <p>Driver   : ${body.driverName}</p>
                <p>OrderId   : ${body?.orderId}</p>
                <p>ETA   : ${body?.ETA}</p>
                <p>Address   : ${body?.address}</p>
                <p>Destination   : ${body?.destination}</p>
                <p>Status   : ${body?.status}</p>
              </div>
  `;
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

    // Method to remove items from a marker's items array that don't match current filters
    removeFilteredItemsFromMarker(markerInfo) {
      if (!markerInfo || !markerInfo.items) return true;

      // Filter out items that don't match current filters
      const originalLength = markerInfo.items.length;
      markerInfo.items = markerInfo.items.filter((item) =>
        this.matchesCurrentFilters(item)
      );

      if (markerInfo.items.length !== originalLength) {
        // If no items left, the marker should be removed
        if (markerInfo.items.length === 0) {
          return false; // Signal that marker should be removed
        }
      }

      return true; // Signal that marker should be kept
    },

    // Optimized method to batch update markers
    batchUpdateMarkers(markerUpdates) {
      // Use requestAnimationFrame for smooth updates
      if (this.batchUpdateFrame) {
        cancelAnimationFrame(this.batchUpdateFrame);
      }

      this.batchUpdateFrame = requestAnimationFrame(() => {
        markerUpdates.forEach((update) => {
          update();
        });
        this.batchUpdateFrame = null;
      });
    },

    // Get cached marker icon for better performance
    getCachedMarkerIcon(status) {
      if (!this.markerIconCache.has(status)) {
        const icon = getMarkerIconByStatus(status);
        this.markerIconCache.set(status, icon);
      }
      return this.markerIconCache.get(status);
    },

    // Debounced update method for better performance
    debouncedUpdate(callback, delay = 100) {
      if (this.updateTimeout) {
        clearTimeout(this.updateTimeout);
      }
      this.updateTimeout = setTimeout(callback, delay);
    },
    async drawPathOnMap(id, status, routeCoordinates) {
      let route = this.routeOnMap.get(id);
      if (route) return;

      // Ensure style is loaded before adding sources/layers
      await this.ensureStyleLoaded();

      let color = getStatusColor(status);

      // Convert coordinates to Mapbox format
      const coordinates = routeCoordinates.map((coord) => [
        coord.lng || coord[0],
        coord.lat || coord[1],
      ]);

      try {
        // Add source for the route
        const sourceId = `route-source-${id}`;
        this.map.addSource(sourceId, {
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
      } catch (error) {
        console.error("Error adding route source:", error);
        return;
      }

      try {
        // Add layer for the route
        const layerId = `route-layer-${id}`;
        this.map.addLayer({
          id: layerId,
          type: "line",
          source: sourceId,
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": color,
            "line-width": 4,
            "line-opacity": 1.0,
          },
        });
      } catch (error) {
        console.error("Error adding route layer:", error);
        return;
      }

      // Store route info for later removal
      const routeInfo = {
        sourceId,
        layerId,
        coordinates,
      };
      this.routeOnMap.set(id, routeInfo);
      return routeInfo;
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
      this.directions.forEach((direction) => {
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

      // Clear previewsDirections if it exists (declared but not used in current code)
      if (this.previewsDirections) {
        this.previewsDirections.clear();
      }

      // Clear all data structures
      this.markers.clear();
      this.routeOnMap.clear();
      this.directions.clear();

      // Clean up any orphaned DOM elements
      this.cleanupOrphanedDOMElements();

      // Reset bounds
      this.bounds = this.createBounds();

      // Reset active info windows
      this.closeAllInfoWindows();

      // Force re-render of points component - this will trigger orders-point to refetch data
      this.receivePoints = false;
      await this.$nextTick();
      this.receivePoints = true;
    },

    // Method to update map with filter-aware data fetching and marker creation
    async updateMapWithFilters() {
      // Set filtering flag
      this.isFiltering = true;

      // Fetch data
      await this.getData();

      // Clear all existing animations and prepare for new markers
      this.clearAllAnimations();

      // Update driver markers with filter awareness
      const currentDate = new Date().getDate();

      if (new Date(this.date.end).getDate() === currentDate) {
        this.drivers.forEach((item) => {
          // Skip if driver has no valid coordinates
          if (!item.driver.lat || !item.driver.lng) {
            return;
          }

          // Check if driver should be visible based on current filters
          if (!this.matchesCurrentFilters(item.driver)) {
            return;
          }

          const newPosition = {
            lat: item.driver.lat,
            lng: item.driver.lng,
          };
          const icon = iconSelector(item.order?.status, item.driver.bearing);

          const isBlink = item.driver?.isBlink === true;

          // Get or create marker info
          let markerInfo = this.markers.get(item.driver._id);
          const { infoContent, uniqueId, viewOrderId, viewChatId } =
            this.createInfoWindow(item.driver, item.total, item.order);
          if (markerInfo) {
            // Update existing marker - exactly like DriverDirections.vue
            const marker = markerInfo.marker;

            marker.setLngLat([newPosition.lng, newPosition.lat]);
            const icon = iconSelector(item.order?.status, item.driver.bearing);
            marker.getElement().innerHTML = icon;

            // Check if popup was open before updating content
            const wasPopupOpen =
              markerInfo.infoWindow.isOpen && markerInfo.infoWindow.isOpen();
            const wasManuallyOpened = markerInfo.infoWindow.openedByClick;

            markerInfo.infoWindow.setHTML(infoContent);
            // Re-attach the popup to the marker to ensure it works
            marker.setPopup(markerInfo.infoWindow);
            // Force popup to reposition correctly after marker update
            this.forcePopupReposition(markerInfo.infoWindow, marker);

            // If popup was manually opened and is for an in-progress order, keep it open
            // But don't reopen if the order is delivered
            if (
              wasManuallyOpened &&
              wasPopupOpen &&
              item.order &&
              item.order.status &&
              item.order.status.includes("PROGRESS") &&
              !item.order.status.includes("DELIVERED")
            ) {
              // Reopen the popup if it was closed during the update
              setTimeout(() => {
                if (
                  markerInfo.infoWindow &&
                  (!markerInfo.infoWindow.isOpen ||
                    !markerInfo.infoWindow.isOpen())
                ) {
                  markerInfo.infoWindow.addTo(this.map);
                  this.addActiveInfoWindow(markerInfo.infoWindow);
                }
              }, 100);
            }

            markerInfo.isOnline = item.driver.isOnline;
            markerInfo.driver = item.driver; // Update driver data

            // Clear any existing animation
            this.clearMarkerAnimation(markerInfo);

            // Set new animation if delayed
            if (isBlink) {
              this.startSmoothBlinking(markerInfo);
            } else {
              // For Mapbox markers, reset opacity
              if (marker.getElement) {
                const element = marker.getElement();
                if (element) {
                  element.style.opacity = "1";
                }
              }
            }

            // Update visibility based on current settings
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

            // Add event listeners only once for each marker
            this.addMarkerEventListeners(
              markerInfo,
              item,
              uniqueId,
              viewOrderId,
              viewChatId
            );

            // Check if info window should be automatically shown (remaining minutes < 7)
            if (item.order) {
              this.checkAndShowInfoWindow(markerInfo, item.order);
            }
          } else {
            // Create new marker using Mapbox - exactly like DriverDirections.vue
            const marker = this.$mapbox.utils
              .createMarker({
                element: this.createDriverMarkerElement(
                  icon,
                  item.driver.fullName
                ),
              })
              .setLngLat([newPosition.lng, newPosition.lat]);

            const infoWindow = this.createPopup({
              closeOnClick: false,
              closeButton: false,
              className: "custom-popup",
              maxWidth: "350px",
              offset: [0, -20], // Default offset - will be adjusted based on content
              anchor: "bottom", // Position relative to marker
            });

            // Set the HTML content after creation
            if (infoWindow) {
              infoWindow.setHTML(infoContent);
            }

            // Only attach popup if it was created successfully
            if (infoWindow) {
              // Attach the popup to the marker for Mapbox
              marker.setPopup(infoWindow);
            }
            // Create new marker info
            markerInfo = {
              marker,
              infoWindow,
              isOnline: item.driver.isOnline,
              driver: item.driver,
              type: "driver",
              animationFrame: null,
              startTime: null,
            };

            // Set animation if delayed
            if (isBlink) {
              this.startSmoothBlinking(markerInfo);
            } else {
              // For Mapbox markers, reset opacity
              if (marker.getElement) {
                const element = marker.getElement();
                if (element) {
                  element.style.opacity = "1";
                }
              }
            }

            // Store in the map
            this.markers.set(item.driver._id, markerInfo);
          }

          // Add event listeners only once for each marker (BEFORE adding to map)
          this.addMarkerEventListeners(
            markerInfo,
            item,
            uniqueId,
            viewOrderId,
            viewChatId
          );

          // Control initial visibility based on online/offline status and current settings
          if (markerInfo.isOnline) {
            // Online drivers should be visible if showOnlineMarkers is true
            if (this.showOnlineMarkers) {
              markerInfo.marker.addTo(this.map);
            }
          } else {
            // Offline drivers should be visible if showOfflineMarkers is true
            if (this.showOfflineMarkers) {
              markerInfo.marker.addTo(this.map);
            }
          }

          // Check if info window should be automatically shown (remaining minutes < 7)
          if (item.order) {
            this.checkAndShowInfoWindow(markerInfo, item.order);
          }

          // Additional check: Force close popup if order is delivered
          if (
            item.order &&
            item.order.status &&
            item.order.status.includes("DELIVERED")
          ) {
            const driverId = item.driver._id;
            const isPopupOpen = this.isPopupAlreadyOpen(
              markerInfo.infoWindow,
              driverId
            );
            if (isPopupOpen) {
              if (this.safelyClosePopup(markerInfo.infoWindow)) {
                this.removeActiveInfoWindow(markerInfo.infoWindow, driverId);
              }
            }
          }

          // Handle route calculation for in-progress orders with performance optimization
          if (item.order && item.order.lat && item.order.lng) {
            const todayInProgress =
              item.order.status.includes("PROGRESS") &&
              new Date(item.order.updatedAt).getDate() ===
              new Date(this.date?.end).getDate();
            const exist = this.orders.find(
              (order) => order.orderId === item.order.orderId
            );
            if (todayInProgress && exist) {
              // Queue route calculation instead of calling directly
              this.queueRouteCalculation(
                {
                  lat: item.driver.lat,
                  lng: item.driver.lng,
                },
                {
                  lat: item.order.lat,
                  lng: item.order.lng,
                },
                item.driver
              );
            }
          }
        });
      }

      // Update visibility of any remaining markers based on new filters
      this.updateMarkerVisibility();

      // Force clear any orphaned markers that might still be on the map
      this.forceClearOrphanedMarkers();

      // Clean up orphaned DOM elements
      this.cleanupOrphanedDOMElements();

      // Final check: ensure no markers exist that don't match current filters
      this.markers.forEach((markerInfo, markerKey) => {
        if (markerInfo.type === "point") {
          const shouldKeepMarker =
            this.removeFilteredItemsFromMarker(markerInfo);
          if (!shouldKeepMarker) {
            this.removeMarker(markerKey);
          }
        } else {
          const shouldBeVisible = this.shouldMarkerBeVisible(markerInfo);
          if (!shouldBeVisible) {
            this.removeMarker(markerKey);
          }
        }
      });

      // Zoom to filtered results after all markers are processed
      await this.zoomToFilteredResults();

      this.isFiltering = false; // Clear filtering flag
    },

    // Method to clean up orphaned DOM elements from CustomMarkers
    cleanupOrphanedDOMElements() {
      // Find all circular-label-cluster elements that might be orphaned
      const orphanedElements = document.querySelectorAll(
        ".circular-label-cluster"
      );

      orphanedElements.forEach((element, index) => {
        try {
          // Check if this element is actually orphaned (not in our markers collection)
          const isOrphaned = !Array.from(this.markers.values()).some(
            (markerInfo) =>
              markerInfo.customLabelMarker &&
              markerInfo.customLabelMarker.div === element
          );

          if (isOrphaned) {
            element.style.display = "none";
            element.style.visibility = "hidden";
            element.style.opacity = "0";
            element.style.pointerEvents = "none";

            // Try to remove from parent
            if (element.parentNode) {
              element.parentNode.removeChild(element);
            }
          }
        } catch (e) {
          console.warn("Error cleaning up orphaned element:", e);
        }
      });
    },

    // Method to force clear any orphaned markers that might be left on the map
    forceClearOrphanedMarkers() {
      // Get all markers currently on the map
      const mapMarkers = [];
      if (this.map && this.map.markers) {
        // This is a fallback to ensure no markers are left behind
      }

      // Double-check our markers collection
      this.markers.forEach((markerInfo, markerKey) => {
        if (markerInfo.type === "point") {
          const shouldKeepMarker =
            this.removeFilteredItemsFromMarker(markerInfo);
          if (!shouldKeepMarker) {
            this.removeMarker(markerKey);
          }
        } else {
          const shouldBeVisible = this.shouldMarkerBeVisible(markerInfo);
          if (!shouldBeVisible) {
            this.removeMarker(markerKey);
          }
        }
      });
    },

    // Method to check if a marker should be visible based on current filters
    shouldMarkerBeVisible(markerInfo) {
      // If it's a point marker, check if any of its items match current filters
      if (markerInfo.type === "point") {
        const shouldBeVisible = markerInfo.items.some((item) =>
          this.matchesCurrentFilters(item)
        );
        return shouldBeVisible;
      }

      // If it's a driver marker, check if the driver matches current filters
      if (markerInfo.type === "driver" && markerInfo.driver) {
        return this.matchesCurrentFilters(markerInfo.driver);
      }

      return true; // Default to visible if we can't determine
    },

    // Method to check if there are any active filters
    hasActiveFilters() {
      return !!(
        this.driver ||
        this.client ||
        this.orderId ||
        this.city ||
        this.postalCode ||
        this.dateFilter
      );
    },

    // Method to check if an item matches current filters
    matchesCurrentFilters(item) {
      if (!item) {
        return false;
      }

      // Check driver filter
      if (this.driver && this.driver !== "" && this.driver !== null) {
        if (!item.driver || item.driver._id !== this.driver) {
          return false;
        }
      }

      // Check client filter
      if (this.client && this.client !== "" && this.client !== null) {
        if (!item.client || item.client._id !== this.client) {
          return false;
        }
      }

      // Check order ID filter
      if (this.orderId && this.orderId !== "" && this.orderId !== null) {
        if (
          !item.orderId ||
          !item.orderId.toString().includes(this.orderId.toString())
        ) {
          return false;
        }
      }

      // Check city filter
      if (this.city && this.city !== "" && this.city !== null) {
        const itemCity = item?.city;
        if (!itemCity || itemCity.toLowerCase() !== this.city.toLowerCase()) {
          return false;
        }
      }

      // Check postal code filter
      if (
        this.postalCode &&
        this.postalCode !== "" &&
        this.postalCode !== null
      ) {
        const itemPostalCode = item.destination;
        if (
          !itemPostalCode ||
          itemPostalCode.toString() !== this.postalCode.toString()
        ) {
          return false;
        }
      }

      // Check date filter
      if (this.dateFilter && this.dateFilter.start && this.dateFilter.end) {
        const itemDate = new Date(item.createdAt || item.updatedAt);
        const startDate = new Date(this.dateFilter.start);
        const endDate = new Date(this.dateFilter.end);

        if (itemDate < startDate || itemDate > endDate) {
          return false;
        }
      }

      return true;
    },

    // Method to update visibility of all markers based on current filters
    updateMarkerVisibility() {
      const markersToRemove = [];

      this.markers.forEach((markerInfo, markerKey) => {
        // For point markers, check if any items match current filters
        if (markerInfo.type === "point") {
          const shouldKeepMarker =
            this.removeFilteredItemsFromMarker(markerInfo);
          if (!shouldKeepMarker) {
            markersToRemove.push(markerKey);
            return;
          }
        } else {
          // For driver markers, check if driver matches current filters
          const shouldBeVisible = this.shouldMarkerBeVisible(markerInfo);
          if (!shouldBeVisible) {
            markersToRemove.push(markerKey);
            return;
          }
        }

        // Show marker if it should be visible
        if (markerInfo.customLabelMarker) {
          markerInfo.customLabelMarker.show();
        }
        if (markerInfo.marker) {
          markerInfo.marker.addTo(this.map);
        }
      });

      // Remove markers that don't match current filters
      markersToRemove.forEach((markerKey) => {
        this.removeMarker(markerKey);
      });
    },

    // Method to remove a single marker with proper cleanup
    removeMarker(markerKey) {
      const markerData = this.markers.get(markerKey);
      if (!markerData) {
        return;
      }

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
        if (typeof markerData.customLabelMarker.remove === "function") {
          markerData.customLabelMarker.remove();
        }
        // Force remove from map as additional cleanup
        if (typeof markerData.customLabelMarker.remove === "function") {
          markerData.customLabelMarker.remove();
        }
      }

      // Remove from the markers Map
      this.markers.delete(markerKey);
    },

    activeFocus(target) {
      let bounds = this.createBounds();
      let useBounds = false;

      // First, handle destination markers (points)
      this.markers.forEach((markerInfo) => {
        if (markerInfo.type === "point") {
          markerInfo.items.map((item) => {
            let statusCondition = item?.status?.includes(target);

            // For points, use the custom marker position or calculate from items
            let containLocation = null;
            if (
              markerInfo.customLabelMarker &&
              markerInfo.customLabelMarker.position
            ) {
              const position = markerInfo.customLabelMarker.position;
              containLocation = position.lat ? position.lat : null; // lat
            } else if (markerInfo.items && markerInfo.items.length > 0) {
              // Fallback: use the first item's coordinates
              const firstItem = markerInfo.items[0];
              if (
                firstItem.destinationLocation &&
                firstItem.destinationLocation.coordinates
              ) {
                containLocation = firstItem.destinationLocation.coordinates[1]; // lat
              }
            }

            if (containLocation != undefined && statusCondition) {
              if (
                markerInfo.customLabelMarker &&
                markerInfo.customLabelMarker.position
              ) {
                const position = markerInfo.customLabelMarker.position;
                bounds.extend([position.lng, position.lat]); // [lng, lat]
              } else if (markerInfo.items && markerInfo.items.length > 0) {
                const firstItem = markerInfo.items[0];
                if (
                  firstItem.destinationLocation &&
                  firstItem.destinationLocation.coordinates
                ) {
                  bounds.extend([
                    firstItem.destinationLocation.coordinates[0], // lng
                    firstItem.destinationLocation.coordinates[1], // lat
                  ]);
                }
              }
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
            if (markerInfo.marker) {
              const position = markerInfo.marker.getLngLat();
              if (position) {
                bounds.extend([position.lng, position.lat]);
                if (!useBounds) useBounds = true;
              }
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

            if (driverHasOrderWithStatus && markerInfo.marker) {
              const position = markerInfo.marker.getLngLat();
              if (position) {
                bounds.extend([position.lng, position.lat]);
                if (!useBounds) useBounds = true;
              }
            }
          }
        }
      });

      if (useBounds) {
        this.map.fitBounds(bounds, { padding: 200 });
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
              this.map.fitBounds(bounds, { padding: 100 });

              // Set appropriate zoom level
              this.map.setZoom(Math.min(17, this.map.getZoom()));
            } catch (error) {
              console.warn("Error creating postal code polygon:", error);
            }
          } else {
            // If no bounds, just center and zoom
            this.map.setCenter(center);
            this.map.setZoom(15);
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
              this.map.fitBounds(bounds, { padding: 100 });

              // Set appropriate zoom level
              this.map.setZoom(Math.min(17, this.map.getZoom()));
            } catch (error) {
              console.warn("Error creating city polygon:", error);
            }
          } else {
            // If no bounds, just center and zoom
            this.map.setCenter(center);
            this.map.setZoom(12);
          }
        } else {
          console.warn("City geocoding failed: No results found");
        }
      } catch (error) {
        console.warn("Error in city geocoding:", error);
      }
    },
    async getData() {
      if (this.intialLoad) this.mapLoading = true;
      this.intialLoad = false;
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
      } finally {
        if (!this.intialLoad) this.mapLoading = false;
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
    <div class="map-popup ${blinkClass}" style="overflow: visible; box-shadow: none !important;">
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
        <button id="${uniqueId}"
  style="
    position: absolute;
    top: 8px;
    right: 8px;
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
          <a class="map-pop-link-1" id="${viewOrderId}" title="View Order Details">
            <i class="fa-solid fa-up-right-from-square"></i>
          </a>
          ${order
          ? `<a class="text-link-2" title="Chat with Driver" id="${viewChatId}">
            <img src="/images/chat-icon.png" width="18" height="18" alt="Chat" class="object-fit-cover w-100 h-100">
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
    async calculateAndDisplayRoute(origin, destination, driver) {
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

        // Debounce the calculation by 500ms to prevent rapid successive calls
        return new Promise((resolve) => {
          const timeoutId = setTimeout(async () => {
            try {
              await this.performRouteCalculation(
                origin,
                destination,
                driver,
                routeKey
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

    // Queue management for route calculations to prevent overwhelming the system
    queueRouteCalculation(origin, destination, driver) {
      const routeKey = `driver_${driver._id}`;

      // Initialize queue if it doesn't exist
      if (!this.routeCalculationQueue) {
        this.routeCalculationQueue = new Map();
        this.maxConcurrentRoutes = 3; // Limit concurrent route calculations
        this.currentRouteCalculations = 0;
      }

      // Add to queue or update existing entry
      this.routeCalculationQueue.set(routeKey, {
        origin,
        destination,
        driver,
        routeKey,
        timestamp: Date.now(),
      });

      // Process queue
      this.processRouteQueue();
    },

    async processRouteQueue() {
      if (
        !this.routeCalculationQueue ||
        this.routeCalculationQueue.size === 0
      ) {
        return;
      }

      // Don't start new calculations if we're at the limit
      if (this.currentRouteCalculations >= this.maxConcurrentRoutes) {
        return;
      }

      // Get the oldest entry from the queue
      let oldestEntry = null;
      let oldestKey = null;
      let oldestTime = Infinity;

      for (const [key, entry] of this.routeCalculationQueue) {
        if (entry.timestamp < oldestTime) {
          oldestTime = entry.timestamp;
          oldestEntry = entry;
          oldestKey = key;
        }
      }

      if (oldestEntry) {
        // Remove from queue
        this.routeCalculationQueue.delete(oldestKey);

        // Increment counter
        this.currentRouteCalculations++;

        try {
          await this.calculateAndDisplayRoute(
            oldestEntry.origin,
            oldestEntry.destination,
            oldestEntry.driver
          );
        } catch (error) {
          console.error("Error in queued route calculation:", error);
        } finally {
          // Decrement counter
          this.currentRouteCalculations--;

          // Process next item in queue
          setTimeout(() => this.processRouteQueue(), 100);
        }
      }
    },

    async performRouteCalculation(origin, destination, driver, routeKey) {
      try {
        // Performance optimization: Check if we need to recalculate the route
        const existingRoute = this.directions.get(routeKey);
        if (existingRoute && existingRoute.lastCalculated) {
          const timeSinceLastCalculation =
            Date.now() - existingRoute.lastCalculated;
          const distanceFromLastOrigin = this.calculateDistance(
            { lat: origin.lat, lng: origin.lng },
            {
              lat: existingRoute.lastOrigin.lat,
              lng: existingRoute.lastOrigin.lng,
            }
          );

          // Only recalculate if:
          // 1. More than 30 seconds have passed, OR
          // 2. Driver has moved more than 100 meters from last calculation
          if (timeSinceLastCalculation < 3000 && distanceFromLastOrigin < 100) {
            return;
          }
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

          if (this.enableDirections) {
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
          }

          let end;
          let destinationMarkerInfo = this.markers.get(
            `p_${driver.activeDriverOrder?.destinationLocation.coordinates[1]}_${driver.activeDriverOrder.destinationLocation.coordinates[0]}`
          );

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
    clearAllAnimations() {
      this.markers.forEach((markerInfo) => {
        this.clearMarkerAnimation(markerInfo);
      });

      // Also clear any remaining animation frames that might be orphaned
      if (window.requestAnimationFrame) {
        // This is a fallback to ensure no orphaned animations remain
        const markersArray = Array.from(this.markers.values());
        markersArray.forEach((markerInfo) => {
          if (markerInfo.animationFrame) {
            cancelAnimationFrame(markerInfo.animationFrame);
            markerInfo.animationFrame = null;
          }
        });
      }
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
          // Mapbox doesn't have built-in animations like Google Maps
        }
      }
    },

    // Helper method to clear a single marker completely
    clearSingleMarker(markerKey) {
      const markerData = this.markers.get(markerKey);
      if (markerData) {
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
          if (typeof markerData.customLabelMarker.onRemove === "function") {
            markerData.customLabelMarker.onRemove();
          }
          if (typeof markerData.customLabelMarker.remove === "function") {
            markerData.customLabelMarker.remove();
          }
        }

        // Remove from the markers Map
        this.markers.delete(markerKey);
      }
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
    // 🚀 OPTIMIZED: Batch marker updates with change detection
    async updateMap() {
      await this.getData();

      // Skip expensive operations if data hasn't changed significantly
      const hasSignificantChanges = this.detectSignificantChanges();

      if (!hasSignificantChanges) {
        return;
      }

      // Clear all existing animations and prepare for new markers
      this.clearAllAnimations();

      const currentDate = new Date().getDate();

      if (new Date(this.date.end).getDate() === currentDate) {
        // 🚀 NEW: Batch process drivers for better performance
        await this.batchProcessDrivers(this.drivers);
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

    // 🚀 NEW: Process a batch of drivers
    async processDriverBatch(driverBatch) {
      driverBatch.forEach((item) => {
        // Skip if driver has no valid coordinates
        if (!item.driver.lat || !item.driver.lng) {
          console.warn("Driver missing coordinates:", item.driver._id);
          return;
        }

        const newPosition = {
          lat: item.driver.lat,
          lng: item.driver.lng,
        };
        const icon = iconSelector(item.order?.status, item.driver.bearing);
        const isBlink = item.driver?.isBlink === true;

        // Get or create marker info
        let markerInfo = this.markers.get(item.driver._id);
        const { infoContent, uniqueId, viewOrderId, viewChatId } =
          this.createInfoWindow(item.driver, item.total, item.order);
        if (markerInfo) {
          // Update existing marker - exactly like DriverDirections.vue
          const marker = markerInfo.marker;

          marker.setLngLat([newPosition.lng, newPosition.lat]);
          const icon = iconSelector(item.order?.status, item.driver.bearing);
          marker.getElement().innerHTML = icon;
          // Check if popup was open before updating content
          const wasPopupOpen =
            markerInfo.infoWindow.isOpen && markerInfo.infoWindow.isOpen();
          const wasManuallyOpened = markerInfo.infoWindow.openedByClick;

          markerInfo.infoWindow.setHTML(infoContent);
          // Re-attach the popup to the marker to ensure it works
          marker.setPopup(markerInfo.infoWindow);
          // Force popup to reposition correctly after marker update
          this.forcePopupReposition(markerInfo.infoWindow, marker);

          // If popup was manually opened and is for an in-progress order, keep it open
          // But don't reopen if the order is delivered
          if (
            wasManuallyOpened &&
            wasPopupOpen &&
            item.order &&
            item.order.status &&
            item.order.status.includes("PROGRESS") &&
            !item.order.status.includes("DELIVERED")
          ) {
            // Reopen the popup if it was closed during the update
            setTimeout(() => {
              if (
                markerInfo.infoWindow &&
                (!markerInfo.infoWindow.isOpen ||
                  !markerInfo.infoWindow.isOpen())
              ) {
                markerInfo.infoWindow.addTo(this.map);
                this.addActiveInfoWindow(markerInfo.infoWindow);
              }
            }, 100);
          }
          markerInfo.isOnline = item.driver.isOnline;
          markerInfo.driver = item.driver; // Update driver data

          // Clear any existing animation
          this.clearMarkerAnimation(markerInfo);

          // Set new animation if delayed
          if (isBlink) {
            this.startSmoothBlinking(markerInfo);
          } else {
            // For Mapbox markers, reset opacity
            if (marker.getElement) {
              const element = marker.getElement();
              if (element) {
                element.style.opacity = "1";
              }
            }
          }

          // Update visibility based on current settings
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

          // Check if info window should be automatically shown (remaining minutes < 7)
          if (item.order) {
            this.checkAndShowInfoWindow(markerInfo, item.order);
          }
        } else {
          // Create new marker using Mapbox - exactly like DriverDirections.vue
          const marker = this.$mapbox.utils
            .createMarker({
              element: createDriverMarkerElement(icon, item.driver.fullName),
            })
            .setLngLat([newPosition.lng, newPosition.lat]);

          const infoWindow = this.createPopup({
            closeButton: false,
            closeOnClick: false,
            className: "custom-popup",
            maxWidth: "350px",
            offset: [0, -20], // Default offset - will be adjusted based on content
            anchor: "bottom", // Position relative to marker
          });

          // Set the HTML content after creation

          if (infoWindow) {
            infoWindow.setHTML(infoContent);
          }

          // Only attach popup if it was created successfully
          if (infoWindow) {
            marker.setPopup(infoWindow);
          }

          // Create new marker info
          markerInfo = {
            marker,
            infoWindow,
            isOnline: item.driver.isOnline,
            driver: item.driver,
            type: "driver",
            animationFrame: null,
            startTime: null,
          };

          // Set animation if delayed
          if (isBlink) {
            this.startSmoothBlinking(markerInfo);
          } else {
            // For Mapbox markers, reset opacity
            if (marker.getElement) {
              const element = marker.getElement();
              if (element) {
                element.style.opacity = "1";
              }
            }
          }
          // Store in the map
          this.markers.set(item.driver._id, markerInfo);
        }

        // Add event listeners only once for each marker (BEFORE adding to map)
        this.addMarkerEventListeners(
          markerInfo,
          item,
          uniqueId,
          viewOrderId,
          viewChatId
        );

        // Control initial visibility based on online/offline status and current settings
        if (markerInfo.isOnline) {
          // Online drivers should be visible if showOnlineMarkers is true
          if (this.showOnlineMarkers) {
            markerInfo.marker.addTo(this.map);
          }
        } else {
          // Offline drivers should be visible if showOfflineMarkers is true
          if (this.showOfflineMarkers) {
            markerInfo.marker.addTo(this.map);
          }
        }

        // Check if info window should be automatically shown (remaining minutes < 7)
        if (item.order) {
          this.checkAndShowInfoWindow(markerInfo, item.order);
        }

        // Additional check: Force close popup if order is delivered
        if (
          item.order &&
          item.order.status &&
          item.order.status.includes("DELIVERED")
        ) {
          const driverId = item.driver._id;
          const isPopupOpen = this.isPopupAlreadyOpen(
            markerInfo.infoWindow,
            driverId
          );
          if (isPopupOpen) {
            if (this.safelyClosePopup(markerInfo.infoWindow)) {
              this.removeActiveInfoWindow(markerInfo.infoWindow, driverId);
            }
          }
        }

        // Handle route calculation for in-progress orders with performance optimization
        if (item.order && item.order.lat && item.order.lng) {
          const todayInProgress =
            item.order.status.includes("PROGRESS") &&
            new Date(item.order.updatedAt).getDate() ===
            new Date(this.date?.end).getDate();
          const exist = this.orders.find(
            (order) => order.orderId === item.order.orderId
          );
          if (todayInProgress && exist) {
            // Queue route calculation instead of calling directly
            this.queueRouteCalculation(
              {
                lat: item.driver.lat,
                lng: item.driver.lng,
              },
              {
                lat: item.order.lat,
                lng: item.order.lng,
              },
              item.driver
            );
          }
        }
      });
    },

    // Helper method to check if a popup is already open
    isPopupAlreadyOpen(infoWindow, driverId = null) {
      if (driverId) {
        const foundByDriverId = this.activeInfoWindows.some(
          (p) => p.driverId === driverId
        );
        return foundByDriverId;
      }

      const foundByPopup = this.activeInfoWindows.some(
        (p) => p.popup === infoWindow
      );
      return foundByPopup;
    },

    // Helper method to safely close popups (handles Vue reactive objects)
    safelyClosePopup(popup) {
      try {
        if (!popup) {
          console.warn("[safelyClosePopup] Popup is null or undefined");
          return false;
        }

        // Check if popup is already removed from map
        if (popup._map === null || popup._map === undefined) {
          return true;
        }

        if (typeof popup.remove === "function") {
          popup.remove();
          return true;
        } else if (
          popup._popup &&
          typeof popup._popup.remove === "function"
        ) {
          popup._popup.remove();
          return true;
        } else if (popup.$el && popup.$el.remove) {
          popup.$el.remove();
          return true;
        } else {
          console.warn("[safelyClosePopup] No valid close method found for popup:", popup);
          return false;
        }
      } catch (error) {
        return false;
      }
    },

    // Method to handle order status changes and close popups when orders are delivered
    handleOrderStatusChange(markerInfo, order) {
      if (!order || !markerInfo) {
        return;
      }

      const orderId = order.orderId || order._id;
      const currentStatus = order.status;

      // Initialize status tracking if it doesn't exist
      if (!this.orderStatusHistory) {
        this.orderStatusHistory = new Map();
      }

      // Get previous status for this order
      const previousStatus = this.orderStatusHistory.get(orderId);

      // Update status history
      this.orderStatusHistory.set(orderId, currentStatus);

      // Check if status changed from PROGRESS to DELIVERED
      if (
        previousStatus &&
        previousStatus.includes("PROGRESS") &&
        currentStatus.includes("DELIVERED")
      ) {

        // Close ALL popups when any order is delivered
        this.closeAllInfoWindows();

        // Also clear any blinking animation for this specific marker
        this.clearMarkerAnimation(markerInfo);

        // Reset marker opacity
        if (markerInfo.marker && markerInfo.marker.getElement) {
          const element = markerInfo.marker.getElement();
          if (element) {
            element.style.opacity = "1";
          }
        }
      }
    },

    // Method to update popup content for delivered orders
    updatePopupContentForDeliveredOrder(markerInfo, order) {
      if (!markerInfo || !order || !markerInfo.infoWindow) {
        console.warn("[updatePopupContentForDeliveredOrder] Missing required parameters");
        return;
      }

      try {

        // Get the popup element
        const popupElement = markerInfo.infoWindow.getElement();
        if (!popupElement) {
          return;
        }

        // Find the order status text element
        const statusTextElement = popupElement.querySelector('.order-status-text-1');
        if (statusTextElement) {
          // Update the status text to show delivered time
          const deliveredTime = this.formatTime(order.deliveredAt || order.updatedAt);
          statusTextElement.textContent = `Delivered: ${deliveredTime}`;
          statusTextElement.style.color = '#28a745'; // Green color for delivered
          statusTextElement.style.fontWeight = 'bold';
        }

        // Find the progress bar and update it to show 100% completion
        const progressBar = popupElement.querySelector('.progress-bar');
        if (progressBar) {
          progressBar.style.width = '100%';
          progressBar.style.backgroundColor = '#28a745'; // Green for completed
          progressBar.setAttribute('aria-valuenow', '100');
        }

        // Add a visual indicator that the order is delivered
        const progressBarContainer = popupElement.querySelector('.progress');
        if (progressBarContainer) {
          progressBarContainer.style.border = '2px solid #28a745';
          progressBarContainer.style.borderRadius = '4px';
        }

      } catch (error) {
        console.error("[updatePopupContentForDeliveredOrder] Error updating popup content:", error);
      }
    },

    // Method to open a persistent popup that stays open until order is delivered
    openPersistentPopup(driverId, orderId = null) {
      if (!driverId) {
        console.warn("[openPersistentPopup] Driver ID is required");
        return false;
      }

      // Find the marker info for the driver
      const markerInfo = this.markers.get(driverId);
      if (!markerInfo || !markerInfo.marker || !markerInfo.infoWindow) {
        console.warn(`[openPersistentPopup] Marker not found for driver ID: ${driverId}`);
        return false;
      }

      // Check if there's an active order for this driver
      const order = markerInfo.driver?.activeDriverOrder;
      if (!order) {
        console.warn(`[openPersistentPopup] No active order found for driver ID: ${driverId}`);
        return false;
      }

      // If specific order ID is provided, check if it matches
      if (orderId && order._id !== orderId && order.orderId !== orderId) {
        console.warn(`[openPersistentPopup] Order ID mismatch. Expected: ${orderId}, Found: ${order._id || order.orderId}`);
        return false;
      }

      // Don't open popup for delivered orders
      if (order.status && order.status.includes("DELIVERED")) {
        console.warn(`[openPersistentPopup] Cannot open popup for delivered order: ${order.orderId || order._id}`);
        return false;
      }

      try {
        // Mark this popup as persistent
        markerInfo.infoWindow._isPersistent = true;
        markerInfo.infoWindow._persistentOrderId = order._id || order.orderId;

        // Add to active windows with persistent flag
        this.addActiveInfoWindow(markerInfo.infoWindow, driverId);

        // Open the popup
        if (markerInfo.marker.togglePopup) {
          markerInfo.marker.togglePopup();
        } else {
          markerInfo.infoWindow.addTo(this.map);
        }

        console.log(`[openPersistentPopup] Opened persistent popup for driver ${driverId}, order ${order.orderId || order._id}`);
        return true;
      } catch (error) {
        console.error("[openPersistentPopup] Error opening persistent popup:", error);
        return false;
      }
    },

    // Method to close persistent popup when order is delivered
    closePersistentPopupOnDelivery(orderId) {
      if (!orderId) return;

      // Find and close persistent popups for this order
      this.activeInfoWindows.forEach((infoWindow, driverId) => {
        if (infoWindow._isPersistent && infoWindow._persistentOrderId === orderId) {
          console.log(`[closePersistentPopupOnDelivery] Closing persistent popup for delivered order: ${orderId}`);

          // Mark as manually closed to prevent reopening
          infoWindow._manuallyClosed = true;

          // Close the popup
          if (this.safelyClosePopup(infoWindow)) {
            this.removeActiveInfoWindow(infoWindow, driverId);
          }
        }
      });
    },

    // Method to check and automatically show info window for orders with less than 7 minutes remaining
    checkAndShowInfoWindow(markerInfo, order) {
      if (!order || !markerInfo) {
        return;
      }

      // Check for status changes and handle accordingly
      this.handleOrderStatusChange(markerInfo, order);

      // First, check if order is delivered - if so, close all popups
      if (order.status.includes("DELIVERED")) {
        // Close ALL popups when any order is delivered
        this.closeAllInfoWindows();

        // Also close any persistent popups for this specific order
        this.closePersistentPopupOnDelivery(order.orderId || order._id);

        return; // Exit early for delivered orders
      }

      // Check if order is in progress and has remaining minutes
      if (order.status.includes("PROGRESS") && order.deliveryStarted) {
        let remainingMinutes = order.remainingMinutes;

        // If remainingMinutes is invalid, use last known value
        if (
          remainingMinutes === null ||
          remainingMinutes === undefined ||
          remainingMinutes === 0 ||
          isNaN(remainingMinutes)
        ) {
          remainingMinutes = this.lastRemainingMinutesMap[order.orderId] || 0;
          console.warn(`[checkAndShowInfoWindow] Using last known remainingMinutes=${remainingMinutes} for orderId=${order.orderId}`);
        }

        // For in-progress orders, ensure the popup stays open if it was manually opened
        const isAlreadyOpen = this.isPopupAlreadyOpen(
          markerInfo.infoWindow,
          markerInfo.driver?._id
        );

        if (!isAlreadyOpen) {
          if (remainingMinutes < 7 && remainingMinutes > 0) {
            try {
              this.addActiveInfoWindow(markerInfo.infoWindow, markerInfo.driver?._id);
              markerInfo.infoWindow.openedByClick = false;

              if (markerInfo.marker && markerInfo.infoWindow) {
                markerInfo.marker.togglePopup();
              }
            } catch (error) {
              console.error("[checkAndShowInfoWindow] Error auto-showing popup:", error);
              try {
                markerInfo.infoWindow.addTo(this.map);
              } catch (fallbackError) {
                console.error("[checkAndShowInfoWindow] Fallback error auto-showing popup:", fallbackError);
              }
            }
          }
        } else {
          // If popup is already open, check if it should be closed
          if (remainingMinutes >= 7 || remainingMinutes <= 0) {
            if (this.safelyClosePopup(markerInfo.infoWindow)) {
              this.removeActiveInfoWindow(markerInfo.infoWindow);
            }
          }
        }
      }
    },


    // New method to add event listeners cleanly
    addMarkerEventListeners(
      markerInfo,
      item,
      uniqueId,
      viewOrderId,
      viewChatId
    ) {
      const marker = markerInfo.marker;

      // Click event for marker
      const markerElement = marker.getElement();
      if (!markerElement) {
        console.error("No marker element found for driver:", item.driver._id);
        return;
      }

      markerElement.addEventListener("click", (e) => {
        e.stopPropagation();

        // For Mapbox markers with attached popups, the popup should automatically open
        // when the marker is clicked. We just need to ensure it's properly tracked.
        if (markerInfo.infoWindow) {
          // Clear the manually closed flag when popup is manually opened
          if (markerInfo.infoWindow._manuallyClosed) {
            delete markerInfo.infoWindow._manuallyClosed;
          }

          // Check if this info window is already open
          const isAlreadyOpen = this.isPopupAlreadyOpen(
            markerInfo.infoWindow,
            item.driver._id
          );

          if (!isAlreadyOpen) {
            // Add to active windows to track it
            this.addActiveInfoWindow(markerInfo.infoWindow, item.driver._id);
            markerInfo.infoWindow.openedByClick = true;
          }

          // For Mapbox popups attached via setPopup(), they should automatically open
          // when the marker is clicked. If they don't, try to trigger them manually.
          try {
            // Check if popup is already open
            if (
              markerInfo.infoWindow.isOpen &&
              markerInfo.infoWindow.isOpen()
            ) {
              // Popup is already open, nothing to do
              return;
            }

            // Try to trigger the popup by calling togglePopup on the marker
            // This is the proper way to open a popup attached to a marker in Mapbox
            if (marker.togglePopup) {
              marker.togglePopup();
              // Add a small delay to ensure popup is opened, then add to tracking
              setTimeout(() => {
                if (
                  markerInfo.infoWindow.isOpen &&
                  markerInfo.infoWindow.isOpen()
                ) {
                  this.addActiveInfoWindow(
                    markerInfo.infoWindow,
                    item.driver._id
                  );
                }
              }, 100);
            } else {
              // Fallback: try to manually add the popup to the map
              markerInfo.infoWindow.addTo(this.map);
            }
          } catch (error) {
            console.error("Error showing popup:", error);
            // Last resort: try to manually add the popup to the map
            try {
              markerInfo.infoWindow.addTo(this.map);
            } catch (fallbackError) {
              console.error("Fallback error showing popup:", fallbackError);
            }
          }
        } else {
          console.error("No infoWindow found for marker:", item.driver._id);
        }
      });

      // Ensure the marker element is properly set up for clicking
      this.ensureMarkerClickability(markerElement, item.driver._id, item.order);

      // For Mapbox popups, we'll set up the event listeners when the popup is opened
      // Mapbox popups fire 'open' event when they become visible
      markerInfo.infoWindow.on("open", () => {
        // Clear the manually closed flag when popup opens
        if (markerInfo.infoWindow._manuallyClosed) {
          delete markerInfo.infoWindow._manuallyClosed;
        }

        // Small delay to ensure DOM is fully ready
        setTimeout(() => {
          // Find the specific popup container for this marker
          const popupElement = markerInfo.infoWindow.getElement();
          let popupContent = null;

          // For Mapbox popups, the content is directly accessible
          if (popupElement) {
            popupContent = popupElement.querySelector(
              ".mapboxgl-popup-content"
            );
          }

          // Use the unique IDs to find elements within this specific info window
          const viewOrder = popupElement
            ? popupElement.querySelector(`#${viewOrderId}`)
            : null;
          const viewChat = popupElement
            ? popupElement.querySelector(`#${viewChatId}`)
            : null;
          const closeBtn = popupElement
            ? popupElement.querySelector(`#${uniqueId}`)
            : null;

          if (closeBtn) {
            // Remove any existing event listeners to prevent duplicates
            if (closeBtn._closeHandler) {
              closeBtn.removeEventListener("click", closeBtn._closeHandler);
            }
            if (closeBtn._closeMouseDownHandler) {
              closeBtn.removeEventListener(
                "mousedown",
                closeBtn._closeMouseDownHandler
              );
            }

            // Create a new handler function
            closeBtn._closeHandler = (e) => {
              e.preventDefault();
              e.stopPropagation();
              e.stopImmediatePropagation(); // Prevent other event listeners from firing


              const activeOrder = markerInfo.driver.activeDriverOrder;

              // Check condition: status is IN_PROGRESS and remainingMinutes < 7
              if (
                activeOrder &&
                activeOrder?.status?.includes("PROGRESS") &&
                activeOrder?.remainingMinutes < 7
              ) {
                console.log(
                  "Popup cannot be closed because order is in progress and <7 minutes remaining"
                );
                return; // Stop here → do not close
              }


              // Mark the popup as manually closed to prevent auto-reopening
              if (markerInfo.infoWindow && markerInfo.driver.activeDriverOrder.remainingMinutes > 7) {
                markerInfo.infoWindow._manuallyClosed = true;
              }

              if (this.safelyClosePopup(markerInfo.infoWindow)) {
                this.removeActiveInfoWindow(markerInfo.infoWindow);
              }
            };

            // Create mousedown handler
            closeBtn._closeMouseDownHandler = (e) => {
              e.preventDefault();
              e.stopPropagation();
              e.stopImmediatePropagation();
            };

            // Add the event listeners
            closeBtn.addEventListener("click", closeBtn._closeHandler, true); // Use capture phase
            closeBtn.addEventListener(
              "mousedown",
              closeBtn._closeMouseDownHandler,
              true
            );
          }

          if (viewOrder) {
            // Remove any existing event listeners to prevent duplicates
            viewOrder.removeEventListener("click", viewOrder._viewOrderHandler);

            // Create a new handler function
            viewOrder._viewOrderHandler = (e) => {
              e.preventDefault();
              e.stopPropagation();
              const payload = {
                driverChatId: item.driver._id,
                orderId: item?.order?._id,
                orderNumber: item?.order?.orderId,
                lastTotalMinutes:
                  this.lastTotalMinutesMap[item?.order?.orderId],
              };
              this.$emit("openOrder", payload);
            };

            // Add the event listener
            viewOrder.addEventListener("click", viewOrder._viewOrderHandler);
          }

          if (viewChat) {
            // Remove any existing event listeners to prevent duplicates
            viewChat.removeEventListener("click", viewChat._viewChatHandler);

            // Create a new handler function
            viewChat._viewChatHandler = (e) => {
              e.preventDefault();
              e.stopPropagation();
              this.$emit("openChat", item?.order?._id);
            };

            // Add the event listener
            viewChat.addEventListener("click", viewChat._viewChatHandler);
          }

          if (popupElement) {
            // Ensure the popup container allows overflow for the close button
            popupElement.style.overflow = "visible";

            // Also ensure the content container allows overflow
            if (popupContent) {
              popupContent.style.overflow = "visible";
            }

            // Single click handler for popup element
            popupElement.addEventListener("click", (e) => {
              // Don't handle clicks on the close button or its children
              if (
                e.target &&
                (e.target.id === uniqueId || e.target.closest(`#${uniqueId}`))
              ) {
                return;
              }

              // Don't handle clicks on view-order or view-chat buttons
              if (
                e.target &&
                (e.target.id === viewOrderId ||
                  e.target.id === viewChatId ||
                  e.target.closest(`#${viewOrderId}`) ||
                  e.target.closest(`#${viewChatId}`))
              ) {
                return;
              }

              e.stopPropagation();

              // Keep the popup open when clicking inside it
              // For Mapbox, popups are automatically managed when attached to markers
              // No need to manually add them to the map
            });

            // Add a specific handler to prevent event bubbling from this info window
            popupElement.addEventListener("mousedown", (e) => {
              // Don't prevent propagation for close button clicks
              if (
                e.target &&
                (e.target.id === uniqueId || e.target.closest(`#${uniqueId}`))
              ) {
                return;
              }
              e.stopPropagation();
            });

            popupElement.addEventListener("mouseup", (e) => {
              // Don't prevent propagation for close button clicks
              if (
                e.target &&
                (e.target.id === uniqueId || e.target.closest(`#${uniqueId}`))
              ) {
                return;
              }
              e.stopPropagation();
            });
          }
        }, 100);
      });
    },

    // Clean up markers when component is destroyed
    cleanupMarkers() {
      this.markers.forEach((markerInfo) => {
        // Clear any ongoing animations
        this.clearMarkerAnimation(markerInfo);

        if (markerInfo.marker) {
          // Mapbox handles event listener cleanup automatically
          markerInfo.marker.remove();
        }

        if (markerInfo.infoWindow) {
          markerInfo.infoWindow.remove();
        }

        // Clear custom label marker if exists
        if (markerInfo.customLabelMarker) {
          // Properly clean up the CustomMarker by calling onRemove first
          if (typeof markerInfo.customLabelMarker.onRemove === "function") {
            markerInfo.customLabelMarker.onRemove();
          }
          // Then remove from map
          if (typeof markerInfo.customLabelMarker.remove === "function") {
            markerInfo.customLabelMarker.remove();
          }
        }
      });
      this.markers.clear();

      // Clear directions
      this.directions.forEach((direction) => {
        if (direction.marker) {
          direction.marker.remove();
        }
        if (
          direction.drivingPolyline &&
          direction.drivingPolyline.layerId &&
          direction.drivingPolyline.sourceId
        ) {
          this.map.removeLayer(direction.drivingPolyline.layerId);
          this.map.removeSource(direction.drivingPolyline.sourceId);
        }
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
      this.directions.clear();

      // Clear routes
      this.routeOnMap.forEach((route) => {
        if (route && route.layerId && route.sourceId) {
          this.map.removeLayer(route.layerId);
          this.map.removeSource(route.sourceId);
        }
      });
      this.routeOnMap.clear();

      // Clear previewsDirections if it exists
      if (this.previewsDirections) {
        this.previewsDirections.forEach((direction) => {
          if (direction && direction.layerId && direction.sourceId) {
            this.map.removeLayer(direction.layerId);
            this.map.removeSource(direction.sourceId);
          }
        });
        this.previewsDirections.clear();
      }

      // Reset active info windows
      this.closeAllInfoWindows();

      // Clear icon cache
      this.markerIconCache.clear();
    },
    toggleOnlineMarkers(onlineIsActive, triggeredByUser = false) {
      this.showOnlineMarkers = onlineIsActive;
      let bounds = this.createBounds();
      let useBounds = false;

      this.markers.forEach((markerInfo) => {
        // Skip if not a driver marker
        if (markerInfo.type !== "driver") return;

        // Skip if marker doesn't exist
        if (!markerInfo.marker) return;

        const isDriverSpecific =
          this.driver && this.driver !== "" && this.driver !== null;
        const isTargetDriver =
          isDriverSpecific && markerInfo.driver._id === this.driver;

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
          // For all drivers view (default)
          if (onlineIsActive) {
            // Show online markers
            if (markerInfo.isOnline) {
              markerInfo.marker.addTo(this.map);
              const position = markerInfo.marker.getLngLat();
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
          !isNaN(ne.lng) &&
          sw.lat !== ne.lat &&
          sw.lng !== ne.lng
        ) {
          this.map.fitBounds(bounds);
        } else {
          this.map.setCenter([this.center.lng, this.center.lat]);
          this.map.setZoom(this.zoom);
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

    zoomToDriver(selectedDriver) {
      // Find the marker using the driver ID (try both _id and id)
      const driverId = selectedDriver._id || selectedDriver.id;
      const markerInfo = this.markers.get(driverId);

      if (markerInfo && markerInfo.marker) {
        // First ensure the marker is visible
        markerInfo.marker.addTo(this.map);

        // Get the marker position
        const position = markerInfo.marker.getLngLat();
        if (position) {
          // Smoothly zoom to the marker
          this.map.flyTo({
            center: [position.lng, position.lat],
            zoom: 15,
            duration: 1000, // 1 second animation
          });

          // Open the popup if it exists
          if (markerInfo.infoWindow) {
            setTimeout(() => {
              markerInfo.infoWindow.addTo(this.map);
            }, 500); // Wait for flyTo to complete
          }
        }

        // Close the dialog
        this.showDialog = false;
      } else {
        console.warn("Marker not found for driver:", selectedDriver);
        // Fallback: try to zoom to driver coordinates if available
        if (selectedDriver.lat && selectedDriver.lng) {
          this.map.flyTo({
            center: [selectedDriver.lng, selectedDriver.lat],
            zoom: 15,
            duration: 1000,
          });
          this.showDialog = false;
        } else {
          console.error("No coordinates available for driver:", selectedDriver);
        }
      }
    },
    async updateDirectionsOnMap(newVal) {
      const newValue = newVal ? this.map : null;
      this.directions.forEach((direction) => {
        if (direction.marker) {
          if (newValue) {
            direction.marker.addTo(this.map);
          } else {
            direction.marker.remove();
          }
        }
      });
    },
    updateDialogWithFreshData(freshOrders, markerKey = null) {
      // Update dialog data with fresh orders from parent component
      let ordersToUse = freshOrders;

      // If markerKey is provided, filter orders based on that marker's location
      if (markerKey && this.markers.has(markerKey)) {
        const markerData = this.markers.get(markerKey);
        const markerLocation =
          markerData.items[0]?.destinationLocation?.coordinates;

        if (markerLocation) {
          // Find orders that match this marker's location
          const matchingOrders = freshOrders.filter(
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

          // Use matching orders if found, otherwise use all fresh orders
          ordersToUse =
            matchingOrders.length > 0 ? matchingOrders : freshOrders;
        }
      }

      this.dialogData = ordersToUse.sort((a, b) => a.order - b.order);
      if (!this.dialogData || !Array.isArray(this.dialogData)) return;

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
      this.dialogData = list;
    },
    async handleRefreshData(status) {
      this.$emit("refresh-data", status);
    },

    // Method to handle filter changes and update map accordingly
    async handleFilterChange(skipZoom = false) {
      // Clear any existing filter change timeout to prevent multiple rapid changes
      if (this.filterChangeTimeout) {
        clearTimeout(this.filterChangeTimeout);
      }

      // Debounce filter changes to prevent multiple rapid zoom operations
      return new Promise((resolve) => {
        this.filterChangeTimeout = setTimeout(async () => {
          try {
            // Set filtering flag
            this.isFiltering = true;

            // Clear existing markers
            await this.clearMarkersForFilterChange();

            // Fetch fresh data with current filters
            await this.getData();

            // Handle zooming based on filter type
            if (skipZoom || this.city || this.postalCode) {
              // For city and postal code filters, the zoom is handled by their respective watchers
              // We just need to ensure the filtered data is displayed
              await this.updateMapWithFilters();
            } else {
              // For other filters, use the standard zoom logic
              await this.zoomToFilteredResults();
            }

            // Clear filtering flag
            this.isFiltering = false;
            resolve();
          } catch (error) {
            console.error("Error in handleFilterChange:", error);
            this.isFiltering = false;
            resolve();
          }
        }, 300); // 300ms debounce
      });
    },

    // Method to check if any filters are active
    hasActiveFilters() {
      return (
        (this.driver && this.driver !== "" && this.driver !== null) ||
        (this.client && this.client !== "" && this.client !== null) ||
        (this.orderId && this.orderId !== "" && this.orderId !== null) ||
        (this.city && this.city !== "" && this.city !== null) ||
        (this.postalCode &&
          this.postalCode !== "" &&
          this.postalCode !== null) ||
        (this.dateFilter && this.dateFilter.start && this.dateFilter.end)
      );
    },

    // Method to zoom to filtered results based on active filters
    async zoomToFilteredResults() {
      // Wait for markers to be processed
      await this.$nextTick();

      // Add a small delay to ensure all markers are properly rendered
      await new Promise((resolve) => setTimeout(resolve, 500));

      // If no filters are active, reset to default view
      if (!this.hasActiveFilters()) {
        // Only reset to default view if we have data loaded
        if (this.orders && this.orders.length > 0) {
          this.resetToDefaultView();
        } else {
          // If no data loaded yet, just use the default center
          this.map.setCenter([this.center.lng, this.center.lat]);
          this.map.setZoom(this.zoom);
        }
        return;
      }

      // For city and postal code filters, don't zoom here as they handle their own zoom
      if (this.city || this.postalCode) {
        return;
      }

      // Handle driver filter - zoom to the specific driver's location
      if (this.driver && this.driver !== "" && this.driver !== null) {
        const driverData = this.drivers.find(
          (d) => d.driver._id === this.driver
        );
        if (driverData && driverData.driver.lat && driverData.driver.lng) {
          const position = {
            lat: driverData.driver.lat,
            lng: driverData.driver.lng,
          };
          this.map.setCenter([position.lng, position.lat]);
          this.map.setZoom(14);
          return;
        } else {
          console.warn(
            "Driver filter: Driver not found or missing coordinates"
          );
        }
      }

      // For other filters (client, order ID), zoom to all visible markers bounds
      const bounds = this.createBounds();
      let hasValidData = false;

      // Add all visible markers (both orders and drivers) to bounds
      this.markers.forEach((markerInfo, markerKey) => {
        if (
          markerInfo.type === "point" &&
          markerInfo.items &&
          markerInfo.items.length > 0
        ) {
          // For order markers, use the first item's coordinates
          const firstItem = markerInfo.items[0];
          if (
            firstItem.destinationLocation &&
            firstItem.destinationLocation.coordinates &&
            firstItem.destinationLocation.coordinates.length >= 2 &&
            firstItem.destinationLocation.coordinates[0] !== null &&
            firstItem.destinationLocation.coordinates[1] !== null &&
            !isNaN(firstItem.destinationLocation.coordinates[0]) &&
            !isNaN(firstItem.destinationLocation.coordinates[1])
          ) {
            bounds.extend([
              firstItem.destinationLocation.coordinates[0], // longitude
              firstItem.destinationLocation.coordinates[1], // latitude
            ]);
            hasValidData = true;
          }
        } else if (markerInfo.type === "driver" && markerInfo.marker) {
          // For driver markers, use the marker's position
          const position = markerInfo.marker.getLngLat();
          if (position && position.lat && position.lng) {
            bounds.extend([position.lng, position.lat]);
            hasValidData = true;
          }
        }
      });

      // If we have valid data (orders and/or drivers), zoom to them
      if (hasValidData && !bounds.isEmpty()) {
        this.map.fitBounds(bounds, {
          padding: 200,
          maxZoom: 15, // Prevent zooming too far in
        });

        // Add some padding to the bounds for better visibility
        this.map.once("moveend", () => {
          // Ensure we don't zoom too far out
          if (this.map.getZoom() < 10) {
            this.map.setZoom(10);
          }
        });
      } else {
        console.warn("No valid order points found for zooming");
        // Don't zoom to default center if no valid points - keep current view
        // Do not change map center or zoom when no orders are found
      }
    },

    // Method to center map to current view (called by center icon button)
    centerMapToCurrentView() {
      // Collect all visible markers
      const visibleMarkers = [];
      let carCount = 0;
      let pointCount = 0;
      let skippedMarkers = 0;

      // Collect all visible markers first
      this.markers.forEach((markerInfo, markerKey) => {
        // Check if marker exists
        if (!markerInfo.marker) {
          skippedMarkers++;
          return;
        }

        const position = markerInfo.marker.getLngLat();
        if (!position || !position.lat || !position.lng) {
          skippedMarkers++;
          return;
        }

        // For driver markers, check if they should be visible based on online/offline status
        if (markerInfo.type === "driver") {
          const shouldBeVisible =
            (markerInfo.isOnline && this.showOnlineMarkers) ||
            (!markerInfo.isOnline && this.showOfflineMarkers);

          if (shouldBeVisible) {
            // Ensure marker is on map for centering
            if (!markerInfo.marker._map) {
              markerInfo.marker.addTo(this.map);
            }
            visibleMarkers.push({ position, type: "driver", markerInfo });
            carCount++;
          } else {
            skippedMarkers++;
          }
        }
        // For point markers, check if they have items and should be visible
        else if (markerInfo.type === "point") {
          if (markerInfo.items && markerInfo.items.length > 0) {
            // For point markers, we only have custom markers, no default markers
            // The custom marker should already be on the map
            visibleMarkers.push({ position, type: "point", markerInfo });
            pointCount++;
          } else {
            skippedMarkers++;
          }
        }
      });
      // If we have markers, create intelligent bounds
      if (visibleMarkers.length > 0) {
        // Group markers by geographic region (roughly by longitude)
        const indiaMarkers = [];
        const canadaMarkers = [];

        visibleMarkers.forEach((marker) => {
          const lng = marker.position.lng;
          // India is roughly 70-80°E, Canada is roughly 70-80°W
          if (lng > 0) {
            indiaMarkers.push(marker);
          } else {
            canadaMarkers.push(marker);
          }
        });

        // Check if we have markers in both regions
        if (indiaMarkers.length > 0 && canadaMarkers.length > 0) {
          // Create bounds for all markers
          const allBounds = this.createBounds();
          visibleMarkers.forEach((marker) => {
            allBounds.extend([marker.position.lng, marker.position.lat]);
          });

          // Debug: Log the bounds
          const ne = allBounds.getNorthEast();
          const sw = allBounds.getSouthWest();

          // Calculate the span to determine if we need special handling
          const latSpan = ne.lat - sw.lat;
          const lngSpan = ne.lng - sw.lng;

          // If the span is too large (crossing continents), use a different approach
          if (lngSpan > 100) {
            // More than 100 degrees longitude span

            // Calculate center point of all markers
            let centerLat = 0;
            let centerLng = 0;
            visibleMarkers.forEach((marker) => {
              centerLat += marker.position.lat;
              centerLng += marker.position.lng;
            });
            centerLat /= visibleMarkers.length;
            centerLng /= visibleMarkers.length;

            // Set center and use a reasonable zoom level
            this.map.setCenter([centerLng, centerLat]);
            this.map.setZoom(3); // World view zoom level - increased for better visibility
          } else {
            // Normal case - fit bounds
            this.map.fitBounds(allBounds, {
              padding: 200,
              maxZoom: 15, // Prevent zooming too far in
            });
          }
        } else {
          // Only one region has markers, use improved bounds fitting
          const targetMarkers =
            indiaMarkers.length > 0 ? indiaMarkers : canadaMarkers;
          const regionName = indiaMarkers.length > 0 ? "India" : "Canada";

          // Create bounds for the selected region
          const bounds = this.createBounds();
          targetMarkers.forEach((marker) => {
            bounds.extend([marker.position.lng, marker.position.lat]);
          });

          // Debug: Log the bounds
          const ne = bounds.getNorthEast();
          const sw = bounds.getSouthWest();

          // Calculate bounds span to determine if we need special handling
          const latSpan = ne.lat - sw.lat;
          const lngSpan = ne.lng - sw.lng;

          // Always use bounds fitting for consistent behavior
          this.map.fitBounds(bounds, {
            padding: 200,
            maxZoom: 15, // Prevent zooming too far in
          });
        }

        // Add listener to ensure reasonable zoom levels after bounds are set
        this.map.once("moveend", () => {
          const currentZoom = this.map.getZoom();

          // Ensure we don't zoom too far out (too many markers spread out)
          if (currentZoom < 3) {
            this.map.setZoom(3);
          }
          // Ensure we don't zoom too far in (markers too close together)
          if (currentZoom > 15) {
            this.map.setZoom(15);
          }
        });

        // Update notification based on the approach used
        if (indiaMarkers.length > 0 && canadaMarkers.length > 0) {
          // Recalculate bounds for notification
          const allBounds = this.createBounds();
          visibleMarkers.forEach((marker) => {
            allBounds.extend([marker.position.lng, marker.position.lat]);
          });
          const ne = allBounds.getNorthEast();
          const sw = allBounds.getSouthWest();
          const latSpan = ne.lat - sw.lat;
          const lngSpan = ne.lng - sw.lng;

          if (lngSpan > 100) {
            this.$root.Notification.success(
              `Map centered to show all ${visibleMarkers.length} markers in world view`
            );
          } else {
            this.$root.Notification.success(
              `Map centered to show all ${visibleMarkers.length} markers`
            );
          }
        } else {
          const regionName = indiaMarkers.length > 0 ? "India" : "Canada";
          const targetMarkers =
            indiaMarkers.length > 0 ? indiaMarkers : canadaMarkers;
          this.$root.Notification.success(
            `Map centered to show ${targetMarkers.length} markers in ${regionName} region`
          );
        }
      } else {
        // If no markers, use default center
        this.map.setCenter(this.center);
        this.map.setZoom(9);
        this.$root.Notification.info("No visible markers to center on");
      }
    },

    // Method to clear active filters
    clearActiveFilters() {
      // Clear any active filters by emitting events to parent component
      if (this.driver) {
        this.$emit("update:driver", "");
      }
      if (this.client) {
        this.$emit("update:client", "");
      }
      if (this.orderId) {
        this.$emit("update:orderId", null);
      }
      if (this.city) {
        this.$emit("update:city", "");
      }
      if (this.postalCode) {
        this.$emit("update:postalCode", "");
      }
      if (this.dateFilter) {
        this.$emit("update:dateFilter", "");
      }
    },

    // Method to reset map to default view when no filters are active
    resetToDefaultView() {
      // Create bounds for all visible markers (orders and drivers)
      const bounds = this.createBounds();
      let hasData = false;

      // Add all visible markers to bounds
      this.markers.forEach((markerInfo, markerKey) => {
        if (
          markerInfo.type === "point" &&
          markerInfo.items &&
          markerInfo.items.length > 0
        ) {
          // For order markers, use the first item's coordinates
          const firstItem = markerInfo.items[0];
          if (
            firstItem.destinationLocation &&
            firstItem.destinationLocation.coordinates &&
            firstItem.destinationLocation.coordinates.length >= 2 &&
            firstItem.destinationLocation.coordinates[0] !== null &&
            firstItem.destinationLocation.coordinates[1] !== null &&
            !isNaN(firstItem.destinationLocation.coordinates[0]) &&
            !isNaN(firstItem.destinationLocation.coordinates[1])
          ) {
            bounds.extend([
              firstItem.destinationLocation.coordinates[0], // longitude
              firstItem.destinationLocation.coordinates[1], // latitude
            ]);
            hasData = true;
          }
        } else if (markerInfo.type === "driver" && markerInfo.marker) {
          // For driver markers, use the marker's position
          const position = markerInfo.marker.getLngLat();
          if (position && position.lat && position.lng) {
            bounds.extend([position.lng, position.lat]);
            hasData = true;
          }
        }
      });

      // If we have valid data, fit bounds; otherwise use default center
      if (hasData && !bounds.isEmpty()) {
        // Calculate bounds span to determine appropriate zoom strategy
        const ne = bounds.getNorthEast();
        const sw = bounds.getSouthWest();
        const latSpan = ne.lat - sw.lat;
        const lngSpan = ne.lng - sw.lng;

        // Always use bounds fitting for consistent behavior
        this.map.fitBounds(bounds, {
          padding: 200,
          maxZoom: 15, // Prevent zooming too far in for default view
        });
      } else {
        // Use default center and zoom - ensure we're using the correct coordinates
        this.map.setCenter([this.center.lng, this.center.lat]);
        this.map.setZoom(this.zoom);
      }
    },
  },
};
</script>

<style>
/* Simple smooth blinking animation for info windows with less than 7 minutes remaining */
@keyframes blink {
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.1;
  }

  100% {
    opacity: 1;
  }
}

.blinking-info-window {
  animation: blink 1.5s ease-in-out infinite;
  /* Ensure the entire infowindow including background blinks together */
}

/* Ensure info window close button is always visible and properly styled */
[id^="close-info-window-"],
#close-info-window {
  position: absolute !important;
  top: -10px !important;
  right: -10px !important;
  width: 24px !important;
  height: 24px !important;
  background: #ffffff !important;
  border: 1px solid #e0e0e0 !important;
  border-radius: 50% !important;
  font-size: 14px !important;
  font-weight: bold !important;
  cursor: pointer !important;
  z-index: 20 !important;
  line-height: 1 !important;
  text-align: center !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  color: #666 !important;
  transition: all 0.2s ease !important;
  box-shadow: none !important;
}

[id^="close-info-window-"]:hover,
#close-info-window:hover {
  background: #f8f9fa !important;
  border-color: #adb5bd !important;
  color: #495057 !important;
  transform: scale(1.05) !important;
}

/* Ensure Google Maps info window containers allow overflow */
.gm-style-iw {
  overflow: visible !important;
  padding: 2rem !important;
  box-shadow: none !important;
}

.gm-style-iw-d {
  overflow: visible !important;
  padding: 0 !important;
}

.gm-style-iw-c {
  overflow: visible !important;
  box-shadow: none !important;
  padding: 0 !important;
}

/* Remove any Google Maps default yellow shadows or borders */
.gm-style-iw,
.gm-style-iw-c,
.gm-style-iw-d,
.gm-style-iw-t {
  box-shadow: none !important;
  border: none !important;
  background: white !important;
}

/* Remove any yellow tint from Google Maps elements */
.gm-style-iw *,
.gm-style-iw-c *,
.gm-style-iw-d * {
  box-shadow: none !important;
  border-color: transparent !important;
}

/* Center Icon Button Styling */
.center-icon-btn {
  position: relative !important;
  z-index: 1000 !important;
  background: white !important;
  border: 1px solid #e0e0e0 !important;
  transition: all 0.2s ease !important;
}

.center-icon-btn:hover {
  background: #f8f9fa !important;
  border-color: #007bff !important;
  transform: scale(1.05) !important;
}

.center-icon-btn:active {
  transform: scale(0.95) !important;
}

/* Ensure the center icon is properly positioned in the map controls area */
.map-holder-1-info-holder-2 .center-icon-btn {
  margin-bottom: 8px !important;
  width: 32px !important;
  height: 32px !important;
}
</style>
