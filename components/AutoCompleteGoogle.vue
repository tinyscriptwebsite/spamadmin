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
  // head() {
  //   return {
  //     script: [
  //       {
  //         src:
  //           "https://maps.googleapis.com/maps/api/js?key=AIzaSyBexXVXQ0Y0FKNo8bxql4epvWZ20e4onWQ&libraries=places",
  //         type: "text/javascript",
  //         async: true,
  //         defer: true,
  //       },
  //     ],
  //   };
  // },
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
    text(newVal) {
      if (newVal) this.$emit("update", newVal);
    },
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

      const autocompleteAddress = new google.maps.places.Autocomplete(inputField);
      autocompleteAddress.setFields(this.fields);

      autocompleteAddress.addListener("place_changed", () => {
        const place = autocompleteAddress.getPlace();
        if (place && place.formatted_address) this.text = place.formatted_address;
      });
    },
  },
};
</script>
