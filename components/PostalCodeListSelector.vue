<!-- <template>
  <v-autocomplete
    label="Postal Code"
    placeholder="Please select your postal code"
    outlined
    class="rounded-lg"
    v-model="selected"
    :loading="loading"
    clearable
    background-color="white"
    dense
    hide-details
    :items="list"
    item-text="place_name"
    item-value="place_name"
    :search-input.sync="search"
    :menu-props="{
      nudgeBottom: '10px',
      zIndex: 999,
      rounded: 'lg',
    }"
  >
    <template v-slot:item="data">
      <v-list-item-content>
        <v-list-item-title>{{ data.item.place_name }}</v-list-item-title>
      </v-list-item-content>
    </template>
  </v-autocomplete>
</template>

<script>
import { mapboxAccessToken } from "~/config";

export default {
  data() {
    return {
      loading: false,
      list: [],
      selected: undefined,
      search: "",
      apiPostalCodes: [],
      searchTimeout: null,
      mapboxAccessToken,
    };
  },
  watch: {
    selected(newVal) {
      this.$emit("update", newVal);
    },
    search(newVal) {
      if (newVal && newVal.length > 2) {
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
          this.searchPostalCodes(String(newVal).trim());
        }, 400);
      } else {
        // show only API data if nothing typed
        this.list = this.apiPostalCodes;
      }
    },
  },
  async mounted() {
    await this.loadApiPostalCodes();
  },
  methods: {
    // 🔹 Load initial postal codes from API
    async loadApiPostalCodes() {
      try {
        this.loading = true;
        const response = await this.$axios.get(`/api/v1/order/postal-codes`);
        this.loading = false;

        if (response.data.status) {
          this.apiPostalCodes = response.data.data.map((p) => ({
            place_name: p, // normalize to mapbox format
            source: "api",
          }));
          this.list = this.apiPostalCodes;
        }
      } catch (e) {
        this.loading = false;
        this.$root.Notification.error("Error fetching postal codes");
      }
    },

    // 🔹 Search API first, fallback to Mapbox if no matches
    async searchPostalCodes(query) {
      // filter API postal codes
      const filtered = this.apiPostalCodes.filter((p) =>
        p.place_name.toLowerCase().includes(query.toLowerCase())
      );

      if (filtered.length) {
        this.list = filtered;
        return;
      }

      // fallback to Mapbox
      try {
        this.loading = true;
        const response = await this.$axios.get(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json`,
          {
            params: {
              access_token: this.mapboxAccessToken,
              types: "postcode",
              limit: 5,
            },
          }
        );
        this.loading = false;

        if (response.data && response.data.features) {
          this.list = response.data.features.map((f) => ({
            ...f,
            source: "mapbox",
          }));
        }
      } catch (e) {
        this.loading = false;
        this.$root.Notification.error(
          "Error fetching postal codes from Mapbox"
        );
      }
    },
  },
};
</script> -->

<template>
  <v-autocomplete
    label="Postal Code"
    placeholder="Please select your postal code"
    outlined
    class="rounded-lg"
    v-model="selected"
    :loading="loading"
    clearable
    background-color="white"
    dense
    hide-details
    :items="list"
    item-text="place_name"
    item-value="place_name"
    :search-input.sync="search"
    :menu-props="{
      nudgeBottom: '10px',
      zIndex: 999,
      rounded: 'lg',
    }"
  >
    <template v-slot:item="data">
      <v-list-item-content>
        <v-list-item-title>{{ data.item.place_name }}</v-list-item-title>
      </v-list-item-content>
    </template>
  </v-autocomplete>
</template>

<script>
import { mapboxAccessToken } from "~/config";

export default {
  data() {
    return {
      loading: false,
      list: [],
      selected: undefined,
      search: "",
      apiPostalCodes: [],
      searchTimeout: null,
      mapboxAccessToken,
    };
  },
  watch: {
    selected(newVal) {
      this.$emit("update", newVal);
    },
    search(newVal) {
      if (newVal) {
        // Format the search input based on postal code type
        const formattedSearch = this.formatPostalCode(newVal);
        if (formattedSearch !== newVal) {
          // Update the search input with formatted value
          this.search = formattedSearch;
          return;
        }
      }
      
      if (newVal && newVal.length > 2) {
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
          // Remove spaces before searching
          const cleanSearch = String(newVal).replace(/\s/g, '').trim();
          this.searchPostalCodes(cleanSearch);
        }, 400);
      } else {
        // show only API data if nothing typed
        this.list = this.apiPostalCodes;
      }
    },
  },
  async mounted() {
    await this.loadApiPostalCodes();
  },
  methods: {
    // 🔹 Detect if input looks like Canadian postal code
    isCanadianPostalCode(input) {
      const cleanInput = input.replace(/\s/g, '').toUpperCase();
      // Canadian postal code pattern: A1A1A1 (letter-number-letter-number-letter-number)
      const canadianPattern = /^[A-Z]\d[A-Z]\d[A-Z]\d$/;
      return canadianPattern.test(cleanInput) && cleanInput.length === 6;
    },

    // 🔹 Format postal code based on type
    formatPostalCode(postalCode) {
      // Remove all existing spaces
      const cleanCode = postalCode.replace(/\s/g, '').toUpperCase();
      
      if (this.isCanadianPostalCode(cleanCode)) {
        // Canadian format: A1A 1A1 (3 chars + space + 3 chars)
        if (cleanCode.length <= 3) {
          return cleanCode;
        } else {
          return cleanCode.substring(0, 3) + ' ' + cleanCode.substring(3, 6);
        }
      } else {
        // Regular numeric postal code: add space after every 3 characters
        const formatted = cleanCode.replace(/(.{3})/g, '$1 ').trim();
        return formatted;
      }
    },

    // 🔹 Load initial postal codes from API
    async loadApiPostalCodes() {
      try {
        this.loading = true;
        const response = await this.$axios.get(`/api/v1/order/postal-codes`);
        this.loading = false;

        if (response.data.status) {
          this.apiPostalCodes = response.data.data.map((p) => ({
            place_name: p, // normalize to mapbox format
            source: "api",
          }));
          this.list = this.apiPostalCodes;
        }
      } catch (e) {
        this.loading = false;
        this.$root.Notification.error("Error fetching postal codes");
      }
    },

    // 🔹 Search API first, fallback to Mapbox if no matches
    async searchPostalCodes(query) {
      // Remove spaces from query before filtering API postal codes
      const cleanQuery = query.replace(/\s/g, '');
      
      // filter API postal codes (also compare without spaces)
      const filtered = this.apiPostalCodes.filter((p) => {
        const cleanPlaceName = p.place_name.replace(/\s/g, '');
        return cleanPlaceName.toLowerCase().includes(cleanQuery.toLowerCase());
      });

      if (filtered.length) {
        this.list = filtered;
        return;
      }

      // fallback to Mapbox
      try {
        this.loading = true;
        const response = await this.$axios.get(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            cleanQuery
          )}.json`,
          {
            params: {
              access_token: this.mapboxAccessToken,
              types: "postcode",
              limit: 5,
              country: "CA", // Focus on Canada for Canadian postal codes
            },
          }
        );
        this.loading = false;

        if (response.data && response.data.features) {
          this.list = response.data.features.map((f) => ({
            ...f,
            source: "mapbox",
          }));
        }
      } catch (e) {
        this.loading = false;
        this.$root.Notification.error(
          "Error fetching postal codes from Mapbox"
        );
      }
    },
  },
};
</script>