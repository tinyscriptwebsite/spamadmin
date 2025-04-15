<template>
  <v-dialog v-model="dialog" max-width="450">
    <template v-slot:activator="{ on, attrs }">
      <a v-bind="attrs" v-on="on" class="list-action-1 blue--text" title="View Area Codes"
        ><i class="fas fa-eye"></i
      ></a>
    </template>
    <v-card rounded="xl" class="pa-4">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Area Codes</p>
        <a title="Close" @click="dialog = false"><i class="fas fa-times"></i></a>
      </div>
      <div :id="mapKey" class="map-container"></div>
      <p class="opacity-50 fw-semibold mb-2">Area Codes</p>
      <p class="fw-medium mb-1 text-uppercase" v-for="item in area" :key="item">
        {{ item }}
      </p>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    area: {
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
            const mapElement = document.querySelector(`#${this.mapKey}`);
            this.map = new google.maps.Map(mapElement, {
              // zoom: 16,
              fullscreen: true,
              center: { lat: 43.6532, lng: -79.3832 }, // Default center (Canada example)
            });
            const geocoder = new google.maps.Geocoder();
            const bounds = new google.maps.LatLngBounds();
            this.area.map((a) => {
              geocoder.geocode({ address: a }, (results, status) => {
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
                    coords.forEach((coord) => {
                      bounds.extend(coord);
                    });
                    const polygon = new google.maps.Polygon({
                      paths: coords,
                      strokeColor: "#FF0000",
                      strokeOpacity: 0.8,
                      strokeWeight: 2,
                      fillColor: "#FF0000",
                      fillOpacity: 0.2,
                    });
                    polygon.setMap(this.map);
                  }
                }
              });
            });
            this.map.fitBounds(bounds);
            setTimeout(() => {
              this.map.setZoom(10);
            }, 1000);
          }
        }, 500);
    },
  },
};
</script>
