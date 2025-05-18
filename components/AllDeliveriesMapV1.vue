<template>
  <div class="col-12 mb-4">
    <div class="card rounded-4 overflow-hidden">
      <div id="map-holder-1" class="map-holder-1 position-relative">
        <div id="map" class="dmap-1 w-100"></div>
        <orders-point
          v-if="receivePoints"
          :defaultQuery="dateFilter"
          :driver="driver"
          :postalCode="postalCode"
          :city="city"
          @points="afterReceiveNewPoints"
          @complete="afterCompleteDrawMarkersInMap"
        />
        <map-header :total="total" @update="activeFocus" />
        <div class="map-holder-1-info-holder-2">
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

          <search-address-on-map
            v-if="geocoder"
            :geocoder="geocoder"
            @update="afterSearchAddress"
          />
          <v-card
            class="d-flex white align-start justify-center flex-column pa-1 rounded-xl pt-2 mb-1"
            outlined
            flat
            max-width="200"
          >
            <div class="d-flex align-center justify-center">
              <v-select
                v-model="updateMarkerEachTime"
                :items="[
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
                ]"
                :menu-props="{
                  nudgeBottom: 50 + 'px',
                  zIndex: 999,
                  rounded: 'xl',
                }"
                item-text="title"
                item-value="value"
                outlined
                label="Update Map Timer"
                class="rounded-xl mt-2"
                dense
                hide-details
              />
              <v-btn
                icon
                outlined
                class="mx-1 my-0 py-0 rounded-xl"
                large
                @click="interrupt"
              >
                <v-icon v-if="!getInterval">{{ mdiPlay }}</v-icon>
                <v-icon color="success" v-else>{{ mdiStop }}</v-icon>
              </v-btn>
            </div>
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
    </div>
    <v-dialog v-model="dialog" max-width="800">
      <v-card>
        <div class="d-flex align-center justify-space-between">
          <v-card-title>Destination Info ({{ dialogData?.length }})</v-card-title>
          <v-btn icon @click="dialog = false" class="mr-2">
            <v-icon>{{ mdiClose }}</v-icon>
          </v-btn>
        </div>
        <v-list>
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left font-weight-bold">Order</th>
                  <!-- <th class="text-left font-weight-bold">Distance</th> -->
                  <th class="text-left font-weight-bold">Duration</th>
                  <th class="text-left font-weight-bold">Driver</th>
                  <th class="text-left font-weight-bold">ETA</th>
                  <!-- <th class="text-left font-weight-bold">Address</th> -->
                  <th class="text-left font-weight-bold">Destination</th>
                  <th class="text-left font-weight-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in dialogData" :key="item._id">
                  <td class="fw-medium">
                    <nuxt-link
                      :to="`/orders/details/${item._id}`"
                      class="text-black fw-semibold text-decoration-underline"
                      >#{{ item.orderId }}</nuxt-link
                    >
                  </td>
                  <!-- <td class="fw-medium text-no-wrap">{{ item.distance }}</td> -->
                  <td class="fw-medium text-no-wrap">{{ item.ETADuration }}</td>
                  <td class="fw-medium text-no-wrap">
                    <nuxt-link :to="`/staffs/drivers/details/${item?.driver?._id}`">
                      {{ item?.driver?.fullName }}
                    </nuxt-link>
                  </td>
                  <td class="fw-medium text-no-wrap">{{ item.ETAValue }}</td>
                  <!-- <td class="fw-medium text-no-wrap">{{ item.address }}</td> -->
                  <td class="fw-medium text-no-wrap">{{ item.destination }}</td>
                  <td class="fw-medium text-no-wrap">
                    <span
                      :class="{
                        'badge badge-red-1': item.status?.includes('CANCELLED'),
                        'badge badge-yellow-1': item.status?.includes('PROGRESS'),
                        'badge badge-green-1': item.status?.includes('DELIVERED'),
                        'badge badge-blue-1': item.status?.includes('PENDING'),
                      }"
                    >
                      {{ item.status?.replaceAll("_", " ") }}</span
                    >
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
import grayscaleStyle from "~/utils/mapStyleConfig";
import { mdiCircleOutline, mdiCheck, mdiPlay, mdiStop, mdiClose } from "@mdi/js";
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
  },
  data() {
    return {
      mdiClose,
      showMarkerInfoInDialog: undefined,
      dialogData: undefined,
      dialog: false,
      mdiPlay,
      mdiStop,
      mdiCircleOutline,
      mdiCheck,
      showOnlineMarkers: true,
      showOfflineMarkers: true,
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
    };
  },
  watch: {
    showMarkerInfoInDialog(newVal) {
      if (newVal) {
        let x = this.markers.get(newVal);
        if (x) {
          this.dialogData = x.items.sort((a, b) => a.order - b.order);
          this.dialog = true;
        }
      }
      setTimeout(() => {
        this.showMarkerInfoInDialog = undefined;
      }, 200);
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
    driver(newVal) {
      this.showOfflineMarkers = true;
      this.showOnlineMarkers = true;
      this.renderMarkerControllers += 1;
      this.clearMarkers("Driver");
    },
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
      this.directions.forEach((directionInfo) => {
        if (directionInfo?.status?.includes(target)) {
          bounds.extend({
            lat: directionInfo.marker.getPosition().lat(),
            lng: directionInfo.marker.getPosition().lng(),
          });
          if (!useBounds) useBounds = true;
        }
      });
      if (useBounds) this.map.fitBounds(bounds);
      else this.$root.Notification.error(" This State Not Found ");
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
        let pointKey = `p_${point.destination}`;
        const pointOnMap = this.markers.get(pointKey);

        const newContent = this.pointBoxInformation({
          distance: "-",
          driverName: point?.driver?.fullName,
          duration: point.ETADuration,
          orderId: point.orderId,
          ETA: point.ETA,
          address: point.address,
          destination: point.destination,
          status: point.status,
          orderIdentifier: point?._id,
          driverIdentifier: point?.driver?._id,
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
            const viewOrder = document.getElementById("view-order");
            const viewChat = document.getElementById("view-chat");

            if (popupElement) {
              if (viewOrder)
                viewOrder.addEventListener("click", () => {
                  let payload = {};
                  if (point?.driver) payload.driverChatId = point.driver?._id;
                  if (point) {
                    payload.orderId = point._id;
                    payload.orderNumber = point.orderId;
                  }
                  this.$emit("openOrder", payload);
                });
              if (viewChat)
                viewChat.addEventListener("click", () => {
                  if (point) this.$emit("openChat", point._id);
                });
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
          // pointOnMap.marker.
          pointOnMap.infoWindow.setContent(newContent);
          this.updateMarkerColor(point.status, pointOnMap.marker);
          if (pointOnMap.items.length > 1)
            pointOnMap.marker.setLabel({
              text: `+${pointOnMap.items.length - 1}`,
              color: this.whiteColor,
            });
        }
        // if (this.enableDirections)
        //   this.drawPathOnMap(point._id, point.status, point.driverPointHistory);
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
    updateDirectionsOnMap(newVal) {
      const newValue = newVal ? this.map : null;
      this.directions.forEach((direction) => {
        direction.directionsRenderer.setMap(newValue);
        direction.marker.setMap(newValue);
      });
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
        else this.$root.Notification.error("An unexpected error occurred. Map");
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
      // orderIdentifier
      // driverIdentifier
      let output = `<div class='rounded-xl'>`;
      if (body.driverIdentifier) {
        output += `
                <div class="map-pop-header-right">
                  <a class="map-pop-link-1" id="view-order" title="View Order Details">
                    <i class="fa-solid fa-up-right-from-square"></i>
                  </a>
                  <a class="text-link-2" title="Chat with Driver" id="view-chat" ">
                    <img src="/images/chat-icon.png" width="18" height="18" alt="Chat" class="object-fit-cover w-100 h-100">
                  </a>
                </div>
                `;
      }
      output += `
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
      return output;
    },
    async calculateAndDisplayRoute(origin, destination, order) {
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
                reject(`Route not found: ${status}`);
              }
            }
          );
        });
        var info = response.routes[0].legs[0];
        let newContent = this.pointBoxInformation({
          distance: info?.distance?.text,
          duration: info?.duration?.text,
          driverName: order.driverName,
          orderId: order?.activeDriverOrder?.orderId,
          ETA: order?.activeDriverOrder?.ETA,
          address: order?.activeDriverOrder?.address,
          destination: order?.activeDriverOrder?.destination,
          status: order?.activeDriverOrder?.status,
        });

        let mapHasRoute = this.directions.get(order.directionKey);
        if (mapHasRoute) {
          mapHasRoute.infoWindow.setContent(newContent);
          this.updateDirectionColor(
            order?.activeDriverOrder?.status,
            mapHasRoute.directionsRenderer
          );
        } else {
          var infoWindow = new google.maps.InfoWindow({
            content: newContent,
          });
          let directionsRenderer = new google.maps.DirectionsRenderer({
            map: this.enableDirections ? this.map : null,
            preserveViewport: true,
            suppressMarkers: true,
          });
          this.updateDirectionColor(order?.activeDriverOrder?.status, directionsRenderer);

          directionsRenderer.setDirections(response);

          var end;
          let destinationMarkerInfo = this.markers.get(
            `p_${order.activeDriverOrder?.destination}`
          );
          if (destinationMarkerInfo) {
            end = destinationMarkerInfo.marker;
          } else {
            var end = new google.maps.Marker({
              position: destination,
              map: this.map,
              label: {
                text: `${order.activeDriverOrder?.orderId}`,
                color: this.whiteColor,
              },
            });
          }
          this.updateMarkerColor(order?.activeDriverOrder?.status, end);

          this.directions.set(order.directionKey, {
            directionsRenderer,
            marker: end,
            infoWindow: infoWindow,
            status: order?.activeDriverOrder?.status,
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
            const viewOrder = document.getElementById("view-order");
            const viewChat = document.getElementById("view-chat");
            if (popupElement) {
              if (viewOrder)
                viewOrder.addEventListener("click", () => {
                  let payload = {};
                  if (order.driver) payload.driverChatId = order.driver?._id;
                  if (order) {
                    payload.orderId = order._id;
                    payload.orderNumber = order.orderId;
                  }
                  this.$emit("openOrder", payload);
                });
              if (viewChat)
                viewChat.addEventListener("click", () => {
                  if (order) this.$emit("openChat", order._id);
                });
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
        }
        this.updatePointStatus(
          order?.activeDriverOrder?._id,
          order?.activeDriverOrder?.status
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
        styles: grayscaleStyle,
        zoomControl: true,
        fullscreenControl: true,
      });
      this.geocoder = new google.maps.Geocoder();
      // this.map.setCenter(newVal);
      // this.bounds = new google.maps.LatLngBounds();
      this.directionsService = new google.maps.DirectionsService();

      this.receivePoints = true;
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
        if (markerInfo.type === "driver") {
          if (onlineIsActive) {
            if (markerInfo.isOnline) {
              markerInfo.marker.setMap(this.map);
              bounds.extend({
                lat: markerInfo.marker.getPosition().lat(),
                lng: markerInfo.marker.getPosition().lng(),
              });
              if (!useBounds) useBounds = true;
            }
          } else {
            if (markerInfo.isOnline) markerInfo.marker.setMap(null);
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
      if (useBounds && !this.showOnlineMarkers) this.map.fitBounds(bounds);
    },

    createInfoWindow(driver, total, order) {
      let progressBarContent = "";
      if (order?.status?.includes("DELIVERED")) {
        progressBarContent = `<div class="progress-bar rounded-4 bg-green-1" style="width: 100%"></div>`;
      } else if (order?.status?.includes("PENDING")) {
        progressBarContent = `<div class="progress-bar rounded-4 bg-blue-1" style="width: 0%"></div>`;
      } else if (order?.status?.includes("IN_PROGRESS")) {
        progressBarContent = `<div class="progress-bar rounded-4 bg-orange-1" style="width: 70%"></div>`;
      } else if (order?.status?.includes("CANCELLED")) {
        progressBarContent = `<div class="progress-bar rounded-4 bg-red-1" style="width: 100%"></div>`;
      }
      let progressBarActivity = "";
      if (order?.status?.includes("DELIVERED")) {
        progressBarActivity = `<p class="order-status-text-2 text-green-1">${order?.status}</p>`;
      } else if (order?.status?.includes("PENDING")) {
        progressBarActivity = `<p class="order-status-text-2 text-blue-1">${order?.status}</p>`;
      } else if (order?.status?.includes("IN_PROGRESS")) {
        progressBarActivity = `<p class="order-status-text-2 text-orange-1">${order?.status}</p>`;
      } else if (order?.status?.includes("CANCELLED")) {
        progressBarActivity = `<p class="order-status-text-2 text-red-1">${order?.status}</p>`;
      }
      let progressBarLineContent = this.createProgressBar([
        {
          class: "bg-blue-1 fw-medium", // pending
          value: total?.pending || 0,
        },
        {
          class: "bg-orange-1 fw-medium", //in-progress
          value: total?.inProgress || 0,
        },
        {
          class: "bg-green-1 fw-medium", //delivered
          value: total?.delivered || 0,
        },
        {
          class: "bg-red-1 fw-medium", //cancelled
          value: total?.cancelled || 0,
        },
      ]);
      let infoContent = `
                        <div class="map-popup">
                            <div class="map-pop-header">
                                <div class="map-pop-header-left">
                                    <div class="map-pop-dp-holder">
                                         <img src="${
                                           driver?.avatar
                                             ? `http://api.spamadmin.cloud/files/${driver?.avatar}`
                                             : "/images/user-placeholder.webp"
                                         }" width="40" height="40" alt="${
        driver?.fullName
      }" class="object-fit-cover w-100 h-100">

                                    </div>
                                    <div class="map-pop-cntnt-holder d-flex align-start justify-center flex-column">
                                        <span class="badge badge-${(driver?.isOnline
                                          ? "Online"
                                          : "Offline"
                                        ).toLowerCase()}-1">${
        driver?.isOnline ? "Online" : "Offline"
      }</span>
                                        <a href="/staffs/drivers/details/${
                                          driver._id
                                        }" class="map-pop-text-1">${driver?.fullName}</a>
                                    </div>
                                </div>


                    `;
      if (order)
        infoContent += `<div class="map-pop-header-right">
                                  <a class="map-pop-link-1" id="view-order" title="View Order Details">
                                    <i class="fa-solid fa-up-right-from-square"></i>
                                  </a>
                                  <a class="text-link-2" title="Chat with Driver" id="view-chat" ">
                                      <img src="/images/chat-icon.png" width="18" height="18" alt="Chat" class="object-fit-cover w-100 h-100">
                                  </a>
                                </div>`;
      infoContent += `</div>`;

      if (order)
        infoContent += `
                    <div class="map-pop-body my-2">
                                <div class="order-status-bar d-flex justify-content-between">
                                    <p class="order-status-text-1">ETA: ${order?.ETA}</p>
                                    ${progressBarActivity}
                                </div>
                                <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Driver Name 1" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 8px">
                                    ${progressBarContent}
                                </div>
                                <p class="order-status-text-1 opacity-75 mt-1">${order?.destination}-#${order?.orderId}</p>
                            </div>

                    `;

      infoContent += `
                    <div class="map-pop-footer py-2 border-top">
                                <p class="map-pop-text-2"><img src="/images/solar_box-linear.svg" width="18" alt="Orders" class="me-1">Total Orders (${
                                  total?.total || 0
                                })</p>
                                <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Driver Name 1" aria-valuemin="0" aria-valuemax="100" style="height: 15px">

                                    ${progressBarLineContent}
                                </div>
                                <div class="d-flex flex-wrap mt-1">
                                    <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1"><span class="d-inline me-1 bg-blue-1" style="width:6px; height:6px; border-radius: 100%"></span> Pending</p>
                                    <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1"><span class="d-inline me-1 bg-orange-1" style="width:6px; height:6px; border-radius: 100%"></span> In-Progress</p>
                                    <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1"><span class="d-inline me-1 bg-green-1" style="width:6px; height:6px; border-radius: 100%"></span> Delivered</p>
                                    <p class="map-pop-text-3 d-flex align-items-center flex-grow-1"><span class="d-inline me-1 bg-red-1" style="width:6px; height:6px; border-radius: 100%"></span> Canceled</p>
                                </div>
                            </div>
                    </div>`;

      return infoContent;
    },

    iconSelector(status) {
      if (status) {
        if (status?.includes("IN_PROGRESS")) return "car-icon-in-progress.png";
        else if (status?.includes("CANCELLED")) return "car-icon-cancelled.png";
        else if (status?.includes("DELIVERED")) return "car-icon-delivered.png";
        else return "car-icon-pending.png";
      }
      return "car-icon-with-not-orders.png";
    },
    async updateMap(load) {
      if (load) this.getData();
      this.drivers.forEach((item) => {
        let newPosition = new google.maps.LatLng(item.driver.lat, item.driver.lng);
        let icon = this.iconSelector(item.order?.status);
        // Create InfoWindow
        let newContent = this.createInfoWindow(item.driver, item.total, item.order);
        // let pointKey = `p_${point.destination}`;
        let markerInfo = this.markers.get(item.driver._id);
        // item.driver.bearing
        if (markerInfo) {
          // marker exists and update
          markerInfo.marker.setPosition(newPosition);

          // var icon = ;
          // 1. type of the icon should be svg
          // 2. then try to rotate the svg to show the right angle/rotation
          markerInfo.marker.setIcon(`/images/${icon}`);
          // markerInfo.marker.setOptions({
          //   icon: {
          //     url: `/images/car.svg`,
          //     scale: 6,
          //     fillColor: "red",
          //     fillOpacity: 0.8,
          //     strokeWeight: 2,
          //     rotation: item.driver.bearing,
          //   },
          // });
          // markerInfo.marker.setIcon({
          //   url: `/images/car.svg`,
          //   // scaledSize: new google.maps.Size(40, 40), // تنظیم اندازه آیکن
          //   rotation: item.driver.bearing,
          //   // anchor: new google.maps.Point(19, 19),
          // });
          // let icon = markerInfo.marker.getIcon();
          // console.log(icon);
          // icon.rotation = item.driver.bearing;
          // markerInfo.marker.setIcon(icon);
          // console.log("update", item.driver.bearing);
          markerInfo.infoWindow.setContent(newContent);
          markerInfo.isOnline = item.driver.isOnline;
        } else {
          // console.log("init bearing", item.driver.bearing);
          this.markers.set(item.driver._id, {
            marker: new google.maps.Marker({
              position: newPosition,
              title: item.driver.name,
              icon: {
                url: `/images/${icon}`,
                // icon should be svg to working properly
                rotation: item.driver.bearing,
              },
            }),
            infoWindow: new google.maps.InfoWindow({
              content: newContent,
            }),
            isOnline: item.driver.isOnline,
            type: "driver",
          });
          markerInfo = this.markers.get(item.driver._id);
          // const customMarker ;
        }
        // this.updateMarkerRotation(markerInfo.marker, item.driver.bearing);
        if (this.showDriver) {
          if (this.showOnlineMarkers && markerInfo.isOnline)
            markerInfo.marker.setMap(this.map);
          if (this.showOfflineMarkers && !markerInfo.isOnline)
            markerInfo.marker.setMap(this.map);
        } else markerInfo.marker.setMap(null);
        let pd = this.previewsDirections.get(item.driver._id);
        let directionKey = `${item?.driver._id}_${item?.order?.destination}`;
        let newDestination = item?.order?.destination + "";
        if (pd !== newDestination) {
          let pdk = `${item.driver._id}_${pd}`;
          let pdkE = this.directions.get(pdk);
          if (pdkE) {
            pdkE.marker.setMap(null);
            pdkE.directionsRenderer.setMap(null);
            this.directions.delete(pdk);
          }
        }
        let mapHaveDirection = this.directions.get(directionKey);
        // let pointInfo = item.order ? this.markers.get(item.order?._id) : null;
        if (
          item?.order &&
          !mapHaveDirection &&
          this.showDriver &&
          this.enableDirections
        ) {
          // 2. if update clear last direction
          this.calculateAndDisplayRoute(
            { lat: item.driver.lat, lng: item.driver.lng },
            {
              lat: item.order.lat,
              lng: item.order.lng,
            },
            {
              activeDriverOrder: item?.order,
              directionKey: directionKey,
              driverName: item.driver?.fullName,
            }
          );

          this.previewsDirections.set(item.driver._id, item?.order.destination);

          // if (pointInfo) {
          //   pointInfo.marker.setMap(null);
          //   this.markers.delete(item.order._id);
          // }
        } else if (mapHaveDirection) {
          // console.log("update direction icon ", item.order.status, item.order.orderId);
          this.updateMarkerColor(item.order.status, mapHaveDirection.marker);
          this.updateDirectionColor(
            item.order.status,
            mapHaveDirection.directionsRenderer
          );
          // if (pointInfo) {
          //   pointInfo.marker.setMap(null);
          //   this.markers.delete(item.order._id);
          // }
        }

        // Add event listeners for interactive popups
        markerInfo.marker.addListener("mouseover", () => {
          if (this.activeInfoWindow) {
            this.activeInfoWindow.close();
          }
          markerInfo.infoWindow.open(this.map, markerInfo.marker);
          this.activeInfoWindow = markerInfo.infoWindow;
        });
        markerInfo.marker.addListener("mouseout", () => {
          // Close only if not hovering over the popup
          setTimeout(() => {
            if (markerInfo?.infoWindow?.getMap()) {
              const popupElement = document.querySelector(".gm-style-iw");
              const backdropOpen = document.querySelector(".backdrop"); // Check if slider/backdrop is open
              if (!popupElement || (!popupElement.matches(":hover") && !backdropOpen)) {
                markerInfo?.infoWindow?.close();
                this.activeInfoWindow = null;
              }
            }
          }, 3000);
        });

        // Keep popup open on hover and allow interaction
        google.maps.event.addListener(markerInfo.infoWindow, "domready", () => {
          const popupElement = document.querySelector(".gm-style-iw");
          const viewOrder = document.getElementById("view-order");
          const viewChat = document.getElementById("view-chat");

          if (popupElement) {
            if (viewOrder)
              viewOrder.addEventListener("click", () => {
                let payload = {};
                if (item.driver) payload.driverChatId = item.driver._id;
                if (item.order) {
                  payload.orderId = item.order._id;
                  payload.orderNumber = item.order.orderId;
                }
                this.$emit("openOrder", payload);
              });
            if (viewChat)
              viewChat.addEventListener("click", () => {
                if (item.order) this.$emit("openChat", item.order._id);
              });
            // Prevent popup from closing while hovered
            popupElement.addEventListener("mouseenter", () => {
              if (this.activeInfoWindow === markerInfo.infoWindow) {
                markerInfo.infoWindow.open(this.map, markerInfo.marker); // Keep popup open
              }
            });

            popupElement.addEventListener("mouseleave", () => {
              // Do not close if slider/backdrop is open
              const backdropOpen = document.querySelector(".backdrop");
              if (!backdropOpen) {
                markerInfo.infoWindow.close();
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
            markerInfo.infoWindow.close();
            this.activeInfoWindow = null;
          }
        });
      });
    },
    updateDirectionColor(status, directionsRenderer) {
      // directionsRenderer.setOptions
      switch (status) {
        case "QUEUE":
        case "PENDING_ORDER":
        case "PENDING_COLLECTION":
        case "PENDING_DELAY":
        case "PENDING_ROLL_OVER":
          directionsRenderer.setOptions({
            // map: this.map,
            polylineOptions: {
              strokeColor: this.blueColor, // تغییر رنگ مسیر به سبز
              strokeOpacity: 1.0,
              strokeWeight: 5,
            },
          });
          break;

        case "ORDER_IN_PROGRESS":
        case "IN_PROGRESS_COLLECTION":
        case "IN_PROGRESS_DELAY":
        case "IN_PROGRESS_ROLL_OVER":
          directionsRenderer.setOptions({
            // map: this.map,
            polylineOptions: {
              strokeColor: this.yellowColor, // تغییر رنگ مسیر به سبز
              strokeOpacity: 1.0,
              strokeWeight: 5,
            },
          });

          break;

        case "DELIVERED_ON_TIME":
        case "DELIVERED_DELAYED":
        case "DELIVERED_ROLL_OVER":
          directionsRenderer.setOptions({
            // map: this.map,
            polylineOptions: {
              strokeColor: this.greyColor,
              strokeOpacity: 1.0,
              strokeWeight: 5,
            },
          });

          break;

        case "CANCELLED_BY_DRIVER":
        case "CANCELLED_BY_DISPATCHER":
        case "CANCELLED_BY_CLIENT":
          directionsRenderer.setOptions({
            // map: this.map,
            polylineOptions: {
              strokeColor: this.redColor,
              strokeOpacity: 1.0,
              strokeWeight: 5,
            },
          });
          break;
      }
    },
    // updateMarkerRotation(marker, bearing) {
    // const icon = marker.getIcon(); // دریافت آیکون فعلی
    // icon.rotation = bearing; // تنظیم مقدار جدید Bearing
    // marker.setIcon(icon); // اعمال تغییرات روی Marker
    // marker.setIcon({
    //   icon: {
    //     // url: "driver-icon.png",
    //     rotation: bearing, // چرخش آیکن براساس زاویه حرکت
    //   },
    // });
    // },
    updateMarkerColor(status, marker) {
      // console.log(status, "update marker color");
      switch (status) {
        case "QUEUE":
        case "PENDING_ORDER":
        case "PENDING_COLLECTION":
        case "PENDING_DELAY":
        case "PENDING_ROLL_OVER":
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
          marker.setIcon({
            path: google.maps.SymbolPath.CIRCLE,
            scale: 20,
            fillColor: this.greyColor,
            fillOpacity: 1.0,
            strokeWeight: 2,
            strokeColor: this.greyColor,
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
          color = this.greyColor;
          break;

        case "CANCELLED_BY_DRIVER":
        case "CANCELLED_BY_DISPATCHER":
        case "CANCELLED_BY_CLIENT":
          color = this.redColor;
          break;

        default:
          color = this.greyColor;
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

    async clearMarkers(from) {
      // this.stopPolling();
      this.receivePoints = false;
      this.markers.forEach((markerInfo) => {
        markerInfo?.marker?.setMap(null);
      });
      this.markers.clear();
      this.routeOnMap.forEach((route) => {
        route.setMap(null);
      });
      this.routeOnMap.clear();
      // update directions
      this.updateDirectionsOnMap(false);
      this.directions.clear();
      this.receivePoints = true;
      this.getData();
    },
  },
};
</script>
