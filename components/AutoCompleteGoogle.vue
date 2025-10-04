<template>
  <div class="autocomplete-container">
    <input
      v-model="text"
      :id="id"
      type="text"
      :class="{ 'is-invalid': validationErrors.address }"
      class="form-control shadow-none"
      :placeholder="placeholder"
      @input="handleInput"
      @focus="showSuggestions = true"
      @blur="hideSuggestions"
      autocomplete="off"
    />
    <div
      v-if="showSuggestions && suggestions.length > 0"
      class="suggestions-dropdown"
    >
      <div
        v-for="(suggestion, index) in suggestions"
        :key="index"
        class="suggestion-item"
        @mousedown="selectSuggestion(suggestion)"
      >
        <div class="suggestion-text">{{ suggestion.place_name }}</div>
        <div class="suggestion-type">{{ suggestion.place_type[0] }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapboxAccessToken } from "~/config";

export default {
  props: {
    id: {
      type: String,
      default: "address",
    },
    placeholder: {
      type: String,
      default: "",
    },
    validationErrors: {
      type: Object,
      default: () => ({}),
    },
    fields: {
      type: Array,
      default() {
        return [];
      },
    },
    defaultValue: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      text: "",
      suggestions: [],
      showSuggestions: false,
      debounceTimer: null,
    };
  },
  mounted() {
    this.text = this.defaultValue;
  },
  beforeDestroy() {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
  },
  watch: {
    text(newVal) {
      if (newVal) this.$emit("update", newVal);
    },
    defaultValue(newVal) {
      if (newVal) this.text = this.defaultValue;
    },
  },
  methods: {
    handleInput() {
      // Clear previous timer
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
      }

      // Debounce the API call
      this.debounceTimer = setTimeout(() => {
        this.searchPlaces();
      }, 300);
    },

    async searchPlaces() {
      if (!this.text || this.text.length < 3) {
        this.suggestions = [];
        return;
      }

      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            this.text
          )}.json?access_token=${mapboxAccessToken}&country=in,ca&types=address,poi,place,locality,neighborhood,postcode&limit=5`
        );
        const data = await response.json();

        if (data.features) {
          this.suggestions = data.features;
        }
      } catch (error) {
        console.error("Error searching places:", error);
        this.suggestions = [];
      }
    },

    selectSuggestion(suggestion) {
      this.text = suggestion.place_name;
      this.showSuggestions = false;
      this.suggestions = [];

      // Parse address components from Mapbox response
      const context = suggestion.context || [];
      const getComponent = (type) => {
        const component = context.find((comp) => comp.id.startsWith(type));
        return component ? component.text : "";
      };

      const city = getComponent("place") || getComponent("locality");
      const province = getComponent("region");
      const country = getComponent("country");
      const postalCode = getComponent("postcode");

      // Emit the selected place data
      this.$emit("updateT", {
        name: suggestion.text || suggestion.place_name,
        address: suggestion.place_name,
        postalCode,
        city,
        province,
        country,
        location: {
          type: "Point",
          coordinates: suggestion.center, // [lng, lat]
        },
      });
    },

    hideSuggestions() {
      // Delay hiding to allow for click events
      setTimeout(() => {
        this.showSuggestions = false;
      }, 200);
    },
  },
};
</script>

<style scoped>
.autocomplete-container {
  position: relative;
  width: 100%;
}

.suggestions-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-top: none;
  border-radius: 0 0 4px 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-height: 200px;
  overflow-y: auto;
  z-index: 1000;
}

.suggestion-item {
  padding: 12px 16px;
  cursor: pointer;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.2s;
}

.suggestion-item:hover {
  background-color: #f8f9fa;
}

.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-text {
  font-size: 14px;
  color: #333;
  margin-bottom: 2px;
}

.suggestion-type {
  font-size: 12px;
  color: #666;
  text-transform: capitalize;
}

/* Ensure input has proper border radius when dropdown is shown */
.form-control:focus {
  border-radius: 4px 4px 0 0;
  border-bottom-color: #ddd;
}

/* Hide browser autocomplete */
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0 30px white inset !important;
}
</style>
