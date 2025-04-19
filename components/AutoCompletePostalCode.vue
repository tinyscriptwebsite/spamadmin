<template>
  <input
    v-model="text"
    :id="id"
    type="text"
    class="form-control shadow-none"
    :placeholder="placeholder"
  />
</template>

<script>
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
    };
  },
  mounted() {
    this.text = this.defaultValue;
    this.loadGoogleMaps();
  },
  watch: {
    defaultValue(newVal) {
      if (newVal) this.text = this.defaultValue;
    },
  },
  methods: {
    loadGoogleMaps() {
      if (typeof google !== "undefined") {
        this.initAutocomplete();
      } else {
        let intervalId = setInterval(() => {
          if (typeof google !== "undefined") {
            this.initAutocomplete();
            clearInterval(intervalId);
          }
        }, 100);
      }
    },
    initAutocomplete() {
      const inputField = document.getElementById(this.id);

      const autocompleteAddress = new google.maps.places.Autocomplete(inputField, {
        language: "en",
      });
      autocompleteAddress.setFields(this.fields);

      autocompleteAddress.addListener("place_changed", () => {
        const place = autocompleteAddress.getPlace();
        this.$emit("update", {
          name: place.name,
          address: place.formatted_address,
          location: {
            type: "Point",
            coordinates: [place.geometry.location.lng(), place.geometry.location.lat()],
          },
        });
        if (place && place.formatted_address) this.text = place.formatted_address;
      });
    },
  },
};
</script>
