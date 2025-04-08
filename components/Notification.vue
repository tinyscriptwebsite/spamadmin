<template>
  <!-- <notifications
//       position="top right"
//       :max="10"
//       classes="success white--text pa-2 rounded-lg ma-1"
//     /> -->
  <v-snackbar
    v-model="showSnackbar"
    rounded="xl"
    shaped
    :color="color"
    :timeout="timer"
    top
    class="pa-4"
  >
    <h3 class="font-weight-bold text-h5">{{ message }}</h3>
    <template #action="{ attrs }">
      <v-btn icon v-bind="attrs" @click="showSnackbar = false">
        <v-icon>{{ mdiClose }}</v-icon>
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script>
import { mdiClose } from "@mdi/js";
export default {
  name: "Notification",
  data() {
    return {
      mdiClose,
      showSnackbar: false,
      message: "",
      color: "primary",
      timer: 10000,
    };
  },
  methods: {
    error(message) {
      this.showSnackbar = true;
      this.message = message;
      this.color = "black";
      this.timer = 10000;
    },
    success(message) {
      this.showSnackbar = true;
      this.message = message;
      this.color = "success";
      this.timer = 3000;
    },
    info(message) {
      this.showSnackbar = true;
      this.message = message;
      this.color = "info";
      this.timer = 10000;
    },
  },
};
</script>
