<template>
  <div class="col-12 mb-4">
    <div v-if="mapLoading">
      <v-progress-linear
        indeterminate
        height="10"
        class="rounded-xl"
      ></v-progress-linear>
    </div>
    <div class="card rounded-4 overflow-hidden">
      <div id="map-holder-1" class="map-holder-1 position-relative">
        <div id="map" class="dmap-1 w-100"></div>
        <orders-point
          v-if="receivePoints"
          :id="id"
          :orderId="orderId"
          :client="client"
          :defaultQuery="dateFilter"
          :driver="driver"
          :postalCode="postalCode"
          :city="city"
          @points="afterReceiveNewPoints"
          @complete="afterCompleteDrawMarkersInMap"
        />
        <map-header
          :driversList="driversList"
          :lastTotalMinutesMap="lastTotalMinutesMap"
          :orders="orders"
          :total="total"
          @update="activeFocus"
          @open-map="showRouteOnMap"
          @refresh-data="handleRefreshData"
        />
        <div class="map-holder-1-info-holder-2">
          <!-- Center Icon Button -->
          <v-btn
            v-if="map"
            icon
            class="center-icon-btn grey--text mb-2"
            @click="centerMapToCurrentView"
            title="Center map to all car and delivery markers"
            elevation="2"
            color="white"
          >
            <v-icon>{{ mdiCrosshairsGps }}</v-icon>
          </v-btn>

          <toggle-online-markers
            v-if="showDriver"
            :total="onlineTotal || 0"
            @toggle="toggleOnlineMarkers"
            :key="renderMarkerControllers + 'onm'"
          />
          <toggle-offline-markers
            v-if="showDriver"
            @toggle="toggleOfflineMarkers"
            :total="offlineTotal || 0"
            :key="renderMarkerControllers + 'ofm'"
          />
          <DialogBox
            v-model="showDialog"
            :title="dialogTitle"
            :data="driverOnlineOfflineList"
            :keys="{ idKey: 'id', firstKey: 'fullName', secondKey: 'phone' }"
            @select="zoomToDriver"
          />
          <!-- <search-address-on-map v-if="geocoder" :geocoder="geocoder" @update="afterSearchAddress" /> -->
          <v-card
            class="d-flex white align-start justify-center flex-column pa-1 rounded-xl pt-2 mb-1"
            outlined
            flat
            max-width="200"
          >
            <!-- <div class="d-flex align-center justify-center">
              <v-select v-model="updateMarkerEachTime" :items="[
                {
                  title: 'Live',
                  value: 3 * 1000,
                },
                {
                  title: 'Normal',
                  value: 5 * 1000,
                },
                {
                  title: '1 minute',
                  value: 60 * 1000,
                },
                {
                  title: 'cool polling',
                  value: 2 * 60 * 1000,
                },
              ]" :menu-props="{
                nudgeBottom: 50 + 'px',
                zIndex: 999,
                rounded: 'xl',
              }" item-text="title" item-value="value" outlined label="Update Map Timer" class="rounded-xl mt-2" dense
                hide-details />
              <v-btn icon outlined class="mx-1 my-0 py-0 rounded-xl" large @click="interrupt">
                <v-icon v-if="!getInterval">{{ mdiPlay }}</v-icon>
                <v-icon color="success" v-else>{{ mdiStop }}</v-icon>
              </v-btn> 
            </div> -->
            <v-checkbox
              v-model="enableDirections"
              hide-details
              class="rounded-xl"
              background-color="white"
              label="Directions"
              :on-icon="mdiCheck"
              :off-icon="mdiCircleOutline"
            />
            <v-checkbox
              v-model="enableTrafficLayer"
              hide-details
              class="rounded-xl"
              background-color="white"
              label="Traffic"
              :on-icon="mdiCheck"
              :off-icon="mdiCircleOutline"
            />
          </v-card>
        </div>
      </div>
      <OrderInformation
        v-if="orderInfo !== null && orderInfo?._id && orderInfo?.orderId"
        :key="orderInfo?._id"
        :useSingleDrawer="true"
        :driverId="orderInfo?.driver?._id"
        :lastTotalMinutes="lastTotalMinutesMap[orderInfo.orderId]"
        :id="orderInfo?._id"
        :text="orderInfo.orderId"
        @close="clearOrderInfo"
        :driversList="driversList"
        @open-chat="OpenExternalChat"
      />

      <ExternalChat
        v-model="showExternalChat"
        :orderId="currentChatOrderId"
        :driverName="currentChatDriverName"
      />
    </div>
    <v-dialog
      v-model="dialog"
      max-width="1200"
      persistent
      @click:outside="closeDialog"
      @keydown.esc="closeDialog"
    >
      <v-card>
        <div class="d-flex align-center justify-space-between">
          <v-card-title
            >Destination Info ({{ dialogData?.length }})</v-card-title
          >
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
                <nuxt-link
                  :to="`/orders/details/${item._id}`"
                  class="text-black fw-semibold text-decoration-underline"
                  >#{{ item.orderId }}</nuxt-link
                >
              </td>
              <td class="fw-medium text-no-wrap">
                {{ calculateDeliveryTime(item) || "-" }}
              </td>
              <td class="fw-medium text-no-wrap">
                <nuxt-link
                  :to="`/staffs/drivers/details/${item.driver._id}`"
                  class="text-black fw-semibold text-decoration-underline"
                  >{{ item.driver.fullName }}</nuxt-link
                >
              </td>
              <td class="fw-medium text-no-wrap">{{ item.ETADuration }}</td>
              <td class="fw-medium text-no-wrap">
                {{ formatTime(item.expectedDeliveryTime) }}
              </td>
              <td class="fw-medium text-no-wrap" v-if="isDelayed(item)">
                {{ formatDelay(item, orders) }}
              </td>
              <td class="fw-medium text-no-wrap" v-else>-</td>
              <td class="fw-medium text-no-wrap">{{ item.destination }}</td>
              <td class="!w-fit">
                <span
                  v-if="item.status !== 'RESCHEDULE_REQUEST'"
                  :class="{
                    'badge badge-red-1': item.status?.includes('CANCELLED'),
                    'badge badge-purple-1':
                      item.status?.includes('RESCHEDULE_REQUEST'),
                    'badge badge-yellow-1': item.status?.includes('PROGRESS'),
                    'badge badge-green-1': item.status?.includes('DELIVERED'),
                    'badge badge-blue-1':
                      item.status?.includes('PENDING') ||
                      item.status?.includes('RESCHEDULED'),
                  }"
                >
                  {{ item.status?.replaceAll("_", " ") }}</span
                >
                <v-tooltip v-if="item.status === 'RESCHEDULE_REQUEST'" top>
                  <template v-slot:activator="{ on, attrs }">
                    <span
                      style="max-width: 100%"
                      v-bind="attrs"
                      v-on="on"
                      :class="{
                        'badge badge-purple-1':
                          item.status?.includes('RESCHEDULE_REQUEST'),
                      }"
                      >{{ item?.status?.replaceAll("_", " ") }}
                    </span>
                  </template>
                  <span class="d-inline-block text-truncate">
                    {{ item?.rescheduleReason }}
                  </span>
                </v-tooltip>
              </td>
              <td class="pa-1">
                <v-btn
                  icon
                  style="cursor: pointer"
                  v-if="item.status !== 'RESCHEDULE_REQUEST'"
                  @click="showOrderInfo(item)"
                >
                  <i class="fa-solid fa-up-right-from-square"></i>
                </v-btn>
                <nuxt-link
                  v-else
                  to="/orders/rescheduling-requests"
                  class="text-black"
                  style="cursor: pointer"
                  ><i class="fa-solid fa-up-right-from-square"></i
                ></nuxt-link>
              </td>
              <td class="fw-medium text-no-wrap">
                <v-btn
                  v-if="!item._isShowingRoute"
                  small
                  @click="showRouteOnMap(item)"
                  color="primary"
                  >View Route</v-btn
                >
                <v-btn
                  v-else
                  small
                  @click="removeRouteFromMap(item)"
                  color="error"
                  >Clear Route</v-btn
                >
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
  CustomMarker,
  formatDelay,
  formatTime,
  getMarkerIconByStatus,
  getPriority,
  getStatusColor,
  iconSelector,
  isDelayed,
  redColor,
} from "~/utils/utils";
import OrderInformation from "./OrderInformation.vue";
import ExternalChat from "./ExternalChat.vue";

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
      default: () => {},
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
      map: undefined,
      mapLoading: false,
      center: { lat: 23.0225, lng: 72.5714 }, // Default center (Ahmedabad, India)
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
  },
  mounted() {
    this.loadGoogleMaps();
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

    // Clear map click listener
    if (this._mapClickListener) {
      google.maps.event.removeListener(this._mapClickListener);
      this._mapClickListener = null;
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
          this.cityPolygon.setMap(null);
          this.cityPolygon = null;
        }
        if (newVal && newVal?.length) {
          // Draw city area and let it handle the zoom
          this.drawCityArea(newVal);
          // Then handle filter change for data filtering (without zooming)
          await this.handleFilterChange();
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
          this.postalCodePolygon.setMap(null);
          this.postalCodePolygon = null;
        }
        if (newVal && newVal?.length) {
          // Draw postal code area and let it handle the zoom
          this.drawPostalCodeArea(newVal);
          // Then handle filter change for data filtering (without zooming)
          await this.handleFilterChange();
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
        console.log("Order ID filter changed:", { oldVal, newVal });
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
          console.log("Filters changed:", newFilters);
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
          this.trafficLayer = new google.maps.TrafficLayer();
          this.trafficLayer.setMap(this.map);
        } else this.trafficLayer.setMap(this.map);
      } else if (this.trafficLayer) {
        this.trafficLayer.setMap(null);
      }
    },
  },
  methods: {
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
          item._directionsRenderer.setMap(null);
        }
        if (item._actualPathRenderer) {
          item._actualPathRenderer.setMap(null);
        }
        // Clear any existing origin marker for this item
        if (item._originMarker) {
          item._originMarker.setMap(null);
        }

        // Add origin marker if order status includes "DELIVERED"
        if (item.status && item.status.includes("DELIVERED")) {
          const originMarker = new google.maps.Marker({
            position: origin,
            map: this.map,
            title: "Driver Origin",
            icon: "/images/driver-online.png",
            zIndex: 1001,
            clickable: false, // Prevent interference with map clicks
          });

          // Store the marker reference on the item
          this.$set(item, "_originMarker", originMarker);
        } else {
        }

        // Check if we have driver point history
        const hasDriverHistory = driverPoints.length > 1;

        if (hasDriverHistory) {
          // Only show actual path when driver history exists
          const actualPath = new google.maps.Polyline({
            path: driverPoints.map((p) => ({ lat: p.lat, lng: p.lng })),
            geodesic: true,
            strokeColor: getStatusColor(item.status), // green for actual path
            strokeOpacity: 0.8,
            strokeWeight: 4,
            zIndex: 1000,
            clickable: false, // Prevent interference with map clicks
          });
          actualPath.setMap(this.map);
          this.$set(item, "_actualPathRenderer", actualPath);

          // Add walking paths for better visualization
          const firstPoint = driverPoints[0];
          const lastPoint = driverPoints[driverPoints.length - 1];

          // Walking path from origin to first driver point (if they're different)
          const distanceFromOrigin = this.calculateDistance(
            new google.maps.LatLng(origin.lat, origin.lng),
            new google.maps.LatLng(firstPoint.lat, firstPoint.lng)
          );

          if (distanceFromOrigin > 10) {
            // Only show if distance is more than 10 meters
            const originWalkPath = new google.maps.Polyline({
              path: [
                { lat: origin.lat, lng: origin.lng },
                { lat: firstPoint.lat, lng: firstPoint.lng },
              ],
              geodesic: true,
              strokeOpacity: 0,
              strokeWeight: 4,
              icons: [
                {
                  icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 3,
                    fillColor: getStatusColor(item.status),
                    fillOpacity: 1,
                    strokeColor: getStatusColor(item.status),
                    strokeWeight: 1,
                  },
                  offset: "0",
                  repeat: "10px",
                },
              ],
              zIndex: 999,
              clickable: false,
            });
            originWalkPath.setMap(this.map);
            this.$set(item, "_originWalkPath", originWalkPath);
          }

          // Walking path from last driver point to destination (if they're different)
          const distanceToDest = this.calculateDistance(
            new google.maps.LatLng(lastPoint.lat, lastPoint.lng),
            new google.maps.LatLng(destination.lat, destination.lng)
          );

          if (distanceToDest > 10) {
            // Only show if distance is more than 10 meters
            const destWalkPath = new google.maps.Polyline({
              path: [
                { lat: lastPoint.lat, lng: lastPoint.lng },
                { lat: destination.lat, lng: destination.lng },
              ],
              geodesic: true,
              strokeOpacity: 0,
              strokeWeight: 4,
              icons: [
                {
                  icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 3,
                    fillColor: getStatusColor(item.status),
                    fillOpacity: 1,
                    strokeColor: getStatusColor(item.status),
                    strokeWeight: 1,
                  },
                  offset: "0",
                  repeat: "10px",
                },
              ],
              zIndex: 999,
              clickable: false,
            });
            destWalkPath.setMap(this.map);
            this.$set(item, "_destWalkPath", destWalkPath);
          }

          // Fit bounds to show actual path
          const bounds = new google.maps.LatLngBounds();

          // Include all driver points in bounds
          driverPoints.forEach((point) => {
            bounds.extend(new google.maps.LatLng(point.lat, point.lng));
          });

          // Also include destination and origin
          bounds.extend(destination);
          bounds.extend(origin);

          this.map.fitBounds(bounds);
        } else {
          // Show planned route only when no driver history exists
          const directionsRenderer = new google.maps.DirectionsRenderer({
            map: this.map,
            suppressMarkers: true,
            polylineOptions: {
              strokeColor: getStatusColor(item.status), // app Blue for planned route
              strokeOpacity: 1.0,
              strokeWeight: 5,
              zIndex: 999,
              clickable: false, // Prevent interference with map clicks
            },
          });

          // Calculate and display route
          const response = await new Promise((resolve, reject) => {
            this.directionsService.route(
              {
                origin: origin,
                destination: destination,
                travelMode: google.maps.TravelMode.DRIVING,
              },
              (result, status) => {
                if (status === "OK") resolve(result);
                else reject(status);
              }
            );
          });

          // Display the route
          directionsRenderer.setDirections(response);

          // Add walking paths for planned route visualization
          const route = response.routes[0];
          if (route && route.overview_path && route.overview_path.length > 0) {
            const firstPoint = route.overview_path[0];
            const lastPoint =
              route.overview_path[route.overview_path.length - 1];

            // Walking path from origin to first route point (if they're different)
            const distanceFromOrigin = this.calculateDistance(
              new google.maps.LatLng(origin.lat, origin.lng),
              firstPoint
            );

            if (distanceFromOrigin > 10) {
              // Only show if distance is more than 10 meters
              const originWalkPath = new google.maps.Polyline({
                path: [
                  { lat: origin.lat, lng: origin.lng },
                  { lat: firstPoint.lat(), lng: firstPoint.lng() },
                ],
                geodesic: true,
                strokeOpacity: 0,
                strokeWeight: 4,
                icons: [
                  {
                    icon: {
                      path: google.maps.SymbolPath.CIRCLE,
                      scale: 3,
                      fillColor: getStatusColor(item.status),
                      fillOpacity: 1,
                      strokeColor: getStatusColor(item.status),
                      strokeWeight: 1,
                    },
                    offset: "0",
                    repeat: "10px",
                  },
                ],
                zIndex: 999,
                clickable: false,
              });
              originWalkPath.setMap(this.map);
              this.$set(item, "_originWalkPath", originWalkPath);
            }

            // Walking path from last route point to destination (if they're different)
            const distanceToDest = this.calculateDistance(
              lastPoint,
              new google.maps.LatLng(destination.lat, destination.lng)
            );

            if (distanceToDest > 10) {
              // Only show if distance is more than 10 meters
              const destWalkPath = new google.maps.Polyline({
                path: [
                  { lat: lastPoint.lat(), lng: lastPoint.lng() },
                  { lat: destination.lat, lng: destination.lng },
                ],
                geodesic: true,
                strokeOpacity: 0,
                strokeWeight: 4,
                icons: [
                  {
                    icon: {
                      path: google.maps.SymbolPath.CIRCLE,
                      scale: 3,
                      fillColor: getStatusColor(item.status),
                      fillOpacity: 1,
                      strokeColor: getStatusColor(item.status),
                      strokeWeight: 1,
                    },
                    offset: "0",
                    repeat: "10px",
                  },
                ],
                zIndex: 999,
                clickable: false,
              });
              destWalkPath.setMap(this.map);
              this.$set(item, "_destWalkPath", destWalkPath);
            }
          }

          // Fit bounds to show planned route
          const bounds = new google.maps.LatLngBounds();
          bounds.extend(origin);
          bounds.extend(destination);

          this.map.fitBounds(bounds);

          // Store the renderer reference on the item
          this.$set(item, "_directionsRenderer", directionsRenderer);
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
        // Clear event listeners before removing
        google.maps.event.clearInstanceListeners(item._directionsRenderer);
        item._directionsRenderer.setMap(null);
        this.$delete(item, "_directionsRenderer");
      }
      if (item._actualPathRenderer) {
        // Clear event listeners before removing
        google.maps.event.clearInstanceListeners(item._actualPathRenderer);
        item._actualPathRenderer.setMap(null);
        this.$delete(item, "_actualPathRenderer");
      }
      if (item._originWalkPath) {
        // Clear event listeners before removing
        google.maps.event.clearInstanceListeners(item._originWalkPath);
        item._originWalkPath.setMap(null);
        this.$delete(item, "_originWalkPath");
      }
      if (item._destWalkPath) {
        // Clear event listeners before removing
        google.maps.event.clearInstanceListeners(item._destWalkPath);
        item._destWalkPath.setMap(null);
        this.$delete(item, "_destWalkPath");
      }
      if (item._originMarker) {
        // Clear event listeners before removing
        google.maps.event.clearInstanceListeners(item._originMarker);
        item._originMarker.setMap(null);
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
      if (this._mapClickListener) {
        google.maps.event.removeListener(this._mapClickListener);
      }

      // Add a map click listener for debugging to understand what's happening
      this._mapClickListener = google.maps.event.addListener(
        this.map,
        "click",
        (e) => {
          // Don't close info windows on map click - let them stay open
          // Info windows will only close when their specific close button is clicked
        }
      );
    },

    // Method to close all open info windows
    closeAllInfoWindows() {
      this.activeInfoWindows.forEach((infoWindow) => {
        if (infoWindow && infoWindow.close) {
          infoWindow.close();
        }
      });
      this.activeInfoWindows = [];
    },

    // Method to add an info window to the active list
    addActiveInfoWindow(infoWindow) {
      if (!this.activeInfoWindows.includes(infoWindow)) {
        // Optional: Limit the number of open info windows (e.g., max 5)
        const maxInfoWindows = 5;
        if (this.activeInfoWindows.length >= maxInfoWindows) {
          // Close the oldest info window
          const oldestInfoWindow = this.activeInfoWindows.shift();
          if (oldestInfoWindow && oldestInfoWindow.close) {
            oldestInfoWindow.close();
          }
        }

        this.activeInfoWindows.push(infoWindow);
        // Add close event listener
        this.addInfoWindowCloseListener(infoWindow);

        // Ensure the info window is properly positioned and doesn't interfere with others
        setTimeout(() => {
          if (infoWindow && infoWindow.getMap()) {
            // Force a small position adjustment to ensure proper rendering
            const currentPosition = infoWindow.getPosition();
            if (currentPosition) {
              infoWindow.setPosition(currentPosition);
            }
          }
        }, 50);
      }
    },

    // Method to remove an info window from the active list
    removeActiveInfoWindow(infoWindow) {
      const index = this.activeInfoWindows.indexOf(infoWindow);
      if (index > -1) {
        this.activeInfoWindows.splice(index, 1);
      }
    },

    // Method to add close event listener to an info window
    addInfoWindowCloseListener(infoWindow) {
      google.maps.event.addListener(infoWindow, "closeclick", () => {
        this.removeActiveInfoWindow(infoWindow);
      });

      // Also listen for the close event to ensure proper cleanup
      google.maps.event.addListener(infoWindow, "close", () => {
        this.removeActiveInfoWindow(infoWindow);
      });
    },

    // Method to get count of open info windows (for debugging)
    getOpenInfoWindowsCount() {
      return this.activeInfoWindows.length;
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

    // 🚀 NEW: Handle real-time driver updates
    handleDriverUpdate(driverId, updates) {
      const marker = this.markers.get(driverId);
      if (!marker) {
        return;
      }

      // Apply immediate updates to marker
      if (updates.location) {
        const newPosition = new google.maps.LatLng(
          updates.location.lat,
          updates.location.lng
        );
        marker.marker.setPosition(newPosition);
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
            marker.marker.setMap(this.map);
          } else {
            marker.marker.setMap(null);
          }
        } else {
          if (this.showOfflineMarkers) {
            marker.marker.setMap(this.map);
          } else {
            marker.marker.setMap(null);
          }
        }
      }

      if (updates.bearing !== undefined) {
        marker.driver.bearing = updates.bearing;
        // Update marker icon with new bearing
        const icon = iconSelector(
          marker.driver.activeDriverOrder?.status,
          updates.bearing
        );
        const iconUrl =
          "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(icon);
        marker.marker.setIcon({
          url: iconUrl,
          scaledSize: new google.maps.Size(50, 50),
          anchor: new google.maps.Point(25, 25),
          zIndex: 1000,
        });
      }

      if (updates.orderStatus) {
        marker.driver.activeDriverOrder = marker.driver.activeDriverOrder || {};
        marker.driver.activeDriverOrder.status = updates.orderStatus;

        // Update info window content
        const { infoContent } = this.createInfoWindow(
          marker.driver,
          marker.driver.total,
          marker.driver.activeDriverOrder
        );
        marker.infoWindow.setContent(infoContent);
      }

      if (updates.remainingMinutes !== undefined) {
        marker.driver.activeDriverOrder = marker.driver.activeDriverOrder || {};
        marker.driver.activeDriverOrder.remainingMinutes =
          updates.remainingMinutes;

        // Check if urgent (less than 5 minutes)
        if (updates.remainingMinutes < 5) {
          // Force info window to show
          marker.infoWindow.open(this.map, marker.marker);
        }
      }
    },
    // 🚀 ENHANCED: Refresh with detailed change detection and performance tracking
    async refreshMapData() {
      if (this.isMapRefreshing) return;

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
        const currentPos = existingMarker.marker?.getPosition();
        if (currentPos) {
          const distance = this.calculateDistance(
            currentPos,
            new google.maps.LatLng(driver.driver.lat, driver.driver.lng)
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

    // 🚀 NEW: Safe distance calculation with fallback
    calculateDistance(point1, point2) {
      try {
        // Check if geometry library is available
        if (google.maps.geometry && google.maps.geometry.spherical) {
          return google.maps.geometry.spherical.computeDistanceBetween(
            point1,
            point2
          );
        } else {
          // Fallback: Haversine formula for distance calculation
          const lat1 = point1.lat ? point1.lat() : point1.lat;
          const lng1 = point1.lng ? point1.lng() : point1.lng;
          const lat2 = point2.lat ? point2.lat() : point2.lat;
          const lng2 = point2.lng ? point2.lng() : point2.lng;

          const R = 6371000; // Earth's radius in meters
          const dLat = ((lat2 - lat1) * Math.PI) / 180;
          const dLng = ((lng2 - lng1) * Math.PI) / 180;
          const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos((lat1 * Math.PI) / 180) *
              Math.cos((lat2 * Math.PI) / 180) *
              Math.sin(dLng / 2) *
              Math.sin(dLng / 2);
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
          return R * c;
        }
      } catch (error) {
        console.warn("Error calculating distance, using fallback:", error);
        // Simple fallback: rough approximation
        const lat1 = point1.lat ? point1.lat() : point1.lat;
        const lng1 = point1.lng ? point1.lng() : point1.lng;
        const lat2 = point2.lat ? point2.lat() : point2.lat;
        const lng2 = point2.lng ? point2.lng() : point2.lng;

        const latDiff = Math.abs(lat2 - lat1);
        const lngDiff = Math.abs(lng2 - lng1);
        // Rough approximation: 1 degree ≈ 111,000 meters
        return Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111000;
      }
    },

    clearMapRefreshInterval() {
      if (this.mapRefreshInterval) {
        clearInterval(this.mapRefreshInterval);
        this.mapRefreshInterval = null;
      }
    },

    loadGoogleMaps() {
      if (typeof google !== "undefined") {
        this.initMap();
      } else {
        if (typeof google !== "undefined") {
          this.initMap();
        }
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
    async initMap() {
      // Check if geometry library is available
      if (!google.maps.geometry || !google.maps.geometry.spherical) {
        console.warn(
          "Google Maps Geometry library not loaded. Distance calculations will use fallback method."
        );
      }

      this.map = new google.maps.Map(document.getElementById("map"), {
        center: this.center,
        zoom: 9,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
          {
            featureType: "poi",
            elementType: "geometry",
            stylers: [{ visibility: "off" }],
          },
          {
            featureType: "administrative.locality",
            elementType: "labels.text",
            stylers: [{ visibility: "off" }],
          },
          {
            featureType: "transit",
            elementType: "all",
            stylers: [{ visibility: "off" }],
          },
          {
            featureType: "road",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
          {
            featureType: "water",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
        ],
        zoomControl: true,
        fullscreenControl: true,
      });
      this.geocoder = new google.maps.Geocoder();
      this.bounds = new google.maps.LatLngBounds();
      this.directionsService = new google.maps.DirectionsService();
      this.receivePoints = true;

      // Ensure map click events are properly set up
      this.ensureMapClickEvents();

      await this.getData();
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

          const markerIcon = this.getCachedMarkerIcon(point.status);

          const end = new google.maps.Marker({
            position: latLng,
            map: this.map,
            zIndex: 999,
            icon: {
              url: markerIcon,
              scaledSize: new google.maps.Size(25, 35),
            },
            label: {
              text: `#${point?.orderId}`,
              color: this.whiteColor,
              fontSize: "9px",
            },
          });

          end.addListener("click", () => {
            this.showMarkerInfoInDialog = pointKey;
          });

          const customLabelMarker = new CustomMarker(
            latLng,
            [point],
            this.map,
            (items, clickedItemId) => {
              this.showMarkerInfoInDialog = { pointKey, itemId: clickedItemId };
            }
          );

          const markerInfo = {
            marker: end,
            type: "point",
            status: point.status,
            items: [point],
            customLabelMarker,
          };

          this.markers.set(pointKey, markerInfo);

          // Add to batch updates
          markerUpdates.push(() => {
            // Any additional updates can be added here
          });
        } else {
          // Check if status has changed and update marker icon if needed
          if (pointOnMap.status !== point.status) {
            // Clear the cache for the old status to ensure fresh icon
            this.markerIconCache.delete(pointOnMap.status);
            this.markerIconCache.delete(point.status);

            const newMarkerIcon = this.getCachedMarkerIcon(point.status);

            // Ensure the marker has an icon to prevent default red pin
            if (pointOnMap.marker) {
              pointOnMap.marker.setIcon({
                url: newMarkerIcon,
                scaledSize: new google.maps.Size(20, 25),
              });
              pointOnMap.status = point.status; // Update the stored status
            }
          }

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
            if (pointOnMap.marker) {
              pointOnMap.marker.setMap(this.map);
            }
          } else if (pointOnMap.items && pointOnMap.items.length > 0) {
            // Create new CustomMarker only if it doesn't exist and has items
            pointOnMap.customLabelMarker = new CustomMarker(
              latLng,
              pointOnMap.items,
              this.map,
              (items, clickedItemId) => {
                this.showMarkerInfoInDialog = {
                  pointKey,
                  itemId: clickedItemId,
                };
              }
            );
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
          await this.zoomToFilteredResults();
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
          // Clear all event listeners from the marker
          google.maps.event.clearInstanceListeners(markerData.marker);
          markerData.marker.setMap(null);
        }

        // Close and remove the info window
        if (markerData.infoWindow) {
          google.maps.event.clearInstanceListeners(markerData.infoWindow);
          markerData.infoWindow.close();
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
        if (route) {
          route.setMap(null);
        }
      });

      // Clear all directions from the map
      this.directions.forEach((direction) => {
        if (direction.marker) {
          google.maps.event.clearInstanceListeners(direction.marker);
          direction.marker.setMap(null);
        }

        // Remove driving route
        if (direction.drivingPolyline) {
          direction.drivingPolyline.setMap(null);
        }

        // Remove walking routes
        if (direction.walkingPolylineStart) {
          direction.walkingPolylineStart.setMap(null);
        }

        if (direction.walkingPolylineEnd) {
          direction.walkingPolylineEnd.setMap(null);
        }

        if (direction.directionsRenderer) {
          direction.directionsRenderer.setMap(null);
        }

        if (direction.infoWindow) {
          google.maps.event.clearInstanceListeners(direction.infoWindow);
          direction.infoWindow.close();
        }
      });

      // Clear previewsDirections if it exists (declared but not used in current code)
      if (this.previewsDirections) {
        this.previewsDirections.forEach((direction) => {
          if (direction && typeof direction.setMap === "function") {
            direction.setMap(null);
          }
        });
        this.previewsDirections.clear();
      }

      // Clear all data structures
      this.markers.clear();
      this.routeOnMap.clear();
      this.directions.clear();

      // Clean up any orphaned DOM elements
      this.cleanupOrphanedDOMElements();

      // Reset bounds
      this.bounds = new google.maps.LatLngBounds();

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
            console.warn("Driver missing coordinates:", item.driver._id);
            return;
          }

          // Check if driver should be visible based on current filters
          if (!this.matchesCurrentFilters(item.driver)) {
            return;
          }

          const newPosition = new google.maps.LatLng(
            item.driver.lat,
            item.driver.lng
          );
          const icon = iconSelector(item.order?.status, item.driver.bearing);
          const {
            infoContent: newContent,
            uniqueId,
            viewOrderId,
            viewChatId,
          } = this.createInfoWindow(item.driver, item.total, item.order);
          const iconUrl =
            "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(icon);
          const isBlink = item.driver?.isBlink === true;

          // Get or create marker info
          let markerInfo = this.markers.get(item.driver._id);

          if (markerInfo) {
            // Update existing marker
            const marker = markerInfo.marker;

            // Clear existing event listeners to prevent duplication
            google.maps.event.clearInstanceListeners(marker);

            marker.setPosition(newPosition);
            marker.setIcon({
              url: iconUrl,
              scaledSize: new google.maps.Size(50, 50),
              anchor: new google.maps.Point(25, 25), // Center the icon properly
              zIndex: 1000,
            });

            markerInfo.infoWindow.setContent(newContent);
            markerInfo.isOnline = item.driver.isOnline;
            markerInfo.driver = item.driver; // Update driver data

            // Clear any existing animation
            this.clearMarkerAnimation(markerInfo);

            // Set new animation if delayed
            if (isBlink) {
              this.startSmoothBlinking(markerInfo);
            } else {
              marker.setOpacity(1);
              marker.setAnimation(null);
            }

            // Update visibility based on current settings
            if (markerInfo.isOnline) {
              if (this.showOnlineMarkers) {
                markerInfo.marker.setMap(this.map);
              } else {
                markerInfo.marker.setMap(null);
              }
            } else {
              if (this.showOfflineMarkers) {
                markerInfo.marker.setMap(this.map);
              } else {
                markerInfo.marker.setMap(null);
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
            this.checkAndShowInfoWindow(markerInfo, item.order);
          } else {
            // Create new marker
            const marker = new google.maps.Marker({
              position: newPosition,
              title: item.driver.fullName,
              icon: {
                url: iconUrl,
                scaledSize: new google.maps.Size(50, 50),
                anchor: new google.maps.Point(25, 25), // Center the icon properly
                zIndex: 1000,
              },
              opacity: 1,
              map: null, // Don't add to map initially, will be controlled by visibility settings
            });

            const infoWindow = new google.maps.InfoWindow({
              content: newContent,
            });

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
              marker.setOpacity(1);
              marker.setAnimation(null);
            }

            // Store in the map
            this.markers.set(item.driver._id, markerInfo);
          }

          // Control initial visibility based on online/offline status and current settings
          if (markerInfo.isOnline) {
            // Online drivers should be visible if showOnlineMarkers is true
            if (this.showOnlineMarkers) {
              markerInfo.marker.setMap(this.map);
            }
          } else {
            // Offline drivers should be visible if showOfflineMarkers is true
            if (this.showOfflineMarkers) {
              markerInfo.marker.setMap(this.map);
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
          this.checkAndShowInfoWindow(markerInfo, item.order);

          // Handle route calculation for in-progress orders
          if (item.order && item.order.lat && item.order.lng) {
            const todayInProgress =
              item.order.status.includes("PROGRESS") &&
              new Date(item.order.updatedAt).getDate() ===
                new Date(this.date?.end).getDate();
            const exist = this.orders.find(
              (order) => order.orderId === item.order.orderId
            );
            if (todayInProgress && exist) {
              this.calculateAndDisplayRoute(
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
          markerInfo.marker.setMap(this.map);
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
        google.maps.event.clearInstanceListeners(markerData.marker);
        markerData.marker.setMap(null);
      }

      // Close and remove the info window
      if (markerData.infoWindow) {
        google.maps.event.clearInstanceListeners(markerData.infoWindow);
        markerData.infoWindow.close();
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
        // Force set map to null as additional cleanup
        if (typeof markerData.customLabelMarker.setMap === "function") {
          markerData.customLabelMarker.setMap(null);
        }
      }

      // Remove from the markers Map
      this.markers.delete(markerKey);
    },

    activeFocus(target) {
      let bounds = new google.maps.LatLngBounds();
      let useBounds = false;

      // First, handle destination markers (points)
      this.markers.forEach((markerInfo) => {
        if (markerInfo.type === "point") {
          markerInfo.items.map((item) => {
            let statusCondition =
              target === "PENDING"
                ? item?.status?.includes("PENDING") ||
                  item?.status?.includes("RESCHEDULED")
                : item?.status?.includes(target);
            let containLocation = markerInfo?.marker?.getPosition()?.lat();
            if (containLocation != undefined && statusCondition) {
              bounds.extend({
                lat: markerInfo?.marker?.getPosition()?.lat(),
                lng: markerInfo?.marker?.getPosition()?.lng(),
              });
              if (!useBounds) useBounds = true;
            }
          });
        }
      });

      // Then, handle driver markers (origin points)
      this.markers.forEach((markerInfo) => {
        if (markerInfo.type === "driver" && markerInfo.driver) {
          // Check if driver has an active order matching the status
          const driver = markerInfo.driver;
          if (driver.activeDriverOrder) {
            let statusCondition =
              target === "PENDING"
                ? driver.activeDriverOrder?.status?.includes("PENDING") ||
                  driver.activeDriverOrder?.status?.includes("RESCHEDULED")
                : driver.activeDriverOrder?.status?.includes(target);

            if (statusCondition && markerInfo.marker) {
              const position = markerInfo.marker.getPosition();
              if (position) {
                bounds.extend({
                  lat: position.lat(),
                  lng: position.lng(),
                });
                if (!useBounds) useBounds = true;
              }
            }
          }
        }
      });

      if (useBounds) {
        this.map.fitBounds(bounds);
      }
    },
    drawPostalCodeArea(areaCode) {
      console.log("Drawing postal code area for:", areaCode);
      this.geocoder.geocode({ address: areaCode }, (results, status) => {
        if (status === "OK" && results.length > 0) {
          const result = results[0];
          console.log(
            "Postal code geocoding successful:",
            result.geometry.location.toString()
          );
          this.map.setCenter(result.geometry.location);
          // Handle boundary coordinates for accurate highlight
          if (result.geometry.bounds) {
            const ne = result.geometry.bounds.getNorthEast();
            const sw = result.geometry.bounds.getSouthWest();
            // Request exact geometry boundaries for more accuracy
            const coords = [
              { lat: ne.lat(), lng: ne.lng() },
              { lat: ne.lat(), lng: sw.lng() },
              { lat: sw.lat(), lng: sw.lng() },
              { lat: sw.lat(), lng: ne.lng() },
            ];
            try {
              this.postalCodePolygon = new google.maps.Polygon({
                paths: coords,
                strokeColor: redColor,
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: redColor,
                fillOpacity: 0.3,
              });
              this.postalCodePolygon.setMap(this.map);

              // Fit bounds to the polygon
              const bounds = new google.maps.LatLngBounds();
              coords.forEach((coord) =>
                bounds.extend(new google.maps.LatLng(coord.lat, coord.lng))
              );
              this.map.fitBounds(bounds);

              // Set appropriate zoom level
              this.map.setZoom(Math.min(17, this.map.getZoom()));
              console.log(
                "Postal code area zoomed to bounds with zoom level:",
                this.map.getZoom()
              );
            } catch (error) {
              console.warn("Error creating postal code polygon:", error);
            }
          } else {
            // If no bounds, just center and zoom
            this.map.setCenter(result.geometry.location);
            this.map.setZoom(15);
            console.log(
              "Postal code area centered without bounds, zoom level:",
              this.map.getZoom()
            );
          }
        } else {
          console.warn("Postal code geocoding failed:", status);
        }
      });
    },
    drawCityArea(city) {
      console.log("Drawing city area for:", city);
      this.geocoder.geocode({ address: city }, (results, status) => {
        if (status === "OK" && results.length > 0) {
          const result = results[0];
          console.log(
            "City geocoding successful:",
            result.geometry.location.toString()
          );
          this.map.setCenter(result.geometry.location);

          if (result.geometry.bounds) {
            const ne = result.geometry.bounds.getNorthEast();
            const sw = result.geometry.bounds.getSouthWest();

            const coords = [
              { lat: ne.lat(), lng: ne.lng() },
              { lat: ne.lat(), lng: sw.lng() },
              { lat: sw.lat(), lng: sw.lng() },
              { lat: sw.lat(), lng: ne.lng() },
            ];

            try {
              this.cityPolygon = new google.maps.Polygon({
                paths: coords,
                strokeColor: this.cityAreaColor,
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: this.cityAreaColor,
                fillOpacity: 0.3,
              });
              this.cityPolygon.setMap(this.map);

              // Manually calculate the bounds
              const bounds = new google.maps.LatLngBounds();
              coords.forEach((coord) => {
                bounds.extend(new google.maps.LatLng(coord.lat, coord.lng));
              });

              this.map.fitBounds(bounds);
              // Set appropriate zoom level
              this.map.setZoom(Math.min(17, this.map.getZoom()));
              console.log(
                "City area zoomed to bounds with zoom level:",
                this.map.getZoom()
              );
            } catch (error) {
              console.warn("Error creating city polygon:", error);
            }
          } else {
            // If no bounds, just center and zoom
            this.map.setCenter(result.geometry.location);
            this.map.setZoom(12);
            console.log(
              "City area centered without bounds, zoom level:",
              this.map.getZoom()
            );
          }
        } else {
          console.warn("City geocoding failed:", status);
        }
      });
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

        // Log the URL for debugging
        if (this.hasActiveFilters()) {
          console.log("Fetching data with filters:", url);
        }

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

          // Log the results for debugging
          if (this.hasActiveFilters()) {
            console.log("Filtered results:", {
              total: this.total,
              drivers: this.drivers.length,
              online: this.onlineTotal,
              offline: this.offlineTotal,
            });
          }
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

      if (order) {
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

          // Check if remaining minutes is less than 7 minutes
          if (remainingMinutes <= 7 && remainingMinutes > 0) {
            shouldAlwaysShow = true;
            // Only blink if not delivered
            if (!order.status.includes("DELIVERED")) {
              shouldBlink = true;
            }
          }
        }

        if (
          order.status.includes("PENDING") ||
          order.status === "RESCHEDULED"
        ) {
          content =
            "ETA: " +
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
          progressBarContent = `<div class="progress-bar rounded-4 bg-blue-1" style="width: 0%"></div>`;
          progressBarActivity = `<p class="order-status-text-2 text-blue-1">${order?.status}</p>`;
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
      ]);

      // Constructing infoContent
      let blinkClass = shouldBlink ? "blinking-info-window" : "";
      let infoContent = `
    <div class="map-popup ${blinkClass}" style="overflow: visible; box-shadow: none !important;">
      <div class="map-pop-header">
        <div class="map-pop-header-left">
          <div class="map-pop-dp-holder">
            <img src="${
              driver?.avatar
                ? `http://api.spamadmin.cloud/files/${driver?.avatar}`
                : "/images/user-placeholder.webp"
            }"
              width="40" height="40" alt="${
                driver?.fullName
              }" class="object-fit-cover w-100 h-100">
          </div>
          <div class="map-pop-cntnt-holder">
            <span class="badge badge-${
              driver?.isOnline ? "online-1" : "offline-1"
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
    z-index: 1000;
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
          ${
            order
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
          <span class="d-inline me-1 bg-red-1" style="width:6px; height:6px; border-radius: 100%"></span> Canceled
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
        const response = await new Promise((resolve, reject) => {
          this.directionsService.route(
            {
              origin,
              destination,
              travelMode: google.maps.TravelMode.DRIVING,
            },
            (result, status) => {
              if (status === "OK") {
                resolve(result);
              } else {
                reject(`Route not found: ${status}`);
              }
            }
          );
        });
        const routeKey = `driver_${driver._id}`;
        const fullPath = response.routes[0].overview_path;
        const pathLength = fullPath.length;
        const firstPoint = fullPath[0];
        const lastPoint = fullPath[pathLength - 1];

        const distanceFromOrigin = this.calculateDistance(
          new google.maps.LatLng(origin.lat, origin.lng),
          firstPoint
        );

        const distanceToDest = this.calculateDistance(
          lastPoint,
          new google.maps.LatLng(destination.lat, destination.lng)
        );

        const walkFromOrigin = distanceFromOrigin > 10;
        const walkToDest = distanceToDest > 10;

        const originWalkPath = walkFromOrigin
          ? [new google.maps.LatLng(origin.lat, origin.lng), firstPoint]
          : [];

        const destinationWalkPath = walkToDest
          ? [
              lastPoint,
              new google.maps.LatLng(destination.lat, destination.lng),
            ]
          : [];

        let mapHasRoute = this.directions.get(routeKey);

        if (mapHasRoute) {
          mapHasRoute.drivingPolyline?.setMap(null);
          mapHasRoute.walkingPolylineStart?.setMap(null);
          mapHasRoute.walkingPolylineEnd?.setMap(null);
        }

        let drivingPolyline = null;
        let walkingPolylineStart = null;
        let walkingPolylineEnd = null;
        if (this.enableDirections) {
          const statusColor = getStatusColor(driver.activeDriverOrder?.status);

          // 🚗 Solid driving path
          drivingPolyline = new google.maps.Polyline({
            path: fullPath,
            geodesic: true,
            strokeColor: statusColor,
            strokeOpacity: 1.0,
            strokeWeight: 4,
            map: this.map,
          });

          // 🟠 Dotted walking path from origin
          if (originWalkPath.length === 2) {
            walkingPolylineStart = new google.maps.Polyline({
              path: originWalkPath,
              geodesic: true,
              strokeOpacity: 0,
              strokeWeight: 4,
              icons: [
                {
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
                },
              ],
              map: this.map,
            });
          }

          // 🟢 Dotted walking path to destination
          if (destinationWalkPath.length === 2) {
            walkingPolylineEnd = new google.maps.Polyline({
              path: destinationWalkPath,
              geodesic: true,
              strokeOpacity: 0,
              strokeWeight: 4,
              icons: [
                {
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
                },
              ],
              map: this.map,
            });
          }
        }

        let end;
        let destinationMarkerInfo = this.markers.get(
          `p_${driver.activeDriverOrder?.destinationLocation.coordinates[1]}_${driver.activeDriverOrder.destinationLocation.coordinates[0]}`
        );

        if (destinationMarkerInfo) {
          end = destinationMarkerInfo.marker;
        } else {
          // Fix: Add proper icon to prevent default red pin
          const markerIcon = this.getCachedMarkerIcon(
            driver.activeDriverOrder?.status || "QUEUE"
          );

          end = new google.maps.Marker({
            position: destination,
            map: this.map,
            icon: {
              url: markerIcon,
              scaledSize: new google.maps.Size(30, 40),
            },
            label: {
              text: `${driver.activeDriverOrder?.orderId} `,
              color: this.whiteColor,
              fontSize:
                driver.activeDriverOrder?.orderId > 100 ? "9px" : "11px",
            },
            zIndex: 999, // Ensure proper layering
          });
        }

        // Save everything
        this.directions.set(routeKey, {
          drivingPolyline,
          walkingPolylineStart,
          walkingPolylineEnd,
          marker: end,
        });

        // Note: Map click listener removed as per user request
        // Info windows will only close when their specific close button is clicked

        this.updatePointStatus(
          driver?.activeDriverOrder?._id,
          driver?.activeDriverOrder?.status
        );
      } catch (error) {}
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
        markerInfo.marker.setOpacity(1);
        markerInfo.marker.setAnimation(null);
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
          google.maps.event.clearInstanceListeners(markerData.marker);
          markerData.marker.setMap(null);
        }

        // Close and remove the info window
        if (markerData.infoWindow) {
          google.maps.event.clearInstanceListeners(markerData.infoWindow);
          markerData.infoWindow.close();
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

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = (elapsed % duration) / duration;

        // Use sine wave for smooth pulsing
        const opacity = 0.3 + 0.7 * Math.sin(progress * Math.PI * 2);
        marker.setOpacity(opacity);

        // Continue animation only if marker still exists and is blinking
        if (markerInfo.marker && markerInfo.driver?.isBlink) {
          markerInfo.animationFrame = requestAnimationFrame(animate);
        } else {
          marker.setOpacity(1);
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
        const currentPos = existingMarker.marker?.getPosition();
        if (currentPos) {
          const newLat = driver.driver.lat;
          const newLng = driver.driver.lng;

          const distance = this.calculateDistance(
            currentPos,
            new google.maps.LatLng(newLat, newLng)
          );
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

        const newPosition = new google.maps.LatLng(
          item.driver.lat,
          item.driver.lng
        );
        const icon = iconSelector(item.order?.status, item.driver.bearing);
        const {
          infoContent: newContent,
          uniqueId,
          viewOrderId,
          viewChatId,
        } = this.createInfoWindow(item.driver, item.total, item.order);
        const iconUrl =
          "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(icon);
        const isBlink = item.driver?.isBlink === true;

        // Get or create marker info
        let markerInfo = this.markers.get(item.driver._id);

        if (markerInfo) {
          // Update existing marker
          const marker = markerInfo.marker;

          // Clear existing event listeners to prevent duplication
          google.maps.event.clearInstanceListeners(marker);

          marker.setPosition(newPosition);
          marker.setIcon({
            url: iconUrl,
            scaledSize: new google.maps.Size(50, 50),
            anchor: new google.maps.Point(25, 25), // Center the icon properly
            zIndex: 1000,
          });

          markerInfo.infoWindow.setContent(newContent);
          markerInfo.isOnline = item.driver.isOnline;
          markerInfo.driver = item.driver; // Update driver data

          // Clear any existing animation
          this.clearMarkerAnimation(markerInfo);

          // Set new animation if delayed
          if (isBlink) {
            this.startSmoothBlinking(markerInfo);
          } else {
            marker.setOpacity(1);
            marker.setAnimation(null);
          }

          // Update visibility based on current settings
          if (markerInfo.isOnline) {
            if (this.showOnlineMarkers) {
              markerInfo.marker.setMap(this.map);
            } else {
              markerInfo.marker.setMap(null);
            }
          } else {
            if (this.showOfflineMarkers) {
              markerInfo.marker.setMap(this.map);
            } else {
              markerInfo.marker.setMap(null);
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
          this.checkAndShowInfoWindow(markerInfo, item.order);
        } else {
          // Create new marker
          const marker = new google.maps.Marker({
            position: newPosition,
            title: item.driver.fullName,
            icon: {
              url: iconUrl,
              scaledSize: new google.maps.Size(50, 50),
              anchor: new google.maps.Point(25, 25), // Center the icon properly
              zIndex: 1000,
            },
            opacity: 1,
            map: null, // Don't add to map initially, will be controlled by visibility settings
          });

          const infoWindow = new google.maps.InfoWindow({
            content: newContent,
          });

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
            marker.setOpacity(1);
            marker.setAnimation(null);
          }

          // Store in the map
          this.markers.set(item.driver._id, markerInfo);
        }

        // Control initial visibility based on online/offline status and current settings
        if (markerInfo.isOnline) {
          // Online drivers should be visible if showOnlineMarkers is true
          if (this.showOnlineMarkers) {
            markerInfo.marker.setMap(this.map);
          }
        } else {
          // Offline drivers should be visible if showOfflineMarkers is true
          if (this.showOfflineMarkers) {
            markerInfo.marker.setMap(this.map);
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
        this.checkAndShowInfoWindow(markerInfo, item.order);

        // Handle route calculation for in-progress orders
        if (item.order && item.order.lat && item.order.lng) {
          const todayInProgress =
            item.order.status.includes("PROGRESS") &&
            new Date(item.order.updatedAt).getDate() ===
              new Date(this.date?.end).getDate();
          const exist = this.orders.find(
            (order) => order.orderId === item.order.orderId
          );
          if (todayInProgress && exist) {
            this.calculateAndDisplayRoute(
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

    // Method to check and automatically show info window for orders with less than 7 minutes remaining
    checkAndShowInfoWindow(markerInfo, order) {
      if (!order || !markerInfo) return;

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
        }

        // If remaining minutes is less than 7 and greater than 0, show info window
        if (remainingMinutes < 7 && remainingMinutes > 0) {
          // Check if this info window is already open
          const isAlreadyOpen = this.activeInfoWindows.includes(
            markerInfo.infoWindow
          );

          if (!isAlreadyOpen) {
            // Open the info window
            markerInfo.infoWindow.open(this.map, markerInfo.marker);
            this.addActiveInfoWindow(markerInfo.infoWindow);
            markerInfo.infoWindow.openedByClick = false; // Mark as auto-opened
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
      marker.addListener("click", () => {
        // Check if this info window is already open
        const isAlreadyOpen = this.activeInfoWindows.includes(
          markerInfo.infoWindow
        );

        if (!isAlreadyOpen) {
          // Open the clicked marker's info window (don't close others)
          markerInfo.infoWindow.open(this.map, marker);
          this.addActiveInfoWindow(markerInfo.infoWindow);
          markerInfo.infoWindow.openedByClick = true;
        }
      });

      // Info window ready event
      google.maps.event.addListener(markerInfo.infoWindow, "domready", () => {
        // Small delay to ensure DOM is fully ready
        setTimeout(() => {
          // Find the specific info window container for this marker
          const infoWindowContainers =
            document.querySelectorAll(".gm-style-iw");
          let popupElement = null;
          let popupContent = null;

          // Find the correct info window container by checking if it contains our unique elements
          for (const container of infoWindowContainers) {
            const closeBtn = container.querySelector(`#${uniqueId}`);
            if (closeBtn) {
              popupElement = container;
              popupContent = container.querySelector(".gm-style-iw-d");
              break;
            }
          }

          if (popupContent) {
            popupContent.style.padding = "0px";
            popupContent.style.boxShadow = "none";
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
            closeBtn.removeEventListener("click", closeBtn._closeHandler);

            // Create a new handler function
            closeBtn._closeHandler = (e) => {
              e.preventDefault();
              e.stopPropagation();
              markerInfo.infoWindow.close();
              this.removeActiveInfoWindow(markerInfo.infoWindow);
            };

            // Add the event listener
            closeBtn.addEventListener("click", closeBtn._closeHandler);

            // Also add a mousedown event as a fallback
            closeBtn.addEventListener("mousedown", (e) => {
              e.preventDefault();
              e.stopPropagation();
            });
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
              // Don't handle clicks on the close button
              if (e.target && e.target.id === uniqueId) {
                return;
              }

              // Don't handle clicks on view-order or view-chat buttons
              if (
                e.target &&
                (e.target.id === viewOrderId || e.target.id === viewChatId)
              ) {
                return;
              }

              e.stopPropagation();

              // Keep the info window open when clicking inside it
              if (this.activeInfoWindows.includes(markerInfo.infoWindow)) {
                markerInfo.infoWindow.open(this.map, marker);
              }
            });

            // Add a specific handler to prevent event bubbling from this info window
            popupElement.addEventListener("mousedown", (e) => {
              e.stopPropagation();
            });

            popupElement.addEventListener("mouseup", (e) => {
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
          // Clear all event listeners from the marker
          google.maps.event.clearInstanceListeners(markerInfo.marker);
          markerInfo.marker.setMap(null);
        }

        if (markerInfo.infoWindow) {
          // Clear all event listeners from the info window
          google.maps.event.clearInstanceListeners(markerInfo.infoWindow);
          markerInfo.infoWindow.close();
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
          google.maps.event.clearInstanceListeners(direction.marker);
          direction.marker.setMap(null);
        }
        if (direction.drivingPolyline) {
          direction.drivingPolyline.setMap(null);
        }
        if (direction.walkingPolylineStart) {
          direction.walkingPolylineStart.setMap(null);
        }
        if (direction.walkingPolylineEnd) {
          direction.walkingPolylineEnd.setMap(null);
        }
        if (direction.directionsRenderer) {
          direction.directionsRenderer.setMap(null);
        }
        if (direction.infoWindow) {
          google.maps.event.clearInstanceListeners(direction.infoWindow);
          direction.infoWindow.close();
        }
      });
      this.directions.clear();

      // Clear routes
      this.routeOnMap.forEach((route) => {
        if (route) {
          route.setMap(null);
        }
      });
      this.routeOnMap.clear();

      // Clear previewsDirections if it exists
      if (this.previewsDirections) {
        this.previewsDirections.forEach((direction) => {
          if (direction && typeof direction.setMap === "function") {
            direction.setMap(null);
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
      let bounds = new google.maps.LatLngBounds();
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
            markerInfo.marker.setMap(this.map);
            const position = markerInfo.marker.getPosition();
            if (position) {
              bounds.extend(position);
              useBounds = true;
            }
          } else if (!onlineIsActive && markerInfo.isOnline) {
            markerInfo.marker.setMap(null);
          }
        } else {
          // For all drivers view (default)
          if (onlineIsActive) {
            // Show online markers
            if (markerInfo.isOnline) {
              markerInfo.marker.setMap(this.map);
              const position = markerInfo.marker.getPosition();
              if (position) {
                bounds.extend(position);
                useBounds = true;
              }
            }
          } else {
            // Hide online markers
            if (markerInfo.isOnline) {
              markerInfo.marker.setMap(null);
            }
          }
        }
      });

      if (useBounds && bounds.isEmpty() === false) {
        this.map.fitBounds(bounds);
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
              markerInfo.marker.setMap(this.map);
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
              markerInfo.marker.setMap(null);
            }
          });
      }
    },

    zoomToDriver(selectedDriver) {
      if (selectedDriver._marker && selectedDriver._marker.marker) {
        // First ensure the marker is visible
        selectedDriver._marker.marker.setMap(this.map);

        // Then zoom to it
        const position = selectedDriver._marker.marker.getPosition();
        if (position) {
          this.map.setCenter(position);
          this.map.setZoom(15);
        }

        // Close the dialog
        this.showDialog = false;
      }
    },
    async updateDirectionsOnMap(newVal) {
      const newValue = newVal ? this.map : null;
      this.directions.forEach((direction) => {
        if (direction.directionsRenderer) {
          direction.directionsRenderer.setMap(newValue);
        }
        if (direction.marker) {
          direction.marker.setMap(newValue);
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
    async handleFilterChange() {
      console.log("handleFilterChange called with filters:", {
        driver: this.driver,
        client: this.client,
        orderId: this.orderId,
        city: this.city,
        postalCode: this.postalCode,
        dateFilter: this.dateFilter,
      });

      // Additional debugging for client filter
      if (this.client) {
        console.log("Client filter details:", {
          clientId: this.client,
          ordersCount: this.orders?.length || 0,
          ordersWithClient: this.orders?.filter((o) => o.client)?.length || 0,
        });
      }

      // Set filtering flag
      this.isFiltering = true;

      // Clear existing markers
      await this.clearMarkersForFilterChange();

      // Fetch fresh data with current filters
      await this.getData();

      // Handle zooming based on filter type
      if (this.city || this.postalCode) {
        console.log("Using updateMapWithFilters for city/postal code filters");
        // For city and postal code filters, the zoom is handled by their respective watchers
        // We just need to ensure the filtered data is displayed
        await this.updateMapWithFilters();
      } else {
        console.log("Using zoomToFilteredResults for other filters");
        // For other filters, use the standard zoom logic
        await this.zoomToFilteredResults();
      }

      // Clear filtering flag
      this.isFiltering = false;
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
        console.log("No active filters, resetting to default view");
        this.resetToDefaultView();
        return;
      }

      // For city and postal code filters, don't zoom here as they handle their own zoom
      if (this.city || this.postalCode) {
        console.log(
          "City or postal code filter active, skipping zoom (handled by watchers)"
        );
        return;
      }

      // Handle driver filter - zoom to the specific driver's location
      if (this.driver && this.driver !== "" && this.driver !== null) {
        console.log("Handling driver filter:", this.driver);
        const driverData = this.drivers.find(
          (d) => d.driver._id === this.driver
        );
        if (driverData && driverData.driver.lat && driverData.driver.lng) {
          const position = new google.maps.LatLng(
            driverData.driver.lat,
            driverData.driver.lng
          );
          this.map.setCenter(position);
          this.map.setZoom(14);
          console.log("Driver filter zoomed to:", position.toString());
          return;
        } else {
          console.warn(
            "Driver filter: Driver not found or missing coordinates"
          );
        }
      }

      // For other filters (client, order ID), zoom to order points bounds
      const bounds = new google.maps.LatLngBounds();
      let hasValidOrders = false;

      // Add all order locations from filtered data
      this.orders.forEach((order) => {
        if (
          order.destinationLocation &&
          order.destinationLocation.coordinates
        ) {
          bounds.extend(
            new google.maps.LatLng(
              order.destinationLocation.coordinates[1],
              order.destinationLocation.coordinates[0]
            )
          );
          hasValidOrders = true;
        }
      });

      // If we have valid order points, zoom to them
      if (hasValidOrders && !bounds.isEmpty()) {
        console.log("Zooming to filtered order points bounds");
        this.map.fitBounds(bounds);

        // Add some padding to the bounds for better visibility
        const listener = google.maps.event.addListenerOnce(
          this.map,
          "bounds_changed",
          () => {
            // Ensure we don't zoom too far out
            if (this.map.getZoom() > 15) {
              this.map.setZoom(15);
            }
            // Ensure we don't zoom too far in
            if (this.map.getZoom() < 10) {
              this.map.setZoom(10);
            }
          }
        );

        // Set a timeout to remove the listener if it doesn't fire
        setTimeout(() => {
          google.maps.event.removeListener(listener);
        }, 1000);
      } else {
        console.warn("No valid order points found for zooming");
        // Use default center if no valid points
        this.map.setCenter(this.center);
        this.map.setZoom(9);
      }
    },

    // Method to center map to current view (called by center icon button)
    centerMapToCurrentView() {
      console.log(
        "centerMapToCurrentView called - centering and zooming to show all car and point markers"
      );

      // Debug: Log total markers in collection
      console.log(`Total markers in collection: ${this.markers.size}`);

      // Collect all visible markers
      const visibleMarkers = [];
      let carCount = 0;
      let pointCount = 0;
      let skippedMarkers = 0;

      // Collect all visible markers first
      this.markers.forEach((markerInfo, markerKey) => {
        console.log(
          `Processing marker: ${markerKey}, type: ${markerInfo.type}`
        );

        // Check if marker exists
        if (!markerInfo.marker) {
          console.log(`Skipping marker ${markerKey}: no marker object`);
          skippedMarkers++;
          return;
        }

        const position = markerInfo.marker.getPosition();
        if (!position || !position.lat || !position.lng) {
          console.log(`Skipping marker ${markerKey}: invalid position`);
          skippedMarkers++;
          return;
        }

        // For driver markers, check if they should be visible based on online/offline status
        if (markerInfo.type === "driver") {
          const shouldBeVisible =
            (markerInfo.isOnline && this.showOnlineMarkers) ||
            (!markerInfo.isOnline && this.showOfflineMarkers);
          console.log(
            `Driver marker ${markerKey}: isOnline=${markerInfo.isOnline}, showOnline=${this.showOnlineMarkers}, showOffline=${this.showOfflineMarkers}, shouldBeVisible=${shouldBeVisible}`
          );

          if (shouldBeVisible) {
            // Ensure marker is on map for centering
            if (!markerInfo.marker.getMap()) {
              markerInfo.marker.setMap(this.map);
            }
            visibleMarkers.push({ position, type: "driver", markerInfo });
            carCount++;
            console.log(
              `Adding driver marker to visible list: ${position.lat()}, ${position.lng()}`
            );
          } else {
            console.log(
              `Skipping driver marker ${markerKey}: not visible due to online/offline settings`
            );
            skippedMarkers++;
          }
        }
        // For point markers, check if they have items and should be visible
        else if (markerInfo.type === "point") {
          console.log(
            `Point marker ${markerKey}: items count=${
              markerInfo.items ? markerInfo.items.length : 0
            }`
          );

          if (markerInfo.items && markerInfo.items.length > 0) {
            // Ensure marker is on map for centering
            if (!markerInfo.marker.getMap()) {
              markerInfo.marker.setMap(this.map);
            }
            visibleMarkers.push({ position, type: "point", markerInfo });
            pointCount++;
            console.log(
              `Adding point marker to visible list: ${position.lat()}, ${position.lng()}`
            );
          } else {
            console.log(`Skipping point marker ${markerKey}: no items`);
            skippedMarkers++;
          }
        }
      });

      console.log(
        `Debug summary: ${carCount} cars, ${pointCount} points, ${skippedMarkers} skipped, total visible: ${visibleMarkers.length}`
      );

      // If we have markers, create intelligent bounds
      if (visibleMarkers.length > 0) {
        console.log(
          `Centering and zooming view for ${carCount} cars and ${pointCount} points`
        );

        // Group markers by geographic region (roughly by longitude)
        const indiaMarkers = [];
        const canadaMarkers = [];

        visibleMarkers.forEach((marker) => {
          const lng = marker.position.lng();
          // India is roughly 70-80°E, Canada is roughly 70-80°W
          if (lng > 0) {
            indiaMarkers.push(marker);
          } else {
            canadaMarkers.push(marker);
          }
        });

        console.log(
          `Grouped markers: India=${indiaMarkers.length}, Canada=${canadaMarkers.length}`
        );

        // Check if we have markers in both regions
        if (indiaMarkers.length > 0 && canadaMarkers.length > 0) {
          console.log(
            "Markers found in both regions - showing all markers with intelligent zoom"
          );

          // Create bounds for all markers
          const allBounds = new google.maps.LatLngBounds();
          visibleMarkers.forEach((marker) => {
            allBounds.extend(marker.position);
          });

          // Debug: Log the bounds
          const ne = allBounds.getNorthEast();
          const sw = allBounds.getSouthWest();
          console.log(
            `All markers bounds: NE(${ne.lat()}, ${ne.lng()}) SW(${sw.lat()}, ${sw.lng()})`
          );

          // Calculate the span to determine if we need special handling
          const latSpan = ne.lat() - sw.lat();
          const lngSpan = ne.lng() - sw.lng();
          console.log(
            `Span: Lat=${latSpan.toFixed(2)}°, Lng=${lngSpan.toFixed(2)}°`
          );

          // If the span is too large (crossing continents), use a different approach
          if (lngSpan > 100) {
            // More than 100 degrees longitude span
            console.log(
              "Large span detected - using center point with fixed zoom"
            );

            // Calculate center point of all markers
            let centerLat = 0;
            let centerLng = 0;
            visibleMarkers.forEach((marker) => {
              centerLat += marker.position.lat();
              centerLng += marker.position.lng();
            });
            centerLat /= visibleMarkers.length;
            centerLng /= visibleMarkers.length;

            // Set center and use a reasonable zoom level
            this.map.setCenter({ lat: centerLat, lng: centerLng });
            this.map.setZoom(3); // World view zoom level - increased for better visibility

            console.log(
              `Set center to (${centerLat.toFixed(3)}, ${centerLng.toFixed(
                3
              )}) with zoom 4`
            );
          } else {
            // Normal case - fit bounds
            this.map.fitBounds(allBounds);
          }
        } else {
          // Only one region has markers, use normal bounds fitting
          const targetMarkers =
            indiaMarkers.length > 0 ? indiaMarkers : canadaMarkers;
          const regionName = indiaMarkers.length > 0 ? "India" : "Canada";
          console.log(
            `Focusing on ${regionName} region (only region with markers)`
          );

          // Create bounds for the selected region
          const bounds = new google.maps.LatLngBounds();
          targetMarkers.forEach((marker) => {
            bounds.extend(marker.position);
          });

          // Debug: Log the bounds
          const ne = bounds.getNorthEast();
          const sw = bounds.getSouthWest();
          console.log(
            `Selected region bounds: NE(${ne.lat()}, ${ne.lng()}) SW(${sw.lat()}, ${sw.lng()})`
          );

          // Fit bounds to show all markers in the selected region
          this.map.fitBounds(bounds);
        }

        // Add listener to ensure reasonable zoom levels after bounds are set
        const listener = google.maps.event.addListenerOnce(
          this.map,
          "bounds_changed",
          () => {
            const currentZoom = this.map.getZoom();
            console.log(`Bounds changed, current zoom: ${currentZoom}`);

            // Ensure we don't zoom too far out (too many markers spread out)
            if (currentZoom < 3) {
              console.log(`Zoom too far out (${currentZoom}), setting to 3`);
              this.map.setZoom(3);
            }
            // Ensure we don't zoom too far in (markers too close together)
            if (currentZoom > 15) {
              console.log(`Zoom too far in (${currentZoom}), setting to 15`);
              this.map.setZoom(15);
            }

            console.log(`Final zoom level: ${this.map.getZoom()}`);
          }
        );

        // Set a timeout to remove the listener if it doesn't fire
        setTimeout(() => {
          google.maps.event.removeListener(listener);
        }, 1000);

        // Update notification based on the approach used
        if (indiaMarkers.length > 0 && canadaMarkers.length > 0) {
          // Recalculate bounds for notification
          const allBounds = new google.maps.LatLngBounds();
          visibleMarkers.forEach((marker) => {
            allBounds.extend(marker.position);
          });
          const ne = allBounds.getNorthEast();
          const sw = allBounds.getSouthWest();
          const latSpan = ne.lat() - sw.lat();
          const lngSpan = ne.lng() - sw.lng();

          if (lngSpan > 100) {
            console.log(
              `Showed all ${visibleMarkers.length} markers in world view`
            );
            this.$root.Notification.success(
              `Map centered to show all ${visibleMarkers.length} markers in world view`
            );
          } else {
            console.log(
              `Fitted bounds to show all ${visibleMarkers.length} markers`
            );
            this.$root.Notification.success(
              `Map centered to show all ${visibleMarkers.length} markers`
            );
          }
        } else {
          const regionName = indiaMarkers.length > 0 ? "India" : "Canada";
          const targetMarkers =
            indiaMarkers.length > 0 ? indiaMarkers : canadaMarkers;
          console.log(
            `Fitted bounds to show all ${targetMarkers.length} markers in ${regionName} region`
          );
          this.$root.Notification.success(
            `Map centered to show ${targetMarkers.length} markers in ${regionName} region`
          );
        }
      } else {
        console.log("No visible markers found, using default center");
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
      console.log("resetToDefaultView called - resetting map to default view");
      console.log("Available data - Orders:", this.orders.length);

      // Create bounds for all order points only (not drivers)
      const bounds = new google.maps.LatLngBounds();
      let hasData = false;

      // Add all order locations
      this.orders.forEach((order) => {
        if (
          order.destinationLocation &&
          order.destinationLocation.coordinates
        ) {
          console.log(
            "Adding order location:",
            order.destinationLocation.coordinates[1],
            order.destinationLocation.coordinates[0]
          );
          bounds.extend(
            new google.maps.LatLng(
              order.destinationLocation.coordinates[1],
              order.destinationLocation.coordinates[0]
            )
          );
          hasData = true;
        }
      });

      // If we have data, fit bounds; otherwise use default center
      if (hasData && !bounds.isEmpty()) {
        console.log("Fitting bounds to all order points");
        this.map.fitBounds(bounds);

        // Add some padding and ensure reasonable zoom levels
        const listener = google.maps.event.addListenerOnce(
          this.map,
          "bounds_changed",
          () => {
            if (this.map.getZoom() > 12) {
              this.map.setZoom(12);
            }
            if (this.map.getZoom() < 8) {
              this.map.setZoom(8);
            }
          }
        );

        setTimeout(() => {
          google.maps.event.removeListener(listener);
        }, 1000);
      } else {
        // Use default center and zoom
        console.log(
          "No order data available, using default center:",
          this.center
        );
        this.map.setCenter(this.center);
        this.map.setZoom(9);
      }
    },
  },
};
</script>

<style>
.custom-html-marker {
  position: absolute;
  transform: translate(-50%, -120%);
  z-index: -200;
  background: #222;
  border-radius: 5px;
  padding: 2px 4px;
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.circular-label-cluster {
  position: absolute;
  transform: translate(-50%, -45%);
  width: 120px;
  height: 120px;
  border-radius: 50%;
  pointer-events: auto; /* Enable pointer events for clicking */
}

.label-circle {
  width: 30px;
  height: 30px;
  background: blue;
  color: white;
  font-size: 12px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  transform: translate(-50%, -135%);
  /* Transitions and shadows are handled in JavaScript for better control */
}

/* Hover effects are now handled in JavaScript for better control */

.center-label {
  background: orange;
  left: 50%;
  top: 0%;
  z-index: 2;
}

.badge-circle-container {
  position: absolute;
  width: 20px;
  height: 20px;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.badge-circle {
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: blue;
  color: white;
  font-size: 12px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(-50%, -50%);
}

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

.blinking-info-window * {
  animation: blink 1.5s ease-in-out infinite;
  /* Ensure the entire infowindow including background blinks together */
  background: inherit;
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
  z-index: 1000 !important;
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
  box-shadow: 0 2px 8px rgba(0, 123, 255, 0.3) !important;
}

.center-icon-btn:active {
  transform: scale(0.95) !important;
}

/* Ensure the center icon is properly positioned in the map controls area */
.map-holder-1-info-holder-2 .center-icon-btn {
  margin-bottom: 8px !important;
  width: 40px !important;
  height: 40px !important;
}
</style>
