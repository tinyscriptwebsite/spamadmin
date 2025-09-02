<template>
  <div class="mapbox-example">
    <div class="map-controls">
      <button @click="addMarker" class="btn btn-primary">Add Marker</button>
      <button @click="clearMarkers" class="btn btn-secondary">Clear Markers</button>
      <button @click="getCurrentLocation" class="btn btn-success">Get My Location</button>
    </div>
    
    <div id="mapbox-example-map" class="mapbox-container">
      <div v-if="isLoading" class="mapbox-loading">
        <p>Loading Mapbox...</p>
      </div>
    </div>
    
    <div class="map-info">
      <p><strong>Click on the map</strong> to add markers</p>
      <p><strong>Search</strong> for locations using the search box</p>
      <p v-if="lastClicked">Last clicked: {{ lastClicked.lat.toFixed(4) }}, {{ lastClicked.lng.toFixed(4) }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MapboxExample',
  data() {
    return {
      map: null,
      markers: [],
      lastClicked: null,
      geocoder: null,
      isLoading: true,
      initTimeout: null
    }
  },
  mounted() {
    this.waitForMapbox();
  },
  beforeDestroy() {
    if (this.map) {
      this.map.remove();
    }
    if (this.initTimeout) {
      clearTimeout(this.initTimeout);
    }
  },
  methods: {
    waitForMapbox() {
      if (this.$mapbox) {
        this.initMap();
      } else {
        // Wait for Mapbox plugin to be ready (max 10 seconds)
        if (!this.initTimeout) {
          this.initTimeout = setTimeout(() => {
            this.isLoading = false;
            console.error('Mapbox failed to load after 10 seconds');
          }, 10000);
        }
        
        setTimeout(() => {
          this.waitForMapbox();
        }, 100);
      }
    },
    
    initMap() {
      // Create map using the plugin utility
      this.map = this.$mapbox.utils.createMap('mapbox-example-map', {
        center: [-74.5, 40], // [longitude, latitude] - New York area
        zoom: 9,
        style: this.$mapbox.defaultStyle
      });

      // Add navigation controls
      this.map.addControl(new this.$mapbox.gl.NavigationControl(), 'top-right');
      
      // Add fullscreen control
      this.map.addControl(new this.$mapbox.gl.FullscreenControl(), 'top-right');
      
      // Add scale control
      this.map.addControl(new this.$mapbox.gl.ScaleControl(), 'bottom-left');

      // Add geocoder (with fallback if not available)
      this.geocoder = this.$mapbox.utils.createGeocoder({
        placeholder: 'Search for a location...',
        countries: 'us,ca,gb,au'
      });
      
      if (this.geocoder) {
        this.map.addControl(this.geocoder, 'top-left');
        
        // Handle geocoder results
        this.geocoder.on('result', (e) => {
          this.handleGeocoderResult(e);
        });
      } else {
        console.warn('Geocoder not available, search functionality disabled');
      }

      // Handle map clicks
      this.map.on('click', (event) => {
        this.handleMapClick(event);
      });

      // Handle map load
      this.map.on('load', () => {
        console.log('Map loaded successfully');
        this.isLoading = false;
      });

      // Handle map errors
      this.map.on('error', (error) => {
        console.error('Map error:', error);
      });
    },

    handleMapClick(event) {
      const { lng, lat } = event.lngLat;
      this.lastClicked = { lng, lat };
      
      // Add marker at clicked location
      this.addMarkerAtLocation(lng, lat);
    },

    handleGeocoderResult(event) {
      if (!this.geocoder) {
        console.warn('Geocoder not available');
        return;
      }
      
      const result = event.result;
      console.log('Selected location:', result);
      
      // Clear previous markers
      this.clearMarkers();
      
      // Add marker at selected location
      const [lng, lat] = result.center;
      this.addMarkerAtLocation(lng, lat);
      
      // Fly to the location
      this.map.flyTo({
        center: [lng, lat],
        zoom: 15,
        duration: 2000
      });
    },

    addMarkerAtLocation(lng, lat) {
      // Create a custom marker element
      const markerElement = document.createElement('div');
      markerElement.className = 'custom-marker';
      markerElement.innerHTML = `
        <div class="marker-pin">
          <div class="marker-pulse"></div>
        </div>
      `;

      // Create and add marker
      const marker = this.$mapbox.utils.createMarker({
        element: markerElement
      })
      .setLngLat([lng, lat])
      .setPopup(
        new this.$mapbox.gl.Popup({ offset: 25 })
          .setHTML(`
            <div class="marker-popup">
              <h6>Location</h6>
              <p>Latitude: ${lat.toFixed(6)}</p>
              <p>Longitude: ${lng.toFixed(6)}</p>
              <button onclick="this.closest('.mapboxgl-popup').remove()" class="btn btn-sm btn-outline-secondary">Close</button>
            </div>
          `)
      )
      .addTo(this.map);

      this.markers.push(marker);
    },

    addMarker() {
      // Add a marker at a random location near the center
      const center = this.map.getCenter();
      const randomLng = center.lng + (Math.random() - 0.5) * 0.1;
      const randomLat = center.lat + (Math.random() - 0.5) * 0.1;
      
      this.addMarkerAtLocation(randomLng, randomLat);
    },

    clearMarkers() {
      this.markers.forEach(marker => marker.remove());
      this.markers = [];
    },

    async getCurrentLocation() {
      if (navigator.geolocation) {
        try {
          const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 60000
            });
          });

          const { longitude, latitude } = position.coords;
          
          // Clear previous markers
          this.clearMarkers();
          
          // Add marker at current location
          this.addMarkerAtLocation(longitude, latitude);
          
          // Fly to current location
          this.map.flyTo({
            center: [longitude, latitude],
            zoom: 15,
            duration: 2000
          });

          // Get address for current location
          const address = await this.$mapbox.utils.reverseGeocode(longitude, latitude);
          if (address) {
            console.log('Current location address:', address.place_name);
          }

        } catch (error) {
          console.error('Error getting location:', error);
          alert('Unable to get your current location. Please check your browser permissions.');
        }
      } else {
        alert('Geolocation is not supported by this browser.');
      }
    }
  }
}
</script>

<style scoped>
.mapbox-example {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.map-controls {
  padding: 15px;
  background: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.map-controls .btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;
}

.btn-primary {
  background-color: #0066FF;
  color: white;
}

.btn-primary:hover {
  background-color: #0056d6;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #5a6268;
}

.btn-success {
  background-color: #28a745;
  color: white;
}

.btn-success:hover {
  background-color: #218838;
}

.mapbox-container {
  flex: 1;
  min-height: 500px;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  margin: 15px;
}

.map-info {
  padding: 15px;
  background: #f8f9fa;
  border-top: 1px solid #dee2e6;
  font-size: 14px;
  color: #6c757d;
}

.map-info p {
  margin: 5px 0;
}

/* Custom marker styles */
.custom-marker {
  width: 30px;
  height: 30px;
  cursor: pointer;
}

.marker-pin {
  width: 30px;
  height: 30px;
  border-radius: 50% 50% 50% 0;
  background: #c30b82;
  position: absolute;
  transform: rotate(-45deg);
  left: 50%;
  top: 50%;
  margin: -15px 0 0 -15px;
  animation: bounce 1s ease-in-out infinite;
}

.marker-pin::after {
  content: '';
  width: 24px;
  height: 24px;
  margin: 3px 0 0 3px;
  background: #fff;
  position: absolute;
  border-radius: 50%;
}

.marker-pulse {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  height: 14px;
  width: 14px;
  position: absolute;
  left: 50%;
  top: 50%;
  margin: -7px 0 0 -7px;
  transform: rotateX(55deg);
  z-index: -2;
}

.marker-pulse::after {
  content: "";
  border-radius: 50%;
  height: 40px;
  width: 40px;
  position: absolute;
  margin: -13px 0 0 -13px;
  animation: pulsate 1s ease-out infinite;
  opacity: 0;
  background-color: #c30b82;
}

@keyframes pulsate {
  0% {
    transform: scale(0.1);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: scale(1.2);
    opacity: 0;
  }
}

@keyframes bounce {
  0% {
    transform: rotate(-45deg) translate(0, 0);
  }
  50% {
    transform: rotate(-45deg) translate(0, -10px);
  }
  100% {
    transform: rotate(-45deg) translate(0, 0);
  }
}

/* Marker popup styles */
.marker-popup {
  text-align: center;
}

.marker-popup h6 {
  margin: 0 0 10px 0;
  color: #333;
  font-weight: 600;
}

.marker-popup p {
  margin: 5px 0;
  font-size: 12px;
  color: #666;
}

.marker-popup .btn {
  margin-top: 10px;
  padding: 5px 10px;
  font-size: 12px;
}

/* Responsive design */
@media (max-width: 768px) {
  .map-controls {
    flex-direction: column;
  }
  
  .map-controls .btn {
    width: 100%;
  }
  
  .mapbox-container {
    margin: 10px;
    min-height: 400px;
  }
}
</style>
