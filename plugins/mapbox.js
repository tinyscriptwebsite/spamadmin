// Use CDN versions for better compatibility
import { mapboxAccessToken, mapboxStyle } from '~/config';

export default ({ app }, inject) => {
  // Wait for Mapbox to be loaded from CDN
  const initMapbox = () => {
    if (typeof mapboxgl === 'undefined') {
      console.warn('Mapbox GL JS not loaded yet, retrying...');
      setTimeout(initMapbox, 100);
      return;
    }

    // Set Mapbox access token
    mapboxgl.accessToken = mapboxAccessToken;

    // Inject Mapbox into the app
    inject('mapbox', {
      // Main Mapbox GL JS library
      gl: mapboxgl,
      
      // Default map style
      defaultStyle: mapboxStyle,
      
      // Utility functions for common operations
      utils: {
        // Create a new map instance
        createMap: (container, options = {}) => {
          const defaultOptions = {
            container,
            style: mapboxStyle,
            center: [0, 0],
            zoom: 9,
            ...options
          };
          return new mapboxgl.Map(defaultOptions);
        },
        
        // Create a marker
        createMarker: (options = {}) => {
          return new mapboxgl.Marker(options);
        },
        
        // Create a popup
        createPopup: (options = {}) => {
          return new mapboxgl.Popup(options);
        },
        
        // Create a geocoder control
        createGeocoder: (options = {}) => {
          // Check if MapboxGeocoder is available
          if (typeof MapboxGeocoder === 'undefined') {
            console.warn('MapboxGeocoder not loaded, returning null');
            return null;
          }
          
          const defaultOptions = {
            accessToken: mapboxAccessToken,
            mapboxgl: mapboxgl,
            placeholder: 'Search for a location...',
            countries: 'us,ca,gb,au', // Restrict to common countries
            types: 'address,poi,place', // Restrict to addresses, points of interest, and places
            ...options
          };
          return new MapboxGeocoder(defaultOptions);
        },
        
        // Calculate distance between two points using Turf.js
        calculateDistance: (point1, point2) => {
          if (window.turf) {
            return window.turf.distance(point1, point2);
          }
          // Fallback calculation
          const R = 6371; // Earth's radius in km
          const dLat = (point2[1] - point1[1]) * Math.PI / 180;
          const dLon = (point2[0] - point1[0]) * Math.PI / 180;
          const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                    Math.cos(point1[1] * Math.PI / 180) * Math.cos(point2[1] * Math.PI / 180) *
                    Math.sin(dLon/2) * Math.sin(dLon/2);
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
          return R * c;
        },
        
        // Convert coordinates to address (reverse geocoding)
        reverseGeocode: async (lng, lat) => {
          try {
            const response = await fetch(
              `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${mapboxAccessToken}`
            );
            const data = await response.json();
            return data.features[0] || null;
          } catch (error) {
            console.error('Reverse geocoding error:', error);
            return null;
          }
        },
        
        // Convert address to coordinates (forward geocoding)
        forwardGeocode: async (query) => {
          try {
            const response = await fetch(
              `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${mapboxAccessToken}`
            );
            const data = await response.json();
            return data.features || [];
          } catch (error) {
            console.error('Forward geocoding error:', error);
            return [];
          }
        },
        
        // Get directions between two points
        getDirections: async (origin, destination, profile = 'driving') => {
          try {
            const url = `https://api.mapbox.com/directions/v5/mapbox/${profile}/${origin[0]},${origin[1]};${destination[0]},${destination[1]}?geometries=geojson&access_token=${mapboxAccessToken}`;
            // console.log('Directions API URL:', url);
            
            const response = await fetch(url);
            // console.log('Directions API response status:', response.status);
            
            if (!response.ok) {
              console.error('Directions API error:', response.status, response.statusText);
              return null;
            }
            
            const data = await response.json();
            // console.log('Directions API data:', data);
            
            if (data.routes && data.routes.length > 0) {
              // console.log('Found route:', data.routes[0]);
              return data.routes[0];
            } else {
              console.warn('No routes found in API response:', data);
              return null;
            }
          } catch (error) {
            console.error('Directions error:', error);
            return null;
          }
        },
        
        // Create a route line on the map
        createRouteLine: (map, route, options = {}) => {
          const defaultOptions = {
            id: 'route',
            type: 'line',
            source: {
              type: 'geojson',
              data: {
                type: 'Feature',
                properties: {},
                geometry: route.geometry
              }
            },
            layout: {
              'line-join': 'round',
              'line-cap': 'round'
            },
            paint: {
              'line-color': '#3887be',
              'line-width': 5,
              'line-opacity': 0.75
            },
            ...options
          };
          
          if (map.getSource('route')) {
            map.removeLayer('route');
            map.removeSource('route');
          }
          
          map.addSource('route', defaultOptions.source);
          map.addLayer(defaultOptions);
          
          return {
            remove: () => {
              if (map.getLayer('route')) {
                map.removeLayer('route');
              }
              if (map.getSource('route')) {
                map.removeSource('route');
              }
            }
          };
        }
      }
    });
  };

  // Start initialization
  initMapbox();
};
