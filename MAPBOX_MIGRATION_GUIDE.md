# Mapbox Migration Guide

This guide helps you migrate from Google Maps to Mapbox in your SpamFolder project.

## What's Been Set Up

### 1. Dependencies Installed
- `mapbox-gl` - Core Mapbox GL JS library
- `@mapbox/mapbox-gl-geocoder` - Address search functionality
- `@turf/turf` - Geospatial utilities (already installed)

### 2. Configuration Files Updated
- `config.js` - Added Mapbox access token and style configuration
- `nuxt.config.js` - Replaced Google Maps with Mapbox scripts and CSS
- `plugins/mapbox.js` - New Mapbox plugin with utility functions

### 3. CSS Styling
- `assets/css/mapbox.css` - Custom Mapbox styling and responsive design

## Environment Setup

### 1. Get Mapbox Access Token
1. Go to [Mapbox](https://www.mapbox.com/) and create an account
2. Navigate to your account dashboard
3. Create a new access token or use the default public token
4. Set the token in your environment variables:

```bash
# .env file
MAPBOX_ACCESS_TOKEN=your_mapbox_access_token_here
```

### 2. Update config.js
Replace the placeholder token with your actual token:

```javascript
export const mapboxAccessToken = process.env.MAPBOX_ACCESS_TOKEN || "your_actual_token_here";
```

## Migration Examples

### Basic Map Component

```vue
<template>
  <div>
    <div id="map" class="mapbox-container"></div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      map: null,
      marker: null
    }
  },
  mounted() {
    this.initMap();
  },
  methods: {
    initMap() {
      // Create map using the plugin utility
      this.map = this.$mapbox.utils.createMap('map', {
        center: [-74.5, 40], // [longitude, latitude]
        zoom: 9
      });

      // Add navigation controls
      this.map.addControl(new this.$mapbox.gl.NavigationControl());

      // Add geocoder
      const geocoder = this.$mapbox.utils.createGeocoder();
      this.map.addControl(geocoder);

      // Handle geocoder results
      geocoder.on('result', (e) => {
        const result = e.result;
        console.log('Selected location:', result);
        
        // Add marker at selected location
        if (this.marker) this.marker.remove();
        this.marker = this.$mapbox.utils.createMarker()
          .setLngLat(result.center)
          .addTo(this.map);
      });
    }
  }
}
</script>
```

### Migration from Google Maps

#### Before (Google Maps):
```javascript
// Google Maps
this.map = new google.maps.Map(mapElement, {
  center: { lat: 40, lng: -74.5 },
  zoom: 9
});

const marker = new google.maps.Marker({
  position: { lat: 40, lng: -74.5 },
  map: this.map
});
```

#### After (Mapbox):
```javascript
// Mapbox
this.map = this.$mapbox.utils.createMap(mapElement, {
  center: [-74.5, 40], // Note: Mapbox uses [lng, lat] order
  zoom: 9
});

const marker = this.$mapbox.utils.createMarker()
  .setLngLat([-74.5, 40])
  .addTo(this.map);
```

## Key Differences

### 1. Coordinate Order
- **Google Maps**: `{ lat: 40, lng: -74.5 }`
- **Mapbox**: `[-74.5, 40]` (longitude first, then latitude)

### 2. API Structure
- **Google Maps**: `google.maps.Map`, `google.maps.Marker`
- **Mapbox**: `mapboxgl.Map`, `mapboxgl.Marker`

### 3. Event Handling
- **Google Maps**: `google.maps.event.addListener()`
- **Mapbox**: `map.on('event', callback)`

### 4. Geocoding
- **Google Maps**: `google.maps.Geocoder`
- **Mapbox**: `this.$mapbox.utils.forwardGeocode()` / `reverseGeocode()`

## Available Utility Functions

### Map Creation
```javascript
this.$mapbox.utils.createMap(container, options)
```

### Markers and Popups
```javascript
this.$mapbox.utils.createMarker(options)
this.$mapbox.utils.createPopup(options)
```

### Geocoding
```javascript
// Forward geocoding (address to coordinates)
const results = await this.$mapbox.utils.forwardGeocode('123 Main St');

// Reverse geocoding (coordinates to address)
const address = await this.$mapbox.utils.reverseGeocode(-74.5, 40);
```

### Directions
```javascript
// Get driving directions
const route = await this.$mapbox.utils.getDirections(
  [-74.5, 40], // origin [lng, lat]
  [-73.5, 41], // destination [lng, lat]
  'driving'     // profile: driving, walking, cycling
);

// Draw route on map
const routeLine = this.$mapbox.utils.createRouteLine(this.map, route);
```

### Distance Calculation
```javascript
const distance = this.$mapbox.utils.calculateDistance(
  [-74.5, 40], // point 1 [lng, lat]
  [-73.5, 41]  // point 2 [lng, lat]
);
```

## Common Migration Patterns

### 1. Map Initialization
```javascript
// Old Google Maps way
this.map = new google.maps.Map(element, {
  center: { lat: lat, lng: lng },
  zoom: zoom,
  mapTypeId: google.maps.MapTypeId.ROADMAP
});

// New Mapbox way
this.map = this.$mapbox.utils.createMap(element, {
  center: [lng, lat], // Note the order change
  zoom: zoom,
  style: this.$mapbox.defaultStyle // or custom style URL
});
```

### 2. Marker Creation
```javascript
// Old Google Maps way
const marker = new google.maps.Marker({
  position: { lat: lat, lng: lng },
  map: this.map,
  title: 'My Marker'
});

// New Mapbox way
const marker = this.$mapbox.utils.createMarker({
  color: '#FF0000'
})
.setLngLat([lng, lat])
.setPopup(new this.$mapbox.gl.Popup().setHTML('My Marker'))
.addTo(this.map);
```

### 3. Event Listeners
```javascript
// Old Google Maps way
google.maps.event.addListener(this.map, 'click', (event) => {
  console.log(event.latLng.lat(), event.latLng.lng());
});

// New Mapbox way
this.map.on('click', (event) => {
  console.log(event.lngLat.lat, event.lngLat.lng);
});
```

### 4. Geocoding
```javascript
// Old Google Maps way
const geocoder = new google.maps.Geocoder();
geocoder.geocode({ address: '123 Main St' }, (results, status) => {
  if (status === 'OK') {
    const location = results[0].geometry.location;
    console.log(location.lat(), location.lng());
  }
});

// New Mapbox way
const results = await this.$mapbox.utils.forwardGeocode('123 Main St');
if (results.length > 0) {
  const [lng, lat] = results[0].center;
  console.log(lat, lng);
}
```

## Performance Optimizations

### 1. Use Mapbox Vector Tiles
Mapbox provides vector tiles that are more efficient than raster tiles:
```javascript
style: 'mapbox://styles/mapbox/streets-v12' // Vector tiles
```

### 2. Batch Operations
For multiple markers, use batch operations:
```javascript
// Add multiple markers efficiently
const markers = [];
data.forEach(item => {
  const marker = this.$mapbox.utils.createMarker()
    .setLngLat([item.lng, item.lat])
    .setPopup(new this.$mapbox.gl.Popup().setHTML(item.name));
  markers.push(marker);
});

// Add all markers at once
markers.forEach(marker => marker.addTo(this.map));
```

### 3. Use Turf.js for Complex Geospatial Operations
```javascript
// Calculate area of a polygon
const area = window.turf.area(polygon);

// Find points within a radius
const pointsWithin = window.turf.pointsWithinPolygon(points, polygon);
```

## Troubleshooting

### Common Issues

1. **Map not loading**: Check your access token and ensure it's valid
2. **Coordinates wrong**: Remember Mapbox uses [lng, lat] order
3. **Geocoding not working**: Verify your access token has geocoding permissions
4. **Styles not loading**: Check your internet connection and Mapbox service status

### Debug Mode
Enable Mapbox debug mode for development:
```javascript
this.map = this.$mapbox.utils.createMap(element, {
  debug: true, // Shows tile boundaries and other debug info
  // ... other options
});
```

## Next Steps

1. **Test the basic setup** with a simple map component
2. **Migrate one component at a time** to avoid breaking changes
3. **Update your existing components** using the patterns above
4. **Test thoroughly** in different browsers and devices
5. **Optimize performance** using Mapbox-specific features

## Resources

- [Mapbox GL JS Documentation](https://docs.mapbox.com/mapbox-gl-js/)
- [Mapbox Geocoding API](https://docs.mapbox.com/api/search/geocoding/)
- [Mapbox Directions API](https://docs.mapbox.com/api/navigation/directions/)
- [Turf.js Documentation](https://turfjs.org/)
