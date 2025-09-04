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
          to="/deliveries/all-deliveries"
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
      heatMapSource: null,
      // polygon: null,
    };
  },
  created() {
    this.mapId = `map-${new Date().getTime()}`;
  },
  mounted() {
    this.initMap();
    this.getData();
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
      if (this.heatMapSource && this.map) {
        if (this.map.getLayer('heatmap')) {
          this.map.removeLayer('heatmap');
        }
        if (this.map.getSource('heatmap')) {
          this.map.removeSource('heatmap');
        }
        this.heatMapSource = null;
      }
    },
    initMap() {
      const mapElement = document.getElementById(this.mapId);
      if (!mapElement) {
        console.error("Map container not found");
        return;
      }

      // Check if Mapbox plugin is available
      if (!this.$mapbox || !this.$mapbox.utils || !this.$mapbox.gl) {
        console.error("Mapbox plugin not available");
        this.$root.Notification.error("Mapbox plugin not available");
        return;
      }

      // Create Mapbox map with grayscale style
      this.map = this.$mapbox.utils.createMap(this.mapId, {
        zoom: 17,
        center: [-79.3832, 43.6532], // Mapbox uses [lng, lat] format
        style: {
          version: 8,
          sources: {
            'mapbox': {
              type: 'raster',
              tiles: ['https://api.mapbox.com/styles/v1/mapbox/light-v11/tiles/{z}/{x}/{y}?access_token=' + this.$mapbox.gl.accessToken],
              tileSize: 256
            }
          },
          layers: [
            {
              id: 'mapbox',
              type: 'raster',
              source: 'mapbox',
              paint: {
                'raster-opacity': 0.8
              }
            }
          ]
        }
      });

      // Add controls
      this.map.addControl(new this.$mapbox.gl.NavigationControl(), 'top-right');
      this.map.addControl(new this.$mapbox.gl.FullscreenControl(), 'top-right');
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
          const bounds = new this.$mapbox.gl.LngLatBounds();
          let useBounds = false;
          // const turfPoints = [];
          const heatmapData = data.data.map((area) => {
            let points = area.points.map((point) => {
              if (point.coordinates.length > 0) {
                // Mapbox uses [lng, lat] format
                const lng = point.coordinates[0];
                const lat = point.coordinates[1];
                bounds.extend([lng, lat]);
                // turfPoints.push(turf.point([lng, lat]));
                useBounds = true;
                return {
                  type: 'Feature',
                  geometry: {
                    type: 'Point',
                    coordinates: [lng, lat]
                  },
                  properties: {
                    weight: 1 // Default weight for heatmap
                  }
                };
              }
              return null;
            });
            return points.filter(Boolean);
          });

          if (this.useHeatMap) {
            // Clear existing heatmap
            this.clearVisualization();

            // Create GeoJSON data for Mapbox heatmap
            const geoJsonData = {
              type: 'FeatureCollection',
              features: heatmapData.flat()
            };

            // Add heatmap source
            this.map.addSource('heatmap', {
              type: 'geojson',
              data: geoJsonData
            });

            // Add heatmap layer
            this.map.addLayer({
              id: 'heatmap',
              type: 'heatmap',
              source: 'heatmap',
              maxzoom: 15,
              paint: {
                // Increase the heatmap weight based on frequency and property magnitude
                'heatmap-weight': [
                  'interpolate',
                  ['linear'],
                  ['get', 'weight'],
                  0, 0,
                  1, 1
                ],
                // Increase the heatmap color weight weight by zoom level
                // heatmap-intensity is a multiplier on top of heatmap-weight
                'heatmap-intensity': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  0, 1,
                  15, 3
                ],
                // Color ramp for heatmap.  Domain is 0 (low) to 1 (high).
                // Begin color ramp at 0-stop with a 0-transparancy color
                // to create a blur-like effect.
                'heatmap-color': [
                  'interpolate',
                  ['linear'],
                  ['heatmap-density'],
                  0, 'rgba(0, 0, 255, 0)',
                  0.1, 'rgba(0, 0, 255, 0.2)',
                  0.3, 'rgba(0, 0, 255, 0.5)',
                  0.5, 'rgba(0, 0, 255, 0.7)',
                  0.7, 'rgba(0, 0, 255, 0.8)',
                  1, 'rgba(0, 0, 255, 1)'
                ],
                // Adjust the heatmap radius by zoom level
                'heatmap-radius': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  0, 2,
                  15, 20
                ],
                // Transition from heatmap to circle layer by zoom level
                'heatmap-opacity': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  7, 1,
                  15, 0
                ]
              }
            });

            this.heatMapSource = 'heatmap';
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

          if (useBounds) this.map.fitBounds(bounds, { padding: 50 });
        } else if (data.message) this.$root.Notification.error(data.message);
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    },
  },
};
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 400px;
  border-radius: 8px;
  overflow: hidden;
}

/* Mapbox specific styles */
.mapboxgl-map {
  border-radius: 8px;
}

.mapboxgl-ctrl-group {
  border-radius: 4px;
}

.mapboxgl-ctrl-group button {
  border-radius: 4px;
}
</style>
