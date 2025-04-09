<template>
  <v-app>
    <body>
      <Nuxt />
      <Notification ref="Notification" />
    </body>
  </v-app>
</template>

<script>
import { Network } from "@capacitor/network";
import Notification from "../components/Notification.vue";
export default {
  name: "SingLayout",
  components: { Notification },
  async mounted() {
    this.$root.Notification = this.$refs.Notification;
  },
  async created() {
    try {
      setTimeout(() => {
        Network.addListener("networkStatusChange", (status) => {
          if (!status.connected)
            this.$root.Notification.error("Please check your Internet connection");
          else {
            this.$root.Notification.success("Back Online");
            if (this.$auth.loggedIn) location.reload();
          }
        });
      }, 1000);
    } catch (error) {}
  },
};
</script>
