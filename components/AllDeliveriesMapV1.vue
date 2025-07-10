<template>
  <div class="col-12 mb-4">
    <div v-if="mapLoading">
      <v-progress-linear indeterminate height="10" class="rounded-xl"></v-progress-linear>
    </div>
    <div class="card rounded-4 overflow-hidden">
      <div id="map-holder-1" class="map-holder-1 position-relative">
        <div id="map" class="dmap-1 w-100"></div>
        <orders-point v-if="receivePoints" :defaultQuery="dateFilter + '&rollover=true'" :driver="driver"
          :postalCode="postalCode" :city="city" @points="afterReceiveNewPoints"
          @complete="afterCompleteDrawMarkersInMap" />
        <map-header :orders="orders" :total="total" @update="activeFocus" />
        <div class="map-holder-1-info-holder-2">
          <toggle-online-markers v-if="showDriver" :total="onlineTotal || 0" @toggle="toggleOnlineMarkers"
            :key="renderMarkerControllers + 'onm'" />
          <toggle-offline-markers v-if="showDriver" @toggle="toggleOfflineMarkers" :total="offlineTotal || 0"
            :key="renderMarkerControllers + 'ofm'" />

          <!-- <search-address-on-map v-if="geocoder" :geocoder="geocoder" @update="afterSearchAddress" /> -->
          <v-card class="d-flex white align-start justify-center flex-column pa-1 rounded-xl pt-2 mb-1" outlined flat
            max-width="200">
            <div class="d-flex align-center justify-center">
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
            </div>
            <v-checkbox v-model="enableDirections" hide-details class="rounded-xl" background-color="white"
              label="Directions" :on-icon="mdiCheck" :off-icon="mdiCircleOutline" />
            <v-checkbox v-model="enableTrafficLayer" hide-details class="rounded-xl" background-color="white"
              label="Traffic" :on-icon="mdiCheck" :off-icon="mdiCircleOutline" />
          </v-card>
        </div>
      </div>
    </div>
    <OrderInformation v-if="orderInfo !== null && orderInfo?._id && orderInfo?.orderId" :key="orderInfo?._id"
      :useSingleDrawer="true" :orderId="orderInfo?._id" :text="orderInfo.orderId"
      :driversList="[{ _id: orderInfo.driver._id, fullName: orderInfo.driver.fullName }]" @close="clearOrderInfo" />
    <v-dialog v-model="dialog" max-width="800">
      <v-card>
        <div class="d-flex align-center justify-space-between">
          <v-card-title>Destination Info ({{ dialogData?.length }})</v-card-title>
          <v-btn icon @click="dialog = false" class="mr-2">
            <v-icon>{{ mdiClose }}</v-icon>
          </v-btn>
        </div>
        <v-simple-table dense class="p-0">
          <thead>
            <tr>
              <th class="text-left font-weight-bold">Order Seq</th>
              <th class="text-left font-weight-bold">Order</th>
              <th class="text-left font-weight-bold">Driver</th>
              <th class="text-left font-weight-bold">Duration</th>
              <th class="text-left font-weight-bold">ETA</th>
              <th class="text-left font-weight-bold">Destination</th>
              <th class="text-left font-weight-bold">Status</th>
              <th class="text-left font-weight-bold">Details</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item) in dialogData" :key="item._id">
              <td>
                {{ item.orderSequence }}
              </td>
              <td>
                <nuxt-link :to="`/orders/details/${item._id}`"
                  class="text-black fw-semibold text-decoration-underline">#{{
                    item.orderId }}</nuxt-link>
              </td>
              <td>
                <nuxt-link :to="`/staffs/drivers/details/${item.driver._id}`"
                  class="text-black fw-semibold text-decoration-underline">{{
                    item.driver.fullName }}</nuxt-link>
              </td>
              <td>{{ item.ETADuration }}</td>
              <td>{{ formatTime(item.expectedDeliveryTime) }}</td>
              <td>{{ item.destination }}</td>
              <td class="!w-fit">
                <span :class="{
                  'badge badge-red-1': item.status?.includes('CANCELLED'),
                  'badge badge-yellow-1': item.status?.includes('PROGRESS'),
                  'badge badge-green-1': item.status?.includes('DELIVERED'),
                  'badge badge-blue-1': item.status?.includes('PENDING') || item.status?.includes('RESCHEDULE'),
                }">
                  {{ item.status?.replaceAll('_', ' ') }}
                </span>
              </td>
              <td class="pa-1">
                <i @click="showOrderInfo(item)" class="fa-solid fa-up-right-from-square"></i>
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
import grayscaleStyle from "~/utils/mapStyleConfig";
import { mdiCircleOutline, mdiCheck, mdiPlay, mdiStop, mdiClose } from "@mdi/js";
import { formatTime } from "~/utils/utils";
import OrderInformation from "./OrderInformation.vue";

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
    }
  },
  data() {
    return {
      mdiClose,
      formatTime,
      showMarkerInfoInDialog: undefined,
      dialogData: undefined,
      dialog: false,
      mapLoading: false,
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
      activeInfoWindow: null,
      markers: new Map(),
      directions: new Map(),
      previewsDirections: new Map(),
      routeOnMap: new Map(),
      map: undefined,
      updateMarkerEachTime: 3 * 1000,
      center: { lat: 43.8352, lng: -79.0891 },
      postalCodePolygon: null,
      cityPolygon: null,
      geocoder: null,
      trafficLayer: null,
      redColor: "#FF0000",
      blueColor: "#0000ff",
      greenColor: "#008000",
      yellowColor: "#FFA500",
      greyColor: "#787878",
      whiteColor: "#fff",
      cityAreaColor: "#dd7000",
      onlineTotal: undefined,
      offlineTotal: undefined,
      drivers: [],
      once: true
    };
  },
  watch: {
    showMarkerInfoInDialog(newVal) {
      if (newVal) {
        let x = this.markers.get(newVal);
        if (x) {
          this.dialogData = x.items.sort((a, b) => a.order - b.order);
          if (!this.dialogData || !Array.isArray(this.dialogData)) return [];

          const groups = {};

          for (const item of this.dialogData) {
            const driverName = item.driver?.fullName || 'Unassigned Driver';

            if (!groups[driverName]) {
              groups[driverName] = [];
            }
            groups[driverName].push(item);
          }
          const data = Object.keys(groups).map(driverName => {
            return {
              driverName,
              orders: groups[driverName].sort((a, b) => {
                const timeA = a.ETAValue
                const timeB = b.ETAValue
                return timeA - timeB;
              }).sort((a, b) => {
                return getPriority(a.status) - getPriority(b.status);
              })


            }
          })
          const list = []
          for (const item of data) {
            if (item.orders.length > 0) {
              list.push(...item.orders)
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
    drivers(newVal) {
      if (this.once) {
        this.$emit("driversList", this.drivers);
        this.once = false
      } else return;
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
    center(newVal) {
      this.map.setCenter(newVal);
    },
    enableDirections(newVal) {
      this.updateDirectionsOnMap(newVal);
    },
    updateMarkerEachTime(newVal) {
      // this.interrupt();
      if (this.getInterval) this.stopPolling();

      setTimeout(() => {
        let interval = setInterval(() => {
          this.updateMap(true);
        }, this.updateMarkerEachTime);
        this.$store.commit("pool/interval", interval);
      }, 100);
    },
    updateMapContent(newVal) {
      this.updateMap();
    },
    dateFilter(newVal) {
      this.clearMarkers("dateFilter");
    },
    async driver(newVal) {
      try {
        this.mapLoading = true; // Show loader

        // 1. First clear existing markers
        await this.clearMarkers("Driver");

        // 2. Then fetch new data
        await this.getData();

        // 3. Initialize map if not already done
        if (!this.map) {
          await this.loadGoogleMaps();
        }

        // 4. Update map with new data
        await this.updateMap(false);

        // 5. Set up polling
        this.loadMapData();

        // Update controls
        this.showOfflineMarkers = true;
        this.showOnlineMarkers = true;
        this.renderMarkerControllers += 1;

      } catch (error) {
        console.error("Error updating driver:", error);
      } finally {
        this.mapLoading = false; // Hide loader
      }
    },
    // driver(newVal) {
    //   this.clearMarkers("Driver");
    //   this.showOfflineMarkers = true;
    //   this.showOnlineMarkers = true;
    //   this.renderMarkerControllers += 1;
    //   this.getData();
    //   this.loadGoogleMaps()
    //   this.loadMapData();
    //   this.updateMap();
    // },
    city(newVal) {
      this.clearMarkers("city");
      if (this.cityPolygon) {
        this.cityPolygon.setMap(null);
        this.cityPolygon = null;
      }
      if (newVal && newVal?.length) this.drawCityArea(newVal);
    },
    postalCode(newVal) {
      this.clearMarkers("postalCode");
      if (this.postalCodePolygon) {
        this.postalCodePolygon.setMap(null);
        this.postalCodePolygon = null;
        this.map.setZoom(14);
      }
      if (newVal && newVal?.length) this.drawPostalCodeArea(newVal);
    },
  },
  computed: {
    getInterval() {
      return this.$store.state.pool.interval;
    },
  },
  fetch() {
    this.loadGoogleMaps();
  },
  methods: {
    showOrderInfo(item) {
      this.orderInfo = item
      this.dialogData = null
      this.dialog = false
    },
    clearOrderInfo() {
      this.orderInfo = null;
    },
    async afterCompleteDrawMarkersInMap(e) {
      this.receivePoints = false;
      await this.loadMapData();
    },
    activeFocus(target) {
      let bounds = new google.maps.LatLngBounds();
      let useBounds = false;
      this.markers.forEach((markerInfo) => {
        if (markerInfo.type === "point") {
          markerInfo.items.map((item) => {
            let containLocation = markerInfo?.marker?.getPosition()?.lat();
            if (containLocation != undefined && item?.status?.includes(target)) {
              bounds.extend({
                lat: markerInfo?.marker?.getPosition()?.lat(),
                lng: markerInfo?.marker?.getPosition()?.lng(),
              });
              if (!useBounds) useBounds = true;
            }
          });
        }
      });
      if (useBounds) {
        this.map.fitBounds(bounds);
      }
    },
    updateOrAddItem(array, newItem) {
      // پیدا کردن اندیس آیتم مورد نظر در آرایه
      const index = array.findIndex((item) => item._id === newItem._id);
      if (index !== -1) {
        // اگر آیتم وجود دارد، آن را آپدیت کن
        array[index] = { ...array[index], ...newItem };
      } else {
        // اگر آیتم وجود ندارد، آن را اضافه کن
        array.push(newItem);
      }
    },
    afterReceiveNewPoints(newPoints) {
      newPoints.forEach((point) => {
        let pointKey = `p_${point.destinationLocation.coordinates[1]}_${point.destinationLocation.coordinates[0]}`;
        const pointOnMap = this.markers.get(pointKey);
        const newContent = this.pointBoxInformation({
          distance: "-",
          driverName: point?.driver?.fullName,
          duration: point.ETADuration,
          orderId: point.orderId,
          ETA: formatTime(point.expectedDeliveryTime),
          address: point.address,
          destination: point.destination,
          status: point.status,
        });
        const latLng = {
          lat: point.destinationLocation.coordinates[1],
          lng: point.destinationLocation.coordinates[0],
        };
        if (!pointOnMap) {
          const infoWindow = new google.maps.InfoWindow({
            content: newContent,
          });
          const end = new google.maps.Marker({
            position: latLng,
            map: this.map,
            zIndex: 9999,
            label: {
              text: `#${point?.orderId}`,
              color: this.whiteColor,
            },
          });
          this.updateMarkerColor(point.status, end);
          end.addListener("mouseover", () => {
            if (this.activeInfoWindow) {
              this.activeInfoWindow.close();
            }
            infoWindow.open(this.map, end);
            this.activeInfoWindow = infoWindow;
          });
          end.addListener("click", () => {
            this.showMarkerInfoInDialog = pointKey;
          });
          end.addListener("mouseout", () => {
            // Close only if not hovering over the popup
            setTimeout(() => {
              if (infoWindow.getMap()) {
                const popupElement = document.querySelector(".gm-style-iw");
                const backdropOpen = document.querySelector(".backdrop"); // Check if slider/backdrop is open
                if (!popupElement || (!popupElement.matches(":hover") && !backdropOpen)) {
                  infoWindow.close();
                  this.activeInfoWindow = null;
                }
              }
            }, 3000);
          });
          google.maps.event.addListener(infoWindow, "domready", () => {
            const popupElement = document.querySelector(".gm-style-iw");

            if (popupElement) {
              // Prevent popup from closing while hovered
              popupElement.addEventListener("mouseenter", () => {
                if (this.activeInfoWindow === infoWindow) {
                  infoWindow.open(this.map, end); // Keep popup open
                }
              });

              popupElement.addEventListener("mouseleave", () => {
                // Do not close if slider/backdrop is open
                const backdropOpen = document.querySelector(".backdrop");
                if (!backdropOpen) {
                  infoWindow.close();
                  this.activeInfoWindow = null;
                }
              });
              // Allow clicks on popup elements to work
              popupElement.addEventListener("click", (event) => {
                event.stopPropagation(); // Ensure the map doesn't handle the click
              });
            }
          });

          // Add event to close popup when clicking elsewhere
          google.maps.event.addListener(this.map, "click", () => {
            if (this.activeInfoWindow) {
              infoWindow.close();
              this.activeInfoWindow = null;
            }
          });
          this.markers.set(pointKey, {
            marker: end,
            infoWindow: infoWindow,
            type: "point",
            status: point.status,
            items: [point],
          });
        } else {
          this.updateOrAddItem(pointOnMap.items, point);
          pointOnMap.infoWindow.setContent(newContent);
          this.updateMarkerColor(point.status, pointOnMap.marker);
          if (pointOnMap.items.length > 1)
            pointOnMap.marker.setLabel({
              text: Object.values(pointOnMap.items).map((item) => `#${item?.orderId}`).join(","),
              color: this.whiteColor,
            });
        }
        if (new Date(point.createdAt).getDate() !== new Date().getDate())
          this.drawPathOnMap(point._id, point.status, point.driverPointHistory);
      });
    },
    drawPostalCodeArea(areaCode) {
      this.geocoder.geocode({ address: areaCode }, (results, status) => {
        if (status === "OK" && results.length > 0) {
          const result = results[0];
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
                strokeColor: this.redColor,
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: this.redColor,
                fillOpacity: 0.3,
              });
              this.postalCodePolygon.setMap(this.map);
              this.map.fitBounds(this.postalCodePolygon.getBounds());
              this.map.setZoom(17);
            } catch (error) {
              console.log(error);
            }
          }
        }
      });
    },
    drawCityArea(city) {
      this.geocoder.geocode({ address: city }, (results, status) => {
        if (status === "OK" && results.length > 0) {
          const result = results[0];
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
              this.cityPolygon = new google.maps.Polygon({
                paths: coords,
                strokeColor: this.cityAreaColor,
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: this.cityAreaColor,
                fillOpacity: 0.3,
              });
              this.cityPolygon.setMap(this.map);
              this.map.fitBounds(this.cityPolygon.getBounds());
              this.map.setZoom(17);
            } catch (error) {
              console.log(error);
            }
          }
        }
      });
    },
    afterSearchAddress(position) {
      this.center = {
        lat: position.lat,
        lng: position.lng,
      };
    },
    removeDirection(driverId) {
      const routeKey = `driver_${driverId}`;
      const direction = this.directions.get(routeKey);

      if (direction) {
        direction.directionsRenderer.setMap(null);
        direction.marker?.setMap(null);
        this.directions.delete(routeKey);
      }
    },
    async updateDirectionsOnMap(newVal) {
      const newValue = newVal ? this.map : null;
      this.directions.forEach((direction) => {
        direction.directionsRenderer.setMap(newValue);
        direction.marker.setMap(newValue);
      });
      this.bounds.extend({ lat: location.lat, lng: location.lng });
      preview = location;
    },
    createProgressBar(data) {
      let progressBarHTML = "";
      const totalValue = data.reduce((sum, item) => sum + item.value, 0);

      data.forEach((item) => {
        const width = (item.value / totalValue) * 100;
        progressBarHTML += `<div class="progress-bar ${item.class}" style="width: ${width}%;font-size: 11px;">${item.value}</div>\n`;
      });

      return progressBarHTML;
    },
    async getData() {
      // this.mapLoading = true
      try {
        let url = `/api/v1/dashboard/all-deliveries-map${this.dateFilter}`;
        if (this.driver?.length > 0) url += `&driver=${this.driver}`;
        if (this.city?.length > 0) url += `&city=${this.city}`;
        if (this.postalCode?.length > 0) url += `&destination[eq]=${this.postalCode}`;
        const { data } = await this.$axios({
          url,
          method: "get",
          timeout: 5000,
        });
        if (data.status) {
          this.total = data.data.total;
          this.onlineTotal = data.data.online;
          this.offlineTotal = data.data.offline;
          this.drivers = data.data.drivers;
        } else if (data.message) this.$root.Notification.error(data.message);
      } catch (e) {
        if (e?.response?.data?.message)
          this.$root.Notification.error(e?.response?.data?.message);
        else console.error("An unexpected error occurred. Map: " + e);
      } finally {
        // this.mapLoading = false
      }
    },
    loadGoogleMaps() {
      if (typeof google !== "undefined") {
        this.initMap();
      } else {
        let intervalId = setInterval(() => {
          if (typeof google !== "undefined") {
            this.initMap();
            clearInterval(intervalId);
          }
        }, 100);
      }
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
    async calculateAndDisplayRoute(origin, destination, driver) {
      try {
        const response = await new Promise((resolve, reject) => {
          this.directionsService.route(
            {
              origin: origin,
              destination: destination,
              travelMode: google.maps.TravelMode.DRIVING,
            },
            (result, status) => {
              if (status === "OK") {
                resolve(result);
              } else {
                reject(`Route not found: ${status} `);
              }
            }
          );
        });

        // Create a unique key for each driver's route
        const routeKey = `driver_${driver._id}`;

        let mapHasRoute = this.directions.get(routeKey);
        let infoContent = "";

        if (driver.activeDriverOrder) {
          // Existing order info window content
          var info = response.routes[0].legs[0];
          infoContent = this.pointBoxInformation({
            distance: info?.distance?.text,
            duration: info?.duration?.text,
            driverName: driver.activeDriverOrder.driverName,
            orderId: driver?.activeDriverOrder?.orderId,
            ETA: formatTime(driver?.activeDriverOrder?.expectedDeliveryTime),
            address: driver?.activeDriverOrder?.address,
            destination: driver?.activeDriverOrder?.destination,
            status: driver?.activeDriverOrder?.status,
          });
        } else {
          // Content for drivers without active orders
          infoContent = `
  <div class='rounded-xl'>
          <p>Driver: ${driver.fullName}</p>
          <p>Status: ${driver.isOnline ? 'Online' : 'Offline'}</p>
          <p>No active order</p>
        </div>
  `;
        }

        if (mapHasRoute) {
          mapHasRoute.infoWindow.setContent(infoContent);
          this.updateDirectionColor(
            driver?.activeDriverOrder?.status || 'NO_ORDER',
            mapHasRoute.directionsRenderer
          );
          mapHasRoute.directionsRenderer.setDirections(response); // ✅ update the polyline
        } else {
          var infoWindow = new google.maps.InfoWindow({
            content: infoContent,
          });

          let directionsRenderer = new google.maps.DirectionsRenderer({
            map: this.enableDirections ? this.map : null,
            preserveViewport: true,
            suppressMarkers: true,
          });

          this.updateDirectionColor(
            driver?.activeDriverOrder?.status || 'NO_ORDER',
            directionsRenderer
          );
          directionsRenderer.setDirections(response);

          var end
          let destinationMarkerInfo = this.markers.get(
            `p_${driver.activeDriverOrder?.destinationLocation.coordinates[1]}_${driver.activeDriverOrder.destinationLocation.coordinates[0]}`
          );
          if (destinationMarkerInfo) {
            end = destinationMarkerInfo.marker;
          } else {
            var end = new google.maps.Marker({
              position: destination,
              map: this.map,
              label: {
                text: `${driver.activeDriverOrder?.orderId} `,
                color: this.whiteColor,
              },
            });
          }
          this.updateMarkerColor(driver?.activeDriverOrder?.status, end);
          this.directions.set(routeKey, {
            directionsRenderer,
            marker: end,
            infoWindow: infoWindow,
          });
          end.addListener("mouseover", () => {
            if (this.activeInfoWindow) {
              this.activeInfoWindow.close();
            }
            infoWindow.open(this.map, end);
            this.activeInfoWindow = infoWindow;
          });
          end.addListener("mouseout", () => {
            // Close only if not hovering over the popup
            setTimeout(() => {
              if (infoWindow.getMap()) {
                const popupElement = document.querySelector(".gm-style-iw");
                const backdropOpen = document.querySelector(".backdrop"); // Check if slider/backdrop is open
                if (!popupElement || (!popupElement.matches(":hover") && !backdropOpen)) {
                  infoWindow.close();
                  this.activeInfoWindow = null;
                }
              }
            }, 3000);
          });
          google.maps.event.addListener(infoWindow, "domready", () => {
            const popupElement = document.querySelector(".gm-style-iw");

            if (popupElement) {
              // Prevent popup from closing while hovered
              popupElement.addEventListener("mouseenter", () => {
                if (this.activeInfoWindow === infoWindow) {
                  infoWindow.open(this.map, end); // Keep popup open
                }
              });

              popupElement.addEventListener("mouseleave", () => {
                // Do not close if slider/backdrop is open
                const backdropOpen = document.querySelector(".backdrop");
                if (!backdropOpen) {
                  infoWindow.close();
                  this.activeInfoWindow = null;
                }
              });

              // Allow clicks on popup elements to work
              popupElement.addEventListener("click", (event) => {
                event.stopPropagation(); // Ensure the map doesn't handle the click
              });
            }
          });

          // Add event to close popup when clicking elsewhere
          google.maps.event.addListener(this.map, "click", () => {

            if (this.activeInfoWindow) {
              infoWindow.close();
              this.activeInfoWindow = null;
            }
          });

          this.directions.set(routeKey, {
            directionsRenderer,
            marker: end,
            infoWindow: infoWindow,
          });
        }

        this.updatePointStatus(
          driver?.activeDriverOrder?._id,
          driver?.activeDriverOrder?.status
        );
      } catch (error) {
        console.log(error);
      }
    },
    updatePointStatus(id, status) {
      let point = this.markers.get(id);
      if (point) point.status = status;
      this.markers.set(id, { ...point });
    },
    async initMap() {
      await this.getData();
      this.map = new google.maps.Map(document.getElementById("map"), {
        center: this.center,
        zoom: 9,
        styles: [// Hide city names
          {
            featureType: "administrative.locality",
            elementType: "labels.text",
            stylers: [{ visibility: "off" }]
          },
          // Hide POIs (Points of Interest like shops, restaurants)
          // {
          //   featureType: "poi",
          //   elementType: "all",
          //   stylers: [{ visibility: "off" }]
          // },
          // Hide Transit (bus, train stations)
          {
            featureType: "transit",
            elementType: "all",
            stylers: [{ visibility: "off" }]
          },
          // Optional: Hide road labels
          {
            featureType: "road",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          },
          // Optional: Hide water labels
          {
            featureType: "water",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          }
        ],
        zoomControl: true,
        fullscreenControl: true,
      });
      this.geocoder = new google.maps.Geocoder();
      this.bounds = new google.maps.LatLngBounds();
      this.directionsService = new google.maps.DirectionsService();
      this.receivePoints = true;
      setTimeout(() =>
        this.toggleOnlineMarkers(true)
        , 1500);
    },
    async loadMapData() {
      this.updateMap(false);
      let interval = setInterval(() => {
        this.updateMap(true);
      }, this.updateMarkerEachTime);
      this.$store.commit("pool/interval", interval);
    },
    stopPolling() {
      if (this.getInterval) {
        clearInterval(this.getInterval);
        this.$store.commit("pool/interval", undefined);
      }
    },
    toggleOnlineMarkers(onlineIsActive) {
      this.showOnlineMarkers = onlineIsActive;
      let bounds = new google.maps.LatLngBounds();
      let useBounds = false;

      this.markers.forEach((markerInfo) => {
        // Skip if not a driver marker
        if (markerInfo.type !== "driver") return;

        const isDriverSpecific = this.driver && this.driver !== "" && this.driver !== null;
        const isTargetDriver = isDriverSpecific && markerInfo.driver._id === this.driver;

        // Show/hide logic
        if (isDriverSpecific) {
          // For specific driver view
          if (onlineIsActive && markerInfo.isOnline && isTargetDriver) {
            markerInfo.marker.setMap(this.map);
            bounds.extend(markerInfo.marker.getPosition());
            useBounds = true;
          } else if (!onlineIsActive && markerInfo.isOnline) {
            markerInfo.marker.setMap(null);
          }
        } else {
          // For all drivers view (default)
          if (onlineIsActive) {
            // Show online markers
            if (markerInfo.isOnline) {
              markerInfo.marker.setMap(this.map);
              bounds.extend(markerInfo.marker.getPosition());
              useBounds = true;
            }
          } else {
            // Hide online markers
            if (markerInfo.isOnline) {
              markerInfo.marker.setMap(null);
            }
          }
        }
      });

      if (useBounds) this.map.fitBounds(bounds);
    },
    toggleOfflineMarkers(offlineIsActive) {
      this.showOfflineMarkers = offlineIsActive;
      let bounds = new google.maps.LatLngBounds();
      let useBounds = false;
      this.markers.forEach((markerInfo) => {
        if (markerInfo.type === "driver") {
          if (offlineIsActive) {
            if (!markerInfo.isOnline) {
              markerInfo.marker.setMap(this.map);
              bounds.extend({
                lat: markerInfo.marker.getPosition().lat(),
                lng: markerInfo.marker.getPosition().lng(),
              });
              if (!useBounds) useBounds = true;
            }
          } else {
            if (!markerInfo.isOnline) markerInfo.marker.setMap(null);
          }
        }
      });
      if (useBounds) this.map.fitBounds(bounds);
    },
    createInfoWindow(driver, total, order) {
      let progressPercentage = 0;
      let progressBarContent = "";
      let progressBarActivity = "";
      let etaDisplay = "";

      if (order) {
        etaDisplay = this.formatTime(order?.expectedDeliveryTime);

        if (
          order?.status?.includes("IN_PROGRESS") &&
          order.deliveryStarted &&
          order.ETAValue &&
          order.remainingMinutes !== undefined
        ) {
          const totalMinutes = Math.floor(order.ETAValue / 60);
          const remainingMinutes = order.remainingMinutes || 0;
          const elapsedMinutes = totalMinutes - remainingMinutes;

          progressPercentage =
            totalMinutes > 0
              ? Math.min(Math.max((elapsedMinutes / totalMinutes) * 100, 0), 100)
              : 0;
        }

        if (order?.status?.includes("DELIVERED")) {
          progressBarContent = `<div class="progress-bar rounded-4 bg-green-1" style="width: 100%"></div>`;
          progressBarActivity = `<p class="order-status-text-2 text-green-1">${order?.status}</p>`;
        } else if (
          order?.status?.includes("PENDING") ||
          order?.status?.includes("RESCHEDULE")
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
      let infoContent = `
    <div class="map-popup">
      <div class="map-pop-header">
        <div class="map-pop-header-left">
          <div class="map-pop-dp-holder">
            <img src="${driver?.avatar
          ? `http://api.spamadmin.cloud/files/${driver?.avatar}`
          : "/images/user-placeholder.webp"}"
              width="40" height="40" alt="${driver?.fullName}" class="object-fit-cover w-100 h-100">
          </div>
          <div class="map-pop-cntnt-holder">
            <span class="badge badge-${driver?.isOnline ? "online-1" : "offline-1"}">
              ${driver?.isOnline ? "Online" : "Offline"}
            </span>
            <p class="map-pop-text-1">${driver?.fullName}</p>
          </div>
        </div>`;

      if (order) {
        infoContent += `
        <div class="map-pop-header-right">
          <a class="map-pop-link-1" id="view-order" title="View Order Details">
            <i class="fa-solid fa-up-right-from-square"></i>
          </a>
          <a class="text-link-2" title="Chat with Driver" id="view-chat">
            <img src="/images/chat-icon.png" width="18" height="18" alt="Chat" class="object-fit-cover w-100 h-100">
          </a>
        </div>`;
      }

      infoContent += `</div>`; // Close map-pop-header

      if (order) {
        infoContent += `
      <div class="map-pop-body my-2">
        <div class="order-status-bar d-flex justify-content-between">
          <p class="order-status-text-1">${order.remainingMinutes} minutes left</p>
          ${progressBarActivity}
        </div>
        <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Delivery Progress" style="height: 8px">
          ${progressBarContent}
        </div>
        <p class="order-status-text-1 opacity-75 mt-1">${order?.destination} - #${order?.orderId}</p>
      </div>`;
      }

      infoContent += `
    <div class="map-pop-footer py-2 border-top">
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
    </div>
  </div>`;

      return infoContent;
    },
    iconSelector(status, bearing) {
      if (status) {
        if (status?.includes("IN_PROGRESS")) return `<svg width = "50" height = "50" viewBox = "0 0 39 39" fill = "none" xmlns = "http://www.w3.org/2000/svg" >
              <g transform="rotate(${bearing}, 15, 20)">
                <path d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z" fill="#FFA400" />
                <path d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z" fill="#FFE04A" />
                <path d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z" fill="#FFA400" />
                <path d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z" fill="#E9E8D8" />
                <path d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z" fill="#FFA400" />
                <path d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z" fill="#E9E8D8" />
                <path d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z" fill="#45474A" />
                <path d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z" fill="#45474A" />
                <path d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z" fill="#45474A" />
                <path d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z" fill="#45474A" />
                <path d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z" fill="#45474A" />
                <path d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z" fill="#45474A" />
                <path d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z" fill="#45474A" />
                <path d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z" fill="#45474A" />
              </g>
</svg>
              `;
        else if (status?.includes("CANCELLED")) return `<svg width = "50" height = "50" viewBox = "0 0 39 39" fill = "none" xmlns = "http://www.w3.org/2000/svg" >
              <g transform="rotate(${bearing}, 15, 20)">
                <path
                  d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z"
                  fill="#d32d2d" />
                <path
                  d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z"
                  fill="#e85454" />
                <path
                  d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z"
                  fill="#d32d2d" />
                <path
                  d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z"
                  fill="#d32d2d" />
                <path
                  d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z"
                  fill="#45474A" />
                <path
                  d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z"
                  fill="#45474A" />
                <path
                  d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z"
                  fill="#45474A" />
                <path
                  d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z"
                  fill="#45474A" />
                <path
                  d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z"
                  fill="#45474A" />
                <path
                  d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z"
                  fill="#45474A" />
              </g>
</svg>
              `;
        else if (status?.includes("DELIVERED")) return `<svg width = "50" height = "50" viewBox = "0 0 39 39" fill = "none" xmlns = "http://www.w3.org/2000/svg" >
              <g transform="rotate(${bearing}, 15, 20)">
                <path
                  d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z"
                  fill="#15da57" />
                <path
                  d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z"
                  fill="#7be69f" />
                <path
                  d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z"
                  fill="#15da57" />
                <path
                  d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z"
                  fill="#15da57" />
                <path
                  d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z"
                  fill="#45474A" />
                <path
                  d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z"
                  fill="#45474A" />
                <path
                  d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z"
                  fill="#45474A" />
                <path
                  d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z"
                  fill="#45474A" />
                <path
                  d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z"
                  fill="#45474A" />
                <path
                  d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z"
                  fill="#45474A" />
              </g>
</svg>
              `;
        else return `<svg width="50" height="50" viewBox="0 0 39 39" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(${bearing}, 15, 20)">
        <path
            d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z"
            fill="#0952e3" />
        <path
            d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z"
            fill="#0066FF" />
        <path
            d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z"
            fill="#0952e3" />
        <path
            d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z"
            fill="#E9E8D8" />
        <path
            d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z"
            fill="#0952e3" />
        <path
            d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z"
            fill="#E9E8D8" />
        <path
            d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z"
            fill="#45474A" />
        <path
            d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z"
            fill="#45474A" />
        <path
            d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z"
            fill="#45474A" />
        <path
            d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z"
            fill="#45474A" />
        <path
            d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z"
            fill="#45474A" />
        <path
            d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z"
            fill="#45474A" />
        <path
            d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z"
            fill="#45474A" />
        <path
            d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z"
            fill="#45474A" />
    </g>
</svg>`;
      }
      return `<svg width = "50" height = "50" viewBox = "0 0 39 39" fill = "none" xmlns = "http://www.w3.org/2000/svg" >
              <g transform="rotate(${bearing}, 15, 20)">
                <path
                  d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z"
                  fill="#2e2e2e" />
                <path
                  d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z"
                  fill="#363333" />
                <path
                  d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z"
                  fill="#2e2e2e" />
                <path
                  d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z"
                  fill="#2e2e2e" />
                <path
                  d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z"
                  fill="#45474A" />
                <path
                  d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z"
                  fill="#45474A" />
                <path
                  d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z"
                  fill="#45474A" />
                <path
                  d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z"
                  fill="#45474A" />
                <path
                  d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z"
                  fill="#45474A" />
                <path
                  d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z"
                  fill="#45474A" />
              </g>
</svg> `;
    },
    async updateMap(load) {
      if (load) await this.getData();

      this.drivers.forEach((item) => {
        const newPosition = new google.maps.LatLng(item.driver.lat, item.driver.lng);
        const icon = this.iconSelector(item.order?.status, item.driver.bearing);
        const newContent = this.createInfoWindow(item.driver, item.total, item.order);
        let markerInfo = this.markers.get(item.driver._id);
        const iconUrl = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(icon);
        if (markerInfo) {
          // ✅ Update existing marker
          const marker = markerInfo.marker;

          marker.setPosition(newPosition);
          // Combine icon options into one consistent call
          marker.setIcon({
            url: iconUrl,
            scaledSize: new google.maps.Size(40, 40),
            anchor: new google.maps.Point(19, 19),
          });

          // Optional: If rotation is needed, SVG must handle it via transform
          let iconObj = marker.getIcon();
          if (iconObj && typeof iconObj === "object") {
            iconObj.rotation = item.driver.bearing;
            marker.setIcon(iconObj); // Update with new bearing
          }

          markerInfo.infoWindow.setContent(newContent);
          markerInfo.isOnline = item.driver.isOnline;
        } else {
          // ✅ Create new marker
          const marker = new google.maps.Marker({
            position: newPosition,
            title: item.driver.name,
            icon: {
              url: iconUrl,
              scaledSize: new google.maps.Size(40, 40),
              anchor: new google.maps.Point(19, 19),
            },
          });

          const infoWindow = new google.maps.InfoWindow({
            content: newContent,
          });

          this.markers.set(item.driver._id, {
            marker,
            infoWindow,
            isOnline: item.driver.isOnline,
            driver: item.driver,
            type: "driver",
          });

          markerInfo = this.markers.get(item.driver._id);
        }
        if (item.order) {
          const todayInProgress = item.order.status.includes('PROGRESS') && new Date(item.order.expectedDeliveryTime).getDate() === new Date().getDate();
          if (todayInProgress) {
            this.calculateAndDisplayRoute(
              {
                lat: item.driver.lat,
                lng: item.driver.lng
              },
              item.order ? {
                lat: item.order.lat,
                lng: item.order.lng
              } : {
                // Fallback position if no order (could be driver's home or last location)
                lat: item.driver.lat,
                lng: item.driver.lng
              },
              item.driver
            )
          }
        }
        // ✅ Add listeners only once for new or updated markers
        const marker = markerInfo.marker;

        marker.addListener("mouseover", () => {
          if (this.activeInfoWindow) this.activeInfoWindow.close();
          markerInfo.infoWindow.open(this.map, marker);
          this.activeInfoWindow = markerInfo.infoWindow;
        });

        marker.addListener("mouseout", () => {
          setTimeout(() => {
            const popupElement = document.querySelector(".gm-style-iw");
            const backdropOpen = document.querySelector(".backdrop");

            if (
              markerInfo?.infoWindow?.getMap() &&
              (!popupElement || (!popupElement.matches(":hover") && !backdropOpen))
            ) {
              markerInfo.infoWindow.close();
              this.activeInfoWindow = null;
            }
          }, 3000);
        });

        google.maps.event.addListener(markerInfo.infoWindow, "domready", () => {
          const popupElement = document.querySelector(".gm-style-iw");
          const viewOrder = document.getElementById("view-order");
          const viewChat = document.getElementById("view-chat");
          if (viewOrder) {
            viewOrder.addEventListener("click", () => {
              const payload = {
                driverChatId: item.driver._id,
                orderId: item.order?._id,
                orderNumber: item.order?.orderId,
              };
              this.$emit("openOrder", payload);
            });
          }

          if (viewChat) {
            viewChat.addEventListener("click", () => {
              if (item.order) this.$emit("openChat", item.order._id);
            });
          }

          if (popupElement) {
            popupElement.addEventListener("mouseenter", () => {
              if (this.activeInfoWindow === markerInfo.infoWindow) {
                markerInfo.infoWindow.open(this.map, marker);
              }
            });

            popupElement.addEventListener("mouseleave", () => {
              const backdropOpen = document.querySelector(".backdrop");
              if (!backdropOpen) {
                markerInfo.infoWindow.close();
                this.activeInfoWindow = null;
              }
            });

            popupElement.addEventListener("click", (e) => {
              e.stopPropagation();
            });
          }
        });

        google.maps.event.addListener(this.map, "click", () => {
          if (this.activeInfoWindow) {
            markerInfo.infoWindow.close();
            this.activeInfoWindow = null;
          }
        });
      });
    },
    updateDirectionColor(status, directionsRenderer) {
      directionsRenderer.setOptions
      let color = "";
      switch (status) {
        case "QUEUE":
        case "PENDING_ORDER":
        case "PENDING_COLLECTION":
        case "PENDING_DELAY":
        case "PENDING_ROLL_OVER":
        case "RESCHEDULE":
        case "RESCHEDULE_REQUEST":
          color = this.blueColor;
          break;
        case "ORDER_IN_PROGRESS":
        case "IN_PROGRESS_COLLECTION":
        case "IN_PROGRESS_DELAY":
        case "IN_PROGRESS_ROLL_OVER":
          color = this.yellowColor;
          break;

        case "DELIVERED_ON_TIME":
        case "DELIVERED_DELAYED":
        case "DELIVERED_ROLL_OVER":
          color = this.greenColor;
          break;

        case "CANCELLED_BY_DRIVER":
        case "CANCELLED_BY_DISPATCHER":
        case "CANCELLED_BY_CLIENT":
          color = this.redColor;
          break;
      }
      directionsRenderer.setOptions({
        map: this.map,
        polylineOptions: {
          strokeColor: color,
          strokeOpacity: 1.0,
          strokeWeight: 5,
        },
      });
    },
    updateMarkerRotation(marker, bearing) {
      const icon = marker.getIcon();
      icon.rotation = bearing
      marker.setIcon(icon);
    },
    updateMarkerColor(status, marker) {
      switch (status) {
        case "QUEUE":
        case "PENDING_ORDER":
        case "PENDING_COLLECTION":
        case "PENDING_DELAY":
        case "PENDING_ROLL_OVER":
        case "RESCHEDULE":
        case "RESCHEDULE_REQUEST":
          // Handle PENDING_ROLL_OVER
          marker.setIcon({
            path: google.maps.SymbolPath.CIRCLE,
            scale: 20,
            fillColor: this.blueColor,
            fillOpacity: 1.0,
            strokeWeight: 2,
            strokeColor: this.blueColor,
          });
          break;

        case "ORDER_IN_PROGRESS":
        case "IN_PROGRESS_COLLECTION":
        case "IN_PROGRESS_DELAY":
        case "IN_PROGRESS_ROLL_OVER":
          marker.setIcon({
            path: google.maps.SymbolPath.CIRCLE,
            scale: 20,
            fillColor: this.yellowColor,
            fillOpacity: 1.0,
            strokeWeight: 2,
            strokeColor: this.yellowColor,
          });
          break;

        case "DELIVERED_ON_TIME":
        case "DELIVERED_DELAYED":
        case "DELIVERED_ROLL_OVER":
        case "DELIVERED_COLLECTION":
          marker.setIcon({
            path: google.maps.SymbolPath.CIRCLE,
            scale: 20,
            fillColor: this.greenColor,
            fillOpacity: 1.0,
            strokeWeight: 2,
            strokeColor: this.greenColor,
          });
          break;

        case "CANCELLED_BY_DRIVER":
        case "CANCELLED_BY_DISPATCHER":
        case "CANCELLED_BY_CLIENT":
        case "CANCELLED_BY_SYSTEM":
          marker.setIcon({
            path: google.maps.SymbolPath.CIRCLE,
            scale: 20,
            fillColor: this.redColor,
            fillOpacity: 1.0,
            strokeWeight: 2,
            strokeColor: this.redColor,
          });
          break;
      }
    },
    interrupt() {
      if (this.getInterval) this.stopPolling();
      else
        setTimeout(() => {
          let interval = setInterval(() => {
            this.updateMap(true);
          }, this.updateMarkerEachTime);
          this.$store.commit("pool/interval", interval);
        }, 100);
    },
    // routeCoordinates [{lat:1,lng:1}]
    drawPathOnMap(id, status, routeCoordinates) {
      let route = this.routeOnMap.get(id);
      if (route) return;
      let color;
      switch (status) {
        case "QUEUE":
        case "PENDING_ORDER":
        case "PENDING_COLLECTION":
        case "PENDING_DELAY":
        case "PENDING_ROLL_OVER":
        case "RESCHEDULE":
        case "RESCHEDULE_REQUEST":
          color = this.blueColor;
          break;

        case "ORDER_IN_PROGRESS":
        case "IN_PROGRESS_COLLECTION":
        case "IN_PROGRESS_DELAY":
        case "IN_PROGRESS_ROLL_OVER":
          color = this.yellowColor;
          break;

        case "DELIVERED_ON_TIME":
        case "DELIVERED_DELAYED":
        case "DELIVERED_ROLL_OVER":
        case "DELIVERED_COLLECTION":
          color = this.greenColor;
          break;

        case "CANCELLED_BY_DRIVER":
        case "CANCELLED_BY_DISPATCHER":
        case "CANCELLED_BY_CLIENT":
        case "CANCELLED_BY_SYSTEM":
          color = this.redColor;
          break;

        default:
          color = "#abf12d";
          break;
      }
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
    async clearMarkers() {
      this.receivePoints = false;
      // Clear markers
      this.markers.forEach((markerInfo) => {
        markerInfo?.marker?.setMap(null);
      });
      this.markers.clear();

      // Clear routes
      this.routeOnMap.forEach((route) => {
        route.setMap(null);
      });
      this.routeOnMap.clear();

      // Clear directions more thoroughly
      this.directions.forEach((direction) => {
        direction.directionsRenderer.setMap(null);
        direction.marker?.setMap(null);
      });
      this.directions.clear();

      this.receivePoints = true;
      await this.getData();
    }
  },
};
</script>