<template>
  <v-dialog v-model="dialog" max-width="290" persistent>
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        :color="state !== 'granted' ? 'orange' : 'success'"
        v-bind="attrs"
        v-on="on"
        dark
        depressed
        class="mx-2"
        rounded
        v-if="showActivator"
      >
        <v-icon left>{{ mdiInformation }}</v-icon
        >Push Notification
      </v-btn>
    </template>
    <!-- style="position: absolute !important; left: 10px !important; top: 10px !important" -->
    <v-card class="py-5 px-7" max-width="300" rounded="xl">
      <div v-if="!showDeniedLayout">
        <v-btn icon color="orange"
          ><v-icon>{{ mdiInformation }}</v-icon></v-btn
        >
        <h3>Push Notification</h3>
        <h5>
          Allow <span class="font-weight-bold">spamFolder</span> to send you
          notifications?
        </h5>
        <div class="mt-5">
          <v-btn
            outlined
            class="rounded-t-xl"
            block
            @click="askNotificationPermission(true)"
            id="enable"
            :loading="loading"
            >Allow</v-btn
          >
          <v-btn
            outlined
            class="rounded-b-xl mt-1"
            block
            @click="dialog = false"
            id="enable"
            >Next Time</v-btn
          >
        </div>
      </div>
      <div v-else>
        <h3>Push Notification Blocked</h3>
        <h5>Your browser blocked the request, please enable it in site information</h5>
        <v-btn
          text
          color="blue"
          rounded
          class="mt-2"
          block
          outlined
          href="https://support.google.com/chrome/answer/114662?hl=en&co=GENIE.Platform%3DDesktop"
          target="_blank"
          >Enable notification</v-btn
        >
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import { PushNotifications } from "@capacitor/push-notifications";
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { mdiInformation } from "@mdi/js";
export default {
  data() {
    return {
      mdiInformation,
      showActivator: false,
      dialog: false,
      showDeniedLayout: false,
      loading: false,
      state: "waiting",
    };
  },
  async created() {
    if (!("Notification" in window)) {
      alert("This browser does not support desktop notification");
    }
    switch (Notification.permission) {
      case "default":
        this.showActivator = true;
        this.dialog = true;
        break;
      case "granted":
        const platform = Capacitor.getPlatform();
        const isAvailablePushNotification = Capacitor.isPluginAvailable(
          "PushNotifications"
        );
        const isAvailableLocalNotification = Capacitor.isPluginAvailable(
          "LocalNotifications"
        );

        if (isAvailablePushNotification)
          PushNotifications.requestPermissions().then((result) => {
            if (result.receive === "granted") PushNotifications.register();
          });
        if (platform === "web") {
          try {
            // this.askNotificationPermission();
            const token = await this.$fire.messaging.getToken();
            this.updateFirebase(token);
            this.state = "granted";
            this.$fire.messaging.onMessage(async (payload) => {
              if (isAvailableLocalNotification) {
                console.log(payload)
                await LocalNotifications.schedule({
                  notifications: [
                    {
                      title: payload.notification.title,
                      body: payload.notification.body,
                      smallIcon: payload.notification.imageUrl,
                      largeIcon: payload.notification.imageUrl,
                      extra: {
                        route: "https://spam-folder.app/profile",
                      },
                    },
                  ],
                });
              } else
                this.$root.Notification.success(
                  payload.notification.title + "\n" + payload.notification.body
                );
            });
          } catch (error) {
            // this.askNotificationPermission();
          }
        }
        break;
      case "denied":
        this.dialog = true;
        this.showActivator = true;
        this.showDeniedLayout = true;
        break;
      default:
        break;
    }
  },
  methods: {
    async askNotificationPermission(isFromBnt = false) {
      this.loading = true;
      if (isFromBnt) this.dialog = false;
      if (!("Notification" in window))
        alert("This browser does not support desktop notification");
      else if (Notification.permission !== "denied") {
        // We need to ask the user for permission
        this.dialog = true;
        this.state = Notification.permission;
        Notification.requestPermission().then((permission) => {
          this.loading = false;
          // If the user accepts, let's create a notification
          if (permission === "granted") {
          }
          switch (permission) {
            case "granted":
              this.dialog = false;
              this.showActivator = false;
              location.reload();
              break;
            case "denied":
              this.showDeniedLayout = true;
              break;
            default:
              break;
          }
        });
      }

      if (Notification.permission === "denied")
        if (this.dialog === false) {
          this.dialog = true;
          this.showDeniedLayout = true;
        }
    },
    updateFirebase(token) {
      this.$axios({
        url: `/api/v1/authentication/firebase`,
        method: "PATCH",
        data: {
          firebase: token,
        },
      });
    },
  },
};
</script>
