<template>
  <div class="col-12 mb-4">
    <div class="card rounded-4 overflow-hidden">
      <v-scroll-x-transition hide-on-leave>
        <dialog-progress v-if="loading" :text="text" />
      </v-scroll-x-transition>

      <div id="map-holder-1" class="map-holder-1 position-relative">
        <div id="map" class="dmap-1 w-100"></div>
        <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0 mr-2">
          <div class="row gx-2">
            <div class="col-3">
              <v-card
                rounded="lg"
                class="py-1 px-3 d-flex align-center justify-space-between"
                flat
              >
                <p class="fw-semibold text-blue-1">Pending</p>
                <p class="title-1">{{ total?.pending || 0 }}</p>
              </v-card>
            </div>
            <div class="col-3">
              <v-card
                rounded="lg"
                class="py-1 px-3 d-flex align-center justify-space-between"
                flat
              >
                <p class="fw-semibold text-orange-1">In-Progress</p>
                <p class="title-1">{{ total?.inProgress || 0 }}</p>
              </v-card>
            </div>
            <div class="col-3">
              <v-card
                rounded="lg"
                class="py-1 px-3 d-flex align-center justify-space-between"
                flat
              >
                <p class="fw-semibold text-green-1">Delivered</p>
                <p class="title-1">{{ total?.delivered || 0 }}</p>
              </v-card>
            </div>
            <div class="col-3">
              <v-card
                rounded="lg"
                class="py-1 px-3 d-flex align-center justify-space-between"
                flat
              >
                <p class="fw-semibold text-red-1">Cancelled</p>
                <p class="title-1">{{ total?.cancelled || 0 }}</p>
              </v-card>
            </div>
          </div>
        </div>
        <div class="map-holder-1-info-holder-2">
          <div
            :class="{
              'map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 ': true,
              active: onlineIsActive,
            }"
            @click="toggleOnlineMarkers"
          >
            <div class="map-holder-1-info-holder-2-item-dp-holder">
              <img
                v-if="!onlineIsActive"
                src="/images/online-icon-1.webp"
                width="40"
                height="40"
                alt="online"
                class="d-block mw-100 h-auto me-3"
              />
              <img
                v-else
                src="/images/online-icon-1-bright.webp"
                width="40"
                height="40"
                alt="online"
                class="d-block mw-100 h-auto me-3"
              />
            </div>
            <div class="map-holder-1-info-holder-2-item-cntn-holder">
              <p class="fw-semibold">
                Online <strong class="fw-extrabold">{{ online?.total || 0 }}</strong>
              </p>
            </div>
          </div>
          <div
            :class="{
              'map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 ': true,
              active: offlineIsActive,
            }"
            @click="toggleOfflineMarkers"
          >
            <div class="map-holder-1-info-holder-2-item-dp-holder">
              <img
                v-if="offlineIsActive"
                src="/images/offline-icon-1-bright.webp"
                width="40"
                height="40"
                alt="offline"
                class="d-block mw-100 h-auto me-3"
              />
              <img
                v-else
                src="/images/offline-icon-1.webp"
                width="40"
                height="40"
                alt="offline"
                class="d-block mw-100 h-auto me-3"
              />
            </div>
            <div class="map-holder-1-info-holder-2-item-cntn-holder">
              <p class="fw-semibold">
                Offline <strong class="fw-extrabold">{{ offline?.total || 0 }}</strong>
              </p>
            </div>
          </div>

          <v-card
            class="d-flex white align-start justify-center flex-column pa-1 rounded-xl pa-1 mb-1"
            outlined
            flat
            max-width="200"
            min-height="60"
          >
            <v-text-field
              style="position: absolute; z-index: 2"
              label="search on map"
              placeholder="Country or City or state"
              background-color="white"
              persistent-placeholder
              class="rounded-xl ma-1"
              dense
              hide-details
              outlined
              v-model="searchAddressInput"
              :loading="searchAddressLoading"
              @keydown.enter="searchLocation"
            />
          </v-card>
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
  </div>
</template>

<script>
import grayscaleStyle from "~/utils/mapStyleConfig";
import { mdiCircleOutline, mdiCheck, mdiPlay, mdiStop, mdiConsoleLine } from "@mdi/js";
export default {
  props: {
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
      mdiPlay,
      mdiStop,
      mdiCircleOutline,
      mdiCheck,
      loading: false,
      enableTrafficLayer: false,
      text: "",
      interval: null,
      driverWithNoOrderIsActive: true,
      onlineIsActive: true,
      offlineIsActive: true,
      onlineDrivers: undefined,
      offlineDrivers: undefined,
      total: undefined,
      onlineMarkers: [],
      offlineMarkers: [],
      directionsService: undefined,
      activeInfoWindow: null,
      // enableBounds: true,
      // bounds: null,
      activeOrders: [],
      markers: {},
      map: undefined,
      updateMarkerEachTime: 5 * 1000,
      enableDirections: true,
      directions: {},
      directionsDestinations: {},
      lastUpdateTime: undefined,
      searchAddressLoading: false,
      searchAddressInput: "",
      center: { lat: 43.8352, lng: -79.0891 },
      antennasCircle: undefined,
      postalCodePolygon: null,
      cityPolygon: null,
      geocoder: null,
      trafficLayer: null,
      previewsDirections: {},
      online: {
        total: undefined,
        drivers: [],
      },
      offline: {
        total: undefined,
        drivers: [],
      },
    };
  },
  watch: {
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
    searchAddressInput(newVal) {
      this.searchLocation();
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
      this.clearMarkers();
    },
    driver(newVal) {
      this.clearMarkers();
    },
    city(newVal) {
      this.clearMarkers();
      if (this.cityPolygon) {
        this.cityPolygon.setMap(null);
        this.cityPolygon = null;
        // this.map.setZoom(14);
      }
      if (newVal && newVal?.length) this.drawCityArea(newVal);
    },
    postalCode(newVal) {
      this.clearMarkers();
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
                strokeColor: "#FF0000",
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: "#FF0000",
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
                strokeColor: "#dd7000",
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: "#dd7000",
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
    searchLocation() {
      this.searchAddressLoading = true;
      this.geocoder.geocode({ address: this.searchAddressInput }, (results, status) => {
        this.searchAddressLoading = false;
        if (status === "OK") {
          this.center = {
            lat: results[0].geometry.location.lat(),
            lng: results[0].geometry.location.lng(),
          };
        }
      });
    },
    updateDirectionsOnMap(newVal) {
      let keys = Object.keys(this.directions);
      let newValue = newVal ? this.map : null;
      keys.forEach((key) => {
        this.directions[key].directionsRenderer.setMap(newValue);
        this.directions[key].marker.setMap(newValue);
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
          this.online = data.data.online;
          this.offline = data.data.offline;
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
    async calculateAndDisplayRoute(origin, destination, order) {
      if (
        order.activeDriverOrder?.status?.includes("DELIVERED") ||
        !order.activeDriverOrder
      ) {
        let mapHasDelivered = this.directions[order.directionKey];
        if (mapHasDelivered) {
          this.directions[order.directionKey].marker.setMap(null);
          this.directions[order.directionKey].directionsRenderer.setMap(null);
          return;
        }
      } else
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
          var newContent = `
              <div class='rounded-xl'>
                <p>Distance : ${info?.distance?.text}</p>
                <p>Duration : ${info?.duration?.text}</p>
                <p>Driver   : ${order?.driverName}</p>
                <p>OrderId   : ${order?.activeDriverOrder?.orderId}</p>
                <p>ETA   : ${order?.activeDriverOrder?.ETA}</p>
                <p>Address   : ${order?.activeDriverOrder?.address}</p>
                <p>Destination   : ${order?.activeDriverOrder?.destination}</p>
              </div>
              `;

          let mapHasRoute = this.directions[order.directionKey];
          if (mapHasRoute) {
            this.directions[order.directionKey].infoWindow.setContent(newContent);
          } else {
            var infoWindow = new google.maps.InfoWindow({
              content: newContent,
            });
            let directionsRenderer = new google.maps.DirectionsRenderer({
              map: this.enableDirections ? this.map : null,
              preserveViewport: true,
              suppressMarkers: true,
            });
            directionsRenderer.setDirections(response);

            var end = new google.maps.Marker({
              position: destination,
              map: this.map,
              label: `#${order.activeDriverOrder?.orderId}`,
            });
            if (!this.directions[order.directionKey])
              this.directions[order.directionKey] = {
                directionsRenderer,
                marker: end,
                infoWindow: infoWindow,
              };
            else {
              this.directions[order.directionKey].directionsRenderer = directionsRenderer;
            }
            // this.bounds.extend({ lat: destination.lat, lng: destination.lng });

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
                  if (
                    !popupElement ||
                    (!popupElement.matches(":hover") && !backdropOpen)
                  ) {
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
          }
          // if (this.enableBounds) this.map.fitBounds(this.bounds);
        } catch (error) {
          // this.showLoading(
          //   `Error in create direction #${order?.activeDriverOrder[0]?.orderId}.`
          // );
        }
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
      await this.loadMapData();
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

    toggleOnlineMarkers() {
      this.onlineIsActive = !this.onlineIsActive;
      if (this.onlineIsActive) {
        let bounds = new google.maps.LatLngBounds();
        this.onlineMarkers.forEach((marker) => {
          marker.setMap(this.map);
          bounds.extend({
            lat: marker.getPosition().lat(),
            lng: marker.getPosition().lng(),
          });
        });
        this.map.fitBounds(bounds);
      } else this.onlineMarkers.forEach((marker) => marker.setMap(null));
    },

    toggleOfflineMarkers() {
      this.offlineIsActive = !this.offlineIsActive;
      if (this.offlineIsActive) {
        let bounds = new google.maps.LatLngBounds();
        this.offlineMarkers.forEach((marker) => {
          marker.setMap(this.map);
          bounds.extend({
            lat: marker.getPosition().lat(),
            lng: marker.getPosition().lng(),
          });
        });
        this.map.fitBounds(bounds);
      } else this.offlineMarkers.forEach((marker) => marker.setMap(null));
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
                                        <!-- if driver dp available -->
                                        <img src="${
                                          driver?.avatar
                                            ? `http://api.spamadmin.cloud/files/${driver?.avatar}`
                                            : "/images/user-placeholder.webp"
                                        }" width="40" height="40" alt="${
        driver?.fullName
      }" class="object-fit-cover w-100 h-100">
                                        <!-- \/\/ if driver dp not available \/\/ remove comment of below line -->
                                        <!-- <p class="map-pop-dp-initials">OS</p> -->
                                    </div>
                                    <div class="map-pop-cntnt-holder">
                                        <span class="badge badge-${(driver?.isOnline
                                          ? "Online"
                                          : "Offline"
                                        ).toLowerCase()}-1">${
        driver?.isOnline ? "Online" : "Offline"
      }</span>
                                        <p class="map-pop-text-1">${driver?.fullName}</p>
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

      if (driver?.activeDriverOrder?.length && order?.status?.includes("IN_PROGRESS"))
        infoContent += `
                    <div class="map-pop-body my-2">
                                <div class="order-status-bar d-flex justify-content-between">
                                    <p class="order-status-text-1">ETA: ${order?.ETA}</p>
                                    ${progressBarActivity}
                                </div>
                                <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Driver Name 1" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 8px">
                                    ${progressBarContent}
                                </div>
                                <p class="order-status-text-1 opacity-75 mt-1">${order?.destination}</p>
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
      return "car-icon-1.png";
    },
    async updateMap(load) {
      if (load) this.getData();
      this.online.drivers.forEach((item) => {
        // onlineIsActive
        let icon = this.iconSelector(item.order?.status);
        // Create InfoWindow
        let newContent = this.createInfoWindow(item.driver, item.total, item.order);
        if (this.markers[item.driver._id]) {
          // marker exists and update
          this.markers[item.driver._id].marker.setPosition(
            new google.maps.LatLng(item.driver.lat, item.driver.lng)
          );
          this.markers[item.driver._id].marker.setIcon({
            url: `/images/${icon}`,
          });
          this.markers[item.driver._id].infoWindow.setContent(newContent);
        } else {
          this.markers[item.driver._id] = {
            marker: new google.maps.Marker({
              position: { lat: item.driver.lat, lng: item.driver.lng },
              title: item.driver.name,
              icon: `/images/${icon}`, // Set custom marker icon
            }),
            infoWindow: new google.maps.InfoWindow({
              content: newContent,
            }),
          };
        }
        if (item.driver.isOnline && this.onlineIsActive)
          this.markers[item.driver._id].marker.setMap(this.map);
        if (!item?.driver?.isOnline && this.offlineIsActive)
          this.markers[item.driver._id].marker.setMap(this.map);
        let pd = this.previewsDirections[item.driver._id] + "";
        // let activeOrder = item?.order;
        let directionKey = `${item?.driver._id}_${item?.order?.destination}`;
        let newDestination = item?.order?.destination + "";
        if (pd !== newDestination) {
          let pdk = `${item.driver._id}_${pd}`;
          if (this.directions[pdk]) {
            this.directions[pdk].marker.setMap(null);
            this.directions[pdk].directionsRenderer.setMap(null);
            delete this.directions[pdk];
          }
        }
        if (item?.order && !this.directions[directionKey]) {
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

          this.previewsDirections[item.driver._id] = item?.order.destination;
        }
        // this.bounds.extend({ lat: driver.lat, lng: driver.lng });
        // Categorize markers
        if (item.driver.isOnline)
          this.onlineMarkers.push(this.markers[item.driver._id].marker);
        else this.offlineMarkers.push(this.markers[item.driver._id].marker);

        // Add event listeners for interactive popups
        this.markers[item.driver._id].marker.addListener("mouseover", () => {
          if (this.activeInfoWindow) {
            this.activeInfoWindow.close();
          }
          this.markers[item.driver._id].infoWindow.open(
            this.map,
            this.markers[item.driver._id].marker
          );
          this.activeInfoWindow = this.markers[item.driver._id].infoWindow;
        });
        this.markers[item.driver._id].marker.addListener("mouseout", () => {
          // Close only if not hovering over the popup
          setTimeout(() => {
            if (this.markers[item.driver._id]?.infoWindow?.getMap()) {
              const popupElement = document.querySelector(".gm-style-iw");
              const backdropOpen = document.querySelector(".backdrop"); // Check if slider/backdrop is open
              if (!popupElement || (!popupElement.matches(":hover") && !backdropOpen)) {
                this.markers[item.driver._id]?.infoWindow?.close();
                this.activeInfoWindow = null;
              }
            }
          }, 3000);
        });

        // Keep popup open on hover and allow interaction
        google.maps.event.addListener(
          this.markers[item.driver._id].infoWindow,
          "domready",
          () => {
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
                if (this.activeInfoWindow === this.markers[item.driver._id].infoWindow) {
                  this.markers[item.driver._id].infoWindow.open(
                    this.map,
                    this.markers[item.driver._id].marker
                  ); // Keep popup open
                }
              });

              popupElement.addEventListener("mouseleave", () => {
                // Do not close if slider/backdrop is open
                const backdropOpen = document.querySelector(".backdrop");
                if (!backdropOpen) {
                  this.markers[item.driver._id].infoWindow.close();
                  this.activeInfoWindow = null;
                }
              });

              // Allow clicks on popup elements to work
              popupElement.addEventListener("click", (event) => {
                event.stopPropagation(); // Ensure the map doesn't handle the click
              });
            }
          }
        );

        // Add event to close popup when clicking elsewhere
        google.maps.event.addListener(this.map, "click", () => {
          if (this.activeInfoWindow) {
            this.markers[item.driver._id].infoWindow.close();
            this.activeInfoWindow = null;
          }
        });
      });
      this.offline.drivers.forEach((item) => {
        // onlineIsActive
        let icon = this.iconSelector(item.order?.status);
        // Create InfoWindow
        // console.log(item)
        let newContent = this.createInfoWindow(item.driver, item.total, item.order);
        if (this.markers[item.driver._id]) {
          // marker exists and update
          this.markers[item.driver._id].marker.setPosition(
            new google.maps.LatLng(item.driver.lat, item.driver.lng)
          );
          this.markers[item.driver._id].marker.setIcon({
            url: `/images/${icon}`,
          });
          this.markers[item.driver._id].infoWindow.setContent(newContent);
        } else {
          this.markers[item.driver._id] = {
            marker: new google.maps.Marker({
              position: { lat: item.driver.lat, lng: item.driver.lng },
              title: item.driver.name,
              icon: `/images/${icon}`, // Set custom marker icon
            }),
            infoWindow: new google.maps.InfoWindow({
              content: newContent,
            }),
          };
        }
        if (item.driver.isOnline && this.onlineIsActive)
          this.markers[item.driver._id].marker.setMap(this.map);
        // برای آفلاین ها
        if (!item?.driver?.isOnline && this.offlineIsActive)
          this.markers[item.driver._id].marker.setMap(this.map);
        let pd = this.previewsDirections[item.driver._id] + "";
        let activeOrder = item?.driver?.order;
        let directionKey = `${item?.driver._id}_${activeOrder?.destination}`;
        let newDestination = activeOrder?.destination + "";
        if (pd !== newDestination) {
          let pdk = `${item.driver._id}_${pd}`;
          if (this.directions[pdk]) {
            this.directions[pdk].marker.setMap(null);
            this.directions[pdk].directionsRenderer.setMap(null);
            delete this.directions[pdk];
          }
        }
        if (activeOrder && !this.directions[directionKey]) {
          // 2. if update clear last direction
          this.calculateAndDisplayRoute(
            { lat: item.driver.lat, lng: item.driver.lng },
            {
              lat: item.order.lat,
              lng: item.order.lng,
            },
            {
              activeDriverOrder: activeOrder,
              directionKey: directionKey,
              driverName: item?.driver?.fullName,
            }
          );

          this.previewsDirections[item.driver._id] = activeOrder.destination;
        }
        // this.bounds.extend({ lat: driver.lat, lng: driver.lng });
        // Categorize markers
        if (item.driver.isOnline)
          this.onlineMarkers.push(this.markers[item.driver._id].marker);
        else this.offlineMarkers.push(this.markers[item.driver._id].marker);

        // Add event listeners for interactive popups
        this.markers[item.driver._id].marker.addListener("mouseover", () => {
          if (this.activeInfoWindow) {
            this.activeInfoWindow.close();
          }
          this.markers[item.driver._id].infoWindow.open(
            this.map,
            this.markers[item.driver._id].marker
          );
          this.activeInfoWindow = this.markers[item.driver._id].infoWindow;
        });
        this.markers[item.driver._id].marker.addListener("mouseout", () => {
          // Close only if not hovering over the popup
          setTimeout(() => {
            if (this.markers[item.driver._id].infoWindow.getMap()) {
              const popupElement = document.querySelector(".gm-style-iw");
              const backdropOpen = document.querySelector(".backdrop"); // Check if slider/backdrop is open
              if (!popupElement || (!popupElement.matches(":hover") && !backdropOpen)) {
                this.markers[item.driver._id].infoWindow.close();
                this.activeInfoWindow = null;
              }
            }
          }, 3000);
        });

        // Keep popup open on hover and allow interaction
        google.maps.event.addListener(
          this.markers[item.driver._id].infoWindow,
          "domready",
          () => {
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
                if (this.activeInfoWindow === this.markers[item.driver._id].infoWindow) {
                  this.markers[item.driver._id].infoWindow.open(
                    this.map,
                    this.markers[item.driver._id].marker
                  ); // Keep popup open
                }
              });

              popupElement.addEventListener("mouseleave", () => {
                // Do not close if slider/backdrop is open
                const backdropOpen = document.querySelector(".backdrop");
                if (!backdropOpen) {
                  this.markers[item.driver._id].infoWindow.close();
                  this.activeInfoWindow = null;
                }
              });

              // Allow clicks on popup elements to work
              popupElement.addEventListener("click", (event) => {
                event.stopPropagation(); // Ensure the map doesn't handle the click
              });
            }
          }
        );

        // Add event to close popup when clicking elsewhere
        google.maps.event.addListener(this.map, "click", () => {
          if (this.activeInfoWindow) {
            this.markers[item.driver._id].infoWindow.close();
            this.activeInfoWindow = null;
          }
        });
      });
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
    showLoading(text) {
      this.loading = true;
      this.text = text;
      setTimeout(() => {
        this.loading = false;
      }, 2000);
    },
    clearMarkers() {
      this.showLoading();
      this.onlineMarkers.forEach((marker) => {
        marker.setMap(null);
      });
      this.offlineMarkers.forEach((marker) => {
        marker.setMap(null);
      });

      this.markers = {};
      this.offlineMarkers = [];
      this.onlineMarkers = [];

      // update directions
      this.updateDirectionsOnMap(false);
      this.directions = {};

      this.getData();
    },
  },
};
</script>
