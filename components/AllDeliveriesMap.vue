<template>
  <div class="col-12 mb-4">
    <div class="card rounded-4 overflow-hidden">
      <div class="map-holder-1 position-relative">
        <div id="map" class="dmap-1 w-100"></div>
        <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0 p-2">
          <div class="row gx-2">
            <div class="col-3">
              <div class="card rounded-3 px-3 py-2">
                <div class="card-header-1 row align-items-center">
                  <div
                    class="card-header-img-holder col-8 d-inline-flex align-items-center"
                  >
                    <p class="fw-semibold text-blue-1">Pending</p>
                  </div>
                  <div class="card-header-cntnt-holder col-4 text-end">
                    <p class="title-1">{{ total?.totalPending }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-3">
              <div class="card rounded-3 px-3 py-2">
                <div class="card-header-1 row align-items-center">
                  <div
                    class="card-header-img-holder col-8 d-inline-flex align-items-center"
                  >
                    <p class="fw-semibold text-orange-1">In-Progress</p>
                  </div>
                  <div class="card-header-cntnt-holder col-4 text-end">
                    <p class="title-1">{{ total?.totalInProgress }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-3">
              <div class="card rounded-3 px-3 py-2">
                <div class="card-header-1 row align-items-center">
                  <div
                    class="card-header-img-holder col-8 d-inline-flex align-items-center"
                  >
                    <p class="fw-semibold text-green-1">Delivered</p>
                  </div>
                  <div class="card-header-cntnt-holder col-4 text-end">
                    <p class="title-1">{{ total?.totalDelivered }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-3">
              <div class="card rounded-3 px-3 py-2">
                <div class="card-header-1 row align-items-center">
                  <div
                    class="card-header-img-holder col-8 d-inline-flex align-items-center"
                  >
                    <p class="fw-semibold text-red-1">Cancelled</p>
                  </div>
                  <div class="card-header-cntnt-holder col-4 text-end">
                    <p class="title-1">{{ total?.totalCancelled }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="map-holder-1-info-holder-2">
          <div
            class="map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 active"
            data-toggle="Online"
          >
            <div class="map-holder-1-info-holder-2-item-dp-holder">
              <img
                src="/images/online-icon-1.webp"
                width="40"
                height="40"
                alt="online"
                class="d-block mw-100 h-auto me-3"
              />
            </div>
            <div class="map-holder-1-info-holder-2-item-cntn-holder">
              <p class="fw-semibold">
                Online <strong class="fw-extrabold">{{ onlineDrivers }}</strong>
              </p>
            </div>
          </div>
          <div
            class="map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 active"
            data-toggle="Offline"
          >
            <div class="map-holder-1-info-holder-2-item-dp-holder">
              <img
                src="/images/offline-icon-1.webp"
                width="40"
                height="40"
                alt="offline"
                class="d-block mw-100 h-auto me-3"
              />
            </div>
            <div class="map-holder-1-info-holder-2-item-cntn-holder">
              <p class="fw-semibold">
                Offline <strong class="fw-extrabold">{{ offlineDrivers }}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
const grayscaleStyle = [
  { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f5f5f5" }] },
  {
    featureType: "administrative.land_parcel",
    elementType: "labels.text.fill",
    stylers: [{ color: "#bdbdbd" }],
  },
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [{ color: "#eeeeee" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#757575" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#e5e5e5" }],
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#9e9e9e" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road.arterial",
    elementType: "labels.text.fill",
    stylers: [{ color: "#757575" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#dadada" }],
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },
  {
    featureType: "road.local",
    elementType: "labels.text.fill",
    stylers: [{ color: "#9e9e9e" }],
  },
  {
    featureType: "transit.line",
    elementType: "geometry",
    stylers: [{ color: "#e5e5e5" }],
  },
  {
    featureType: "transit.station",
    elementType: "geometry",
    stylers: [{ color: "#eeeeee" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#c9c9c9" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#9e9e9e" }],
  },
];
export default {
  data() {
    return {
      onlineDrivers: 10,
      offlineDrivers: 10,
      total: undefined,
      drivers: [],
      // drivers: [
      //   {
      //     name: "John Doe",
      //     lat: 43.8355,
      //     lng: -79.0898, // Near Kingston Rd
      //     activity: "Delivered",
      //     status: "Online",
      //     icon: "car-icon-delivered.png",
      //   },
      //   {
      //     name: "Jane Smith",
      //     lat: 43.8382,
      //     lng: -79.102, // Near Liverpool Rd
      //     activity: "Pending",
      //     status: "Offline",
      //     icon: "car-icon-pending.png",
      //   },
      //   {
      //     name: "Michael Brown",
      //     lat: 43.8444,
      //     lng: -79.1156, // Near Brock Rd
      //     activity: "In-progress",
      //     status: "Online",
      //     icon: "car-icon-in-progress.png",
      //   },
      //   {
      //     name: "Emily Davis",
      //     lat: 43.8317,
      //     lng: -79.0708, // Near Bayly St
      //     activity: "Cancelled",
      //     status: "Offline",
      //     icon: "car-icon-cancelled.png",
      //   },
      // ],
    };
  },
  head() {
    return {
      script: [
        {
          src:
            "https://maps.googleapis.com/maps/api/js?key=AIzaSyBexXVXQ0Y0FKNo8bxql4epvWZ20e4onWQ",
          type: "text/javascript",
          defer: true,
        },
      ],
    };
  },
  async created() {
    await this.getData();
  },
  mounted() {
    // Initialize map when the window loads
    this.loadGoogleMaps();
  },
  methods: {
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
        const { data } = await this.$axios({
          url: `/api/v1/dashboard/all-deliveries-map`,
          method: "get",
        });
        if (data.status) {
          console.log(data.data);
          this.drivers = data.data.docs;
          this.total = data.data.total;
          this.onlineDrivers = data.data.driversState.online;
          this.offlineDrivers = data.data.driversState.offline;
        } else if (data.message) this.$root.Notification.error(data.message);
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
        // });
      } catch (e) {
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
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
    async initMap() {
      // Grayscale map style
      // await this.getData();
      const pickeringCenter = { lat: 43.8352, lng: -79.0891 }; // Center of Pickering
      const map = new google.maps.Map(document.getElementById("map"), {
        center: pickeringCenter,
        zoom: 14, // Zoom level to focus on Pickering
        styles: grayscaleStyle, // Apply the grayscale style here
      });
      // console.log(map);

      let activeInfoWindow = null; // To track the active InfoWindow
      const onlineMarkers = [];
      const offlineMarkers = [];
      const deliveredMarkers = [];
      const pendingMarkers = [];
      const inprogressMarkers = [];
      const cancelledMarkers = [];
      var bounds = new google.maps.LatLngBounds();
      // Loop through drivers and add markers
      this.drivers
        .filter((driver) => driver?.lat)
        .forEach((driver) => {
          const marker = new google.maps.Marker({
            position: { lat: driver.lat, lng: driver.lng },
            map: map,
            title: driver.name,
            // icon: `images/${driver.icon}`, // Set custom marker icon
            icon: `/images/car-icon-in-progress.png`, // Set custom marker icon
          });
          bounds.extend({ lat: driver.lat, lng: driver.lng });
          // Categorize markers

          if (driver.isOnline) onlineMarkers.push(marker);
          else offlineMarkers.push(marker);

          if (driver?.activeDriverOrder?.status === "DELIVERED") {
            deliveredMarkers.push(marker);
          } else if (driver?.activeDriverOrder?.status === "PENDING") {
            pendingMarkers.push(marker);
          } else if (driver?.activeDriverOrder?.status === "IN_PROGRESS") {
            inprogressMarkers.push(marker);
          } else if (driver?.activeDriverOrder?.status === "CANCELLED") {
            cancelledMarkers.push(marker);
          }
          // Create InfoWindow content
          let progressBarContent = "";
          if (driver?.activeDriverOrder?.status === "DELIVERED") {
            progressBarContent = `<div class="progress-bar rounded-4 bg-green-1" style="width: 100%"></div>`;
          } else if (driver?.activeDriverOrder?.status === "PENDING") {
            progressBarContent = `<div class="progress-bar rounded-4 bg-blue-1" style="width: 0%"></div>`;
          } else if (driver?.activeDriverOrder?.status === "IN_PROGRESS") {
            progressBarContent = `<div class="progress-bar rounded-4 bg-orange-1" style="width: 70%"></div>`;
          } else if (driver?.activeDriverOrder?.status === "CANCELLED") {
            progressBarContent = `<div class="progress-bar rounded-4 bg-red-1" style="width: 100%"></div>`;
          }
          let progressBarActivity = "";
          if (driver?.activeDriverOrder?.status === "DELIVERED") {
            progressBarActivity = `<p class="order-status-text-2 text-green-1">${driver?.activeDriverOrder?.status}</p>`;
          } else if (driver?.activeDriverOrder?.status === "PENDING") {
            progressBarActivity = `<p class="order-status-text-2 text-blue-1">${driver?.activeDriverOrder?.status}</p>`;
          } else if (driver?.activeDriverOrder?.status === "IN_PROGRESS") {
            progressBarActivity = `<p class="order-status-text-2 text-orange-1">${driver?.activeDriverOrder?.status}</p>`;
          } else if (driver?.activeDriverOrder?.status === "CANCELLED") {
            progressBarActivity = `<p class="order-status-text-2 text-red-1">${driver?.activeDriverOrder?.status}</p>`;
          }
          let progressBarLineContent = this.createProgressBar([
            {
              class: "bg-blue-1 fw-medium", // pending
              value: driver?.pending || 0,
            },
            {
              class: "bg-orange-1 fw-medium", //in-progress
              value: driver?.in_progress || 0,
            },
            {
              class: "bg-green-1 fw-medium", //delivered
              value: driver?.delivered || 0,
            },
            {
              class: "bg-red-1 fw-medium", //cancelled
              value: driver?.cancelled || 0,
            },
          ]);
          // console.log(progressBarLineContent);
          let infoContent = `
                        <div class="map-popup">
                            <div class="map-pop-header">
                                <div class="map-pop-header-left">
                                    <div class="map-pop-dp-holder">
                                        <!-- if driver dp available -->
                                        <img src="/images/dp-1.webp" width="40" height="40" alt="${
                                          driver?.driver?.fullName
                                        }" class="object-fit-cover w-100 h-100">
                                        <!-- \/\/ if driver dp not available \/\/ remove comment of below line -->
                                        <!-- <p class="map-pop-dp-initials">OS</p> -->
                                    </div>
                                    <div class="map-pop-cntnt-holder">
                                        <span class="badge badge-${(driver?.driver
                                          ?.isOnline
                                          ? "Online"
                                          : "Offline"
                                        ).toLowerCase()}-1">${
            driver?.driver?.isOnline ? "Online" : "Offline"
          }</span>
                                        <p class="map-pop-text-1">${
                                          driver?.driver?.fullName
                                        }</p>
                                    </div>
                                </div>
                                <div class="map-pop-header-right">
                                    <a href="javascript:" class="map-pop-link-1 inmaporderdopener" onclick="inmaporderdet(this);" title="View Order Details"><i class="fa-solid fa-up-right-from-square"></i></a>
                                    <a href="javascript:" class="text-link-2 inmapchatopener" title="Chat with Driver" onclick="inmapchat(this);">
                                        <img src="/images/chat-icon.png" width="18" height="18" alt="Chat" class="object-fit-cover w-100 h-100">
                                    </a>
                                </div>
                            </div>
                            
                       
                    `;
          console.log(driver?.activeDriverOrder?.length);
          if (driver?.activeDriverOrder?.length)
            infoContent += `
                    <div class="map-pop-body my-2">
                                <div class="order-status-bar d-flex justify-content-between">
                                    <p class="order-status-text-1">ETA: ${driver?.activeDriverOrder[0]?.arrivalTime}</p>
                                    ${progressBarActivity}
                                </div>
                                <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Driver Name 1" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 8px">
                                    ${progressBarContent}
                                </div>
                                <p class="order-status-text-1 opacity-75 mt-1">${driver?.activeDriverOrder[0]?.destination}</p>
                            </div>
                            
                    `;

          infoContent += ` 
                    <div class="map-pop-footer py-2 border-top">
                                <p class="map-pop-text-2"><img src="/images/solar_box-linear.svg" width="18" alt="Orders" class="me-1">Total Orders (${driver?.total})</p>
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

          // Create InfoWindow
          const infoWindow = new google.maps.InfoWindow({
            content: infoContent,
          });

          // Add event listeners for interactive popups
          marker.addListener("mouseover", () => {
            if (activeInfoWindow) {
              activeInfoWindow.close();
            }
            infoWindow.open(map, marker);
            activeInfoWindow = infoWindow;
          });

          marker.addListener("mouseout", () => {
            // Close only if not hovering over the popup
            setTimeout(() => {
              if (infoWindow.getMap()) {
                const popupElement = document.querySelector(".gm-style-iw");
                const backdropOpen = document.querySelector(".backdrop"); // Check if slider/backdrop is open
                if (!popupElement || (!popupElement.matches(":hover") && !backdropOpen)) {
                  infoWindow.close();
                  activeInfoWindow = null;
                }
              }
            }, 300);
          });

          // Keep popup open on hover and allow interaction
          google.maps.event.addListener(infoWindow, "domready", () => {
            const popupElement = document.querySelector(".gm-style-iw");

            if (popupElement) {
              // Prevent popup from closing while hovered
              popupElement.addEventListener("mouseenter", () => {
                if (activeInfoWindow === infoWindow) {
                  infoWindow.open(map, marker); // Keep popup open
                }
              });

              popupElement.addEventListener("mouseleave", () => {
                // Do not close if slider/backdrop is open
                const backdropOpen = document.querySelector(".backdrop");
                if (!backdropOpen) {
                  infoWindow.close();
                  activeInfoWindow = null;
                }
              });

              // Allow clicks on popup elements to work
              popupElement.addEventListener("click", (event) => {
                event.stopPropagation(); // Ensure the map doesn't handle the click
              });
            }
          });

          // Add event to close popup when clicking elsewhere
          google.maps.event.addListener(map, "click", () => {
            if (activeInfoWindow) {
              infoWindow.close();
              activeInfoWindow = null;
            }
          });
        });

      map.fitBounds(bounds);
      document.querySelectorAll(".dr-on-map-toggle-1").forEach((toggleButton) => {
        toggleButton.addEventListener("click", function () {
          const toggleValue = this.getAttribute("data-toggle"); // Get toggle value
          const isActive = this.classList.contains("active"); // Check if the button is active

          if (toggleValue === "Online") {
            if ($(this).hasClass("active")) {
              onlineMarkers.forEach((marker) => marker.setMap(map));
              offlineMarkers.forEach((marker) => marker.setMap(map));
              this.classList.remove("active");
            } else {
              document
                .querySelectorAll(".dr-on-map-toggle-1")
                .forEach(function (element) {
                  element.classList.remove("active");
                });
              onlineMarkers.forEach((marker) => marker.setMap(null));
              offlineMarkers.forEach((marker) => marker.setMap(null));
              onlineMarkers.forEach((marker) => marker.setMap(map));
              this.classList.add("active");
            }
          } else if (toggleValue === "Offline") {
            if ($(this).hasClass("active")) {
              onlineMarkers.forEach((marker) => marker.setMap(map));
              offlineMarkers.forEach((marker) => marker.setMap(map));
              this.classList.remove("active");
            } else {
              document
                .querySelectorAll(".dr-on-map-toggle-1")
                .forEach(function (element) {
                  element.classList.remove("active");
                });
              offlineMarkers.forEach((marker) => marker.setMap(null));
              onlineMarkers.forEach((marker) => marker.setMap(null));
              offlineMarkers.forEach((marker) => marker.setMap(map));
              this.classList.add("active");
            }
          }
        });
      });
    },
  },
};
</script>

<style></style>
