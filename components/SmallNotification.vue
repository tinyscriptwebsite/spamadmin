<template>
  <v-snackbar
    v-model="showSnackbar"
    rounded="2xl"
    :color="color"
    shaped
    :timeout="timer"
    top
    right
    class="pa-1 px-0"
  >
    <h6 class="font-weight-semibold text-h6 text-white">{{ message }}</h6>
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
