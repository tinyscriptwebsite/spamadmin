<template>
  <v-card
    class="d-flex white align-start justify-center flex-column pa-1 rounded-xl pa-1 mb-1"
    outlined
    flat
    max-width="200"
    min-height="60"
  >
    <v-text-field
      style="position: absolute; z-index: 2"
      label="search on map"
      placeholder="Country or City or state"
      background-color="white"
      persistent-placeholder
      class="rounded-xl ma-1"
      dense
      hide-details
      outlined
      v-model="searchAddressInput"
      :loading="loading"
      @keydown.enter="searchLocation"
    />
  </v-card>
</template>

<script>
export default {
  props: {
    geocoder: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      searchAddressInput: "",
      loading: false,
    };
  },
  watch: {
    searchAddressInput(newVal) {
      this.searchLocation();
    },
  },
  methods: {
    searchLocation() {
      this.searchAddressLoading = true;
      this.geocoder.geocode({ address: this.searchAddressInput }, (results, status) => {
        this.searchAddressLoading = false;
        if (status === "OK") {
          this.$emit("update", {
            lat: results[0].geometry.location.lat(),
            lng: results[0].geometry.location.lng(),
          });
        }
      });
    },
  },
};
</script>

<style></style>
