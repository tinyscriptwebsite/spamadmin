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
          url: `/api/v1/order/postal-codes`,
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
          this.$root.Notification.error("An unexpected error occurred. Postal Code");
        }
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
          this.searchPostalCodes(newVal);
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
</script>
