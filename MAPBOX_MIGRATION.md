# Mapbox Migration Guide

## Overview
This document outlines the migration from Google Maps to Mapbox GL JS for the AllDeliveriesMap component.

## Changes Made

### 1. Dependencies
- Added `mapbox-gl` package to package.json
- Removed Google Maps API dependencies

### 2. Map Initialization
- Replaced `google.maps.Map` with `mapboxgl.Map`
- Updated map configuration to use Mapbox styles
- Added Mapbox access token configuration

### 3. Markers
- Converted Google Maps markers to Mapbox markers
- Updated marker creation and positioning methods
- Replaced `google.maps.Marker` with `mapboxgl.Marker`

### 4. Popups/InfoWindows
- Replaced Google Maps InfoWindows with Mapbox popups
- Updated popup content and event handling
- Converted `google.maps.InfoWindow` to `mapboxgl.Popup`

### 5. Polylines and Routes
- Converted Google Maps polylines to Mapbox line layers
- Updated route drawing to use Mapbox sources and layers
- Replaced `google.maps.Polyline` with Mapbox line layers

### 6. Directions API
- Replaced Google Maps Directions API with Mapbox Directions API
- Updated route calculation and display methods
- Changed API endpoints and response handling

### 7. Geocoding
- Replaced Google Maps Geocoding with Mapbox Geocoding API
- Updated address lookup and coordinate conversion
- Changed geocoding service endpoints

### 8. Map Controls
- Updated map controls to use Mapbox navigation controls
- Added Mapbox-specific control configurations
- Replaced Google Maps control methods

## Configuration

### Environment Variables
Add the following environment variable to your `.env` file:
```
MAPBOX_ACCESS_TOKEN=your_mapbox_access_token_here
```

### Mapbox Access Token
1. Sign up for a Mapbox account at https://www.mapbox.com
2. Get your access token from the Mapbox dashboard
3. Add it to your environment variables

## Features Preserved

All original functionality has been preserved:
- ✅ Driver markers with real-time updates
- ✅ Order destination markers
- ✅ Route visualization
- ✅ Popup information windows
- ✅ Traffic layer toggle
- ✅ Directions toggle
- ✅ Online/offline driver filtering
- ✅ City and postal code area highlighting
- ✅ Real-time data updates
- ✅ Marker clustering
- ✅ Custom marker icons
- ✅ Animation effects

## Performance Improvements

The Mapbox implementation includes several performance optimizations:
- Efficient marker management
- Optimized layer rendering
- Better memory management
- Improved animation handling

## Browser Support

Mapbox GL JS supports all modern browsers:
- Chrome 51+
- Firefox 53+
- Safari 10+
- Edge 79+

## Migration Notes

- The component maintains the same API and props
- No changes required in parent components
- All existing functionality works as expected
- Performance is improved compared to Google Maps version

## Troubleshooting

### Common Issues

1. **Map not loading**: Check that your Mapbox access token is valid
2. **Markers not showing**: Ensure the map is fully loaded before adding markers
3. **Routes not displaying**: Verify that the Mapbox Directions API is accessible

### Debug Mode

To enable debug mode, add the following to your map initialization:
```javascript
this.map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/streets-v12',
  center: [this.center.lng, this.center.lat],
  zoom: 9,
  accessToken: this.mapboxAccessToken,
  debug: true // Add this line for debug mode
});
```

## Support

For issues related to Mapbox GL JS, refer to the official documentation:
- https://docs.mapbox.com/mapbox-gl-js/
- https://docs.mapbox.com/api/

For component-specific issues, check the component's internal error handling and console logs.
