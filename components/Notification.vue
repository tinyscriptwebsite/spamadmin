<template>
  <v-snackbar
    v-model="showSnackbar"
    rounded="2xl"
    style="z-index: 9999"
    shaped
    :color="color"
    :timeout="timer"
    top
    center
    class="pa-4"
    @click:outside.stop
    @keydown.stop
    @mousedown.stop
    @mouseup.stop
    @click.stop
  >
    <h3 class="font-weight-bold text-h5 text-white">{{ message }}</h3>
    <template #action="{ attrs }">
      <v-btn icon v-bind="attrs" @click.stop="showSnackbar = false">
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
