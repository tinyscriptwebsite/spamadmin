<template>
  <div>
    <div class="d-flex align-center justify-space-between py-5">
      <h3>Directions</h3>
      <h3 class="text-decoration-underline">{{ destinations.length }}</h3>
    </div>
    <div class="map-holder-1 position-relative">
      <div :id="mapId" class="map-container"></div>
      <event-stream-driver-live-location
        v-if="driver"
        :id="driver?._id"
        @update="onUpdateDriverLiveLocation"
      />
      <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0">
        <div class="d-flex align-center justify-end pa-0 ma-0">
          <div class="col-6">
            <div class="card rounded-3 d-flex align-center justify-start flex-row pa-2">
              <v-switch
                inset
                v-model="basedOnSchedule"
                hide-details
                dense
                class="ma-0 pa-0"
              />
              <h3 class="text-caption mt-1">Schedule</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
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
      basedOnSchedule: true,
      map: undefined,
      bounds: undefined,
      directionsService: undefined,
      driverMarker: undefined,
      activeInfoWindow: undefined,
      routes: {},
      driverLocation: {
        lat: undefined,
        lng: undefined,
      },
      enableBounds: true,
    };
  },
  watch: {
    async basedOnSchedule(newVal) {
      await this.clearDirections();
      this.loadMap();
    },
    driverLocation(newVal) {
      if (this.driverMarker)
        this.driverMarker.setPosition({ lat: newVal.lat, lng: newVal.lng });
      if (this.bounds) this.bounds.extend({ lat: newVal.lat, lng: newVal.lng });

      if (this.map) {
        this.updateDirections();
        if (this.enableBounds) this.map.fitBounds(this.bounds);
      }
    },
  },
  created() {
    this.driverLocation = {
      lat: this.driver.lat,
      lng: this.driver.lng,
    };
  },
  mounted() {
    this.loadMap();
  },
  methods: {
    iconSelector(status) {
      if (status) {
        if (status?.includes("IN_PROGRESS")) return "car-icon-in-progress.png";
        else if (status?.includes("CANCELLED")) return "car-icon-cancelled.png";
        else if (status?.includes("DELIVERED")) return "car-icon-delivered.png";
        else return "car-icon-pending.png";
      }
      return "car-icon-1.png";
    },
    onUpdateDriverLiveLocation(NewLocation) {
      this.driverLocation = { lat: NewLocation.lat, lng: NewLocation.lng };
    },
    loadMap() {
      this.map = new google.maps.Map(document.getElementById(this.mapId), {
        zoom: 17,
        center: { lat: this.driverLocation.lat, lng: this.driverLocation.lng }, // Default center (Canada example)
        fullscreenControl: true,
        fullscreen: true,
      });
      google.maps.event.addListener(this.map, "mouseout", () => {
        this.enableBounds = true;
      });
      google.maps.event.addListener(this.map, "mouseover", () => {
        this.enableBounds = false;
      });
      let icon = this.iconSelector(this.driver.status);
      this.driverMarker = new google.maps.Marker({
        position: { lat: this.driverLocation.lat, lng: this.driverLocation.lng },
        map: this.map,
        icon: `/images/${icon}`,
      });
      this.bounds = new google.maps.LatLngBounds();
      this.bounds.extend({ lat: this.driverLocation.lat, lng: this.driverLocation.lng });
      // let preview = null;
      this.directionsService = new google.maps.DirectionsService();
      this.updateDirections();
      if (this.enableBounds) this.map.fitBounds(this.bounds);
    },
    async updateDirections() {
      // await this.clearDirections();
      this.destinations.forEach(async (location, index) => {
        let preview = this.basedOnSchedule ? this.destinations[index - 1] : null;
        await this.draw(
          { lat: this.driverLocation.lat, lng: this.driverLocation.lng },
          { lat: location.lat, lng: location.lng },
          location,
          preview ? { lat: preview.lat, lng: preview.lng } : null
        );
        this.bounds.extend({ lat: location.lat, lng: location.lng });
        preview = location;
      });
    },
    clearDirections() {
      return new Promise((resolve) => {
        const keys = Object.keys(this.routes);
        keys.map((key) => {
          this.routes[key].directionsRenderer.setMap(null);
          this.routes[key].marker.setMap(null);
        });
        this.routes = {};
        return resolve(true);
      });
    },
    draw(origin, destination, locationInformation, preview) {
      this.directionsService.route(
        {
          origin: preview ? preview : origin,
          destination: destination,
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (response, status) => {
          if (status === "OK") {
            var info = response.routes[0].legs[0];
            var newContent = `
          <div class='rounded-xl'>
            <p>Distance : ${info?.distance?.text}</p>
            <p>Duration : ${info?.duration?.text}</p>
            <p>ETA : ${locationInformation.ETA}</p>
            <p>OrderId : #${locationInformation.orderId}</p>
            <p>Address : ${locationInformation.name}</p>
          </div>`;
            let hasRoutes = this.routes[locationInformation._id];
            if (hasRoutes) {
              // مسیر موجود است، فقط محتوا را به‌روزرسانی کنید
              this.routes[locationInformation._id].infoWindow.setContent(newContent);
            } else {
              // مسیر جدید، ایجاد مسیر و پنجره اطلاعات
              let dr = new google.maps.DirectionsRenderer({
                map: this.map,
                preserveViewport: true,
                suppressMarkers: true,
              });
              dr.setDirections(response);

              var endMarker = new google.maps.Marker({
                position: destination,
                map: this.map,
                label: `#${locationInformation.orderId}`,
              });

              var infoWindow = new google.maps.InfoWindow({
                content: newContent,
              });

              this.routes[locationInformation._id] = {
                marker: endMarker,
                directionsRenderer: dr,
                infoWindow: infoWindow,
              };

              dr.setMap(this.map);

              endMarker.addListener("mouseover", () => {
                if (this.activeInfoWindow) {
                  this.activeInfoWindow.close();
                }
                infoWindow.open(this.map, endMarker);
                this.activeInfoWindow = infoWindow;
              });

              endMarker.addListener("mouseout", () => {
                setTimeout(() => {
                  if (infoWindow.getMap()) {
                    const popupElement = document.querySelector(".gm-style-iw");
                    const backdropOpen = document.querySelector(".backdrop");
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
            }

            // console.log(
            //   `<p>Distance : ${info?.distance?.text}</p> <p>Duration : ${info?.duration?.text}</p>`
            // );
          } else {
            console.log("error in create direction");
          }
        }
      );
    },
  },
};
</script>
