<template>
  <v-card flat class="rounded-4 p-3 h-100">
    <div class="card-header-1 row align-items-center">
      <div class="col-7">
        <p class="title-2">GEO Performance</p>
      </div>
      <div class="col-5 d-flex align-center">
        <!-- <v-switch
          hide-details
          class="mt-0 pt-0"
          inset
          label="Heat Map"
          v-model="useHeatMap"
        /> -->
        <nuxt-link
          to="/deliveries/delivered"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
          >View All</nuxt-link
        >
      </div>
    </div>
    <div class="cc-body-1 mt-3">
      <div :id="mapId" class="map-container"></div>
    </div>
  </v-card>
</template>

<script>
// import * as turf from "@turf/turf";
import grayscaleStyle from "~/utils/mapStyleConfig";

export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      items: [],
      mapId: null,
      map: null,
      useHeatMap: true,
      heatMap: null,
      // polygon: null,
    };
  },
  created() {
    this.mapId = `map-${new Date().getTime()}`;
  },
  mounted() {
    this.getData();
    this.initMap();
  },
  watch: {
    defaultQuery(newVal) {
      this.clearVisualization();
      this.getData();
    },
    useHeatMap(newVal) {
      this.clearVisualization();
      this.getData();
    },
  },
  methods: {
    clearVisualization() {
      // if (this.polygon) {
      //   this.polygon.setMap(null);
      //   this.polygon = null;
      // }
      if (this.heatMap) {
        this.heatMap.setMap(null);
        this.heatMap = null;
      }
    },
    initMap() {
      const mapElement = document.getElementById(this.mapId);
      if (!mapElement) {
        console.error("Map container not found");
        return;
      }

      this.map = new google.maps.Map(mapElement, {
        zoom: 17,
        styles: grayscaleStyle,
        zoomControl: true,
        fullscreenControl: true,
        center: { lat: 43.6532, lng: -79.3832 }, // Default center (example)
      });
    },
    async getData() {
      this.items = [];
      this.loading = true;
      try {
        const { data } = await this.$axios({
          url: `/api/v1/dashboard/geo-performance${this.defaultQuery}`,
          method: "get",
        });
        this.loading = false;
        if (data.status) {
          const bounds = new google.maps.LatLngBounds();
          let useBounds = false;
          // const turfPoints = [];
          const heatmapData = data.data.map((area) => {
            let points = area.points.map((point) => {
              if (point.coordinates.length > 0) {
                let latLng = new google.maps.LatLng(
                  point.coordinates[1],
                  point.coordinates[0]
                );
                bounds.extend({ lat: latLng.lat(), lng: latLng.lng() });
                // turfPoints.push(turf.point([latLng.lng(), latLng.lat()]));
                useBounds = true;
                return latLng;
              }
              return null;
            });
            return points.filter(Boolean);
          });

          if (this.useHeatMap) {
            const blueGradient = [
              "rgba(0, 0, 255, 0)", // شفاف
              "rgba(0, 0, 255, 0.5)", // آبی نیمه شفاف
              "rgba(0, 0, 255, 1)", // آبی کاملاً اشباع
            ];

            this.heatMap = new google.maps.visualization.HeatmapLayer({
              data: heatmapData.flat(),
              gradient: blueGradient, // اعمال گرادیان
              radius: 30, // شعاع نقاط
              opacity: 0.6, // شفافیت Heatmap
            });
            this.heatMap.set("radius", 40); // تنظیم شعاع نقاط
            this.heatMap.setMap(this.map);
          }
          // else {
          //   const points = turf.featureCollection(turfPoints);
          //   const hull = turf.convex(points);
          //   const hullCoordinates = hull.geometry.coordinates[0].map(([lng, lat]) => ({
          //     lat,
          //     lng,
          //   }));

          //   this.polygon = new google.maps.Polygon({
          //     paths: hullCoordinates,
          //     strokeColor: "#FF0000", // رنگ خطوط
          //     strokeOpacity: 0.8, // شفافیت خطوط
          //     strokeWeight: 2, // ضخامت خطوط
          //     fillColor: "#FF0000", // رنگ داخل
          //     fillOpacity: 0.35, // شفافیت رنگ داخل
          //   });

          //   // نمایش روی نقشه
          //   this.polygon.setMap(this.map);
          // }

          if (useBounds) this.map.fitBounds(bounds);
        } else if (data.message) this.$root.Notification.error(response.data.message);
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    },
  },
};
</script>
