<template>
  <v-dialog v-model="dialog" max-width="650">
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
        >Show Map
      </a>
    </template>
    <v-card rounded="xl" class="pa-4">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Locations</p>
        <a title="Close" @click="dialog = false"><i class="fas fa-times"></i></a>
      </div>
      <div :id="mapKey" class="map-container"></div>
      <p class="opacity-50 fw-semibold mb-2">Address / Name</p>
      <p class="fw-medium mb-1 text-uppercase" v-for="item in locations" :key="item">
        - {{ item.name }}
      </p>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    locations: {
      type: Array,
      default() {
        return [];
      },
    },
    mapKey: {
      type: String,
      default: "map",
    },
  },
  data() {
    return {
      dialog: false,
      map: undefined,
    };
  },
  watch: {
    dialog(newVal) {
      if (newVal)
        setTimeout(() => {
          if (!this.map) {
            console.log(this.mapKey);
            const mapElement = document.getElementById(this.mapKey);

            this.map = new google.maps.Map(mapElement, {
              zoom: 17,
              center: { lat: 43.6532, lng: -79.3832 }, // Default center (Canada example)
            });
            var bounds = new google.maps.LatLngBounds();
            this.locations.map((location) => {
              //  add marker
              new google.maps.Marker({
                position: { lat: location.lat, lng: location.lng },
                map: this.map,
                title: location.name,
                icon: `/images/${
                  location.icon ? location.icon : "dispatcher-icon-1.png"
                }`,
              });
              bounds.extend({ lat: location.lat, lng: location.lng });
            });
            this.map.fitBounds(bounds);
          }
        }, 500);
    },
  },
  created() {
    this.initMap();
  },
  methods: {
    initMap() {
      if (!window.google || !window.google.maps) {
        var script = document.createElement("script");
        script.src =
          "https://maps.googleapis.com/maps/api/js?key=AIzaSyBexXVXQ0Y0FKNo8bxql4epvWZ20e4onWQ";
        document.head.appendChild(script);
      }
    },
  },
};
</script>
