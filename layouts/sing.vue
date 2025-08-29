<template>
  <v-app>
    <body>
      <Nuxt />
      <Notification ref="Notification" />
      <SideNotification />
    </body>
  </v-app>
</template>

<script>
import { Network } from "@capacitor/network";
export default {
  name: "SingLayout",
  components: {
    Notification: () => import("~/components/Notification.vue"),
    SideNotification: () => import("~/components/SideNotification.vue")
  },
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
