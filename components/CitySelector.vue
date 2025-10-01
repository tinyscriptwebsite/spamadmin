<!-- <template>
  <v-autocomplete
    label="City"
    placeholder="Please select your city"
    outlined
    class="rounded-lg"
    v-model="selected"
    :loading="loading"
    clearable
    background-color="white"
    dense
    hide-details
    :items="list"
    :menu-props="{
      nudgeBottom: 10 + 'px',
      zIndex: 999,
      rounded: 'lg',
    }"
  >
    <template v-slot:item="data">
      <template>
        <v-list-item-content>
          <v-list-item-title>{{ data.item }}</v-list-item-title>
        </v-list-item-content>
      </template>
    </template></v-autocomplete
  >
</template>
<script>
export default {
  data() {
    return {
      loading: false,
      list: [],
      selected: undefined,
    };
  },
  watch: {
    selected(newVal) {
      this.$emit("update", newVal);
    },
  },
  fetch() {
    this.loadInfo();
  },
  methods: {
    async loadInfo() {
      try {
        this.loading = true;
        const response = await this.$axios({
          url: `/api/v1/order/cities`,
          method: "get",
        });
        this.loading = false;

        if (response.data.status) {
          this.list = response.data.data;
        } else if (response.data.message) {
          this.$root.Notification.error(response.data.message);
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        } else {
          this.$root.Notification.error("Error In Fetch Data");
        }
      }
    },
  },
};
</script> -->
<template>
  <v-autocomplete
    label="City"
    placeholder="Please select your city"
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
      mapboxAccessToken,
      searchTimeout: null,
      apiCities: [], // store your API data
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
          this.searchCities(newVal);
        }, 400);
      } else {
        // show only API data when nothing typed
        this.list = this.apiCities;
      }
    },
  },
  async mounted() {
    await this.loadApiCities();
  },
  methods: {
    // 🔹 Load initial API data
    async loadApiCities() {
      try {
        this.loading = true;
        const response = await this.$axios.get(`/api/v1/order/cities`);
        this.loading = false;
        if (response.data.status) {
          // Map backend cities into Mapbox-like format for consistency
          this.apiCities = response.data.data.map((c) => ({
            place_name: c, // assuming backend returns array of strings
            source: "api",
          }));
          this.list = this.apiCities;
        }
      } catch (e) {
        this.loading = false;
        this.$root.Notification.error("Error fetching API cities");
      }
    },

    // 🔹 Search API first, then Mapbox if no match
    async searchCities(query) {
      // filter API data first
      const filtered = this.apiCities.filter((c) =>
        c.place_name.toLowerCase().includes(query.toLowerCase())
      );

      if (filtered.length) {
        this.list = filtered;
        return;
      }

      // If no matches → fallback to Mapbox
      try {
        this.loading = true;
        const response = await this.$axios.get(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json`,
          {
            params: {
              access_token: this.mapboxAccessToken,
              types: "place",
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
        this.$root.Notification.error("Error fetching cities from Mapbox");
      }
    },
  },
};
</script>
