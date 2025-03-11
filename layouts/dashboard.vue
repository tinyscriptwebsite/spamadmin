<template>
  <v-app>
    <body>
      <sidebar />

      <div class="crm-right-area">
        <div class="header">
          <div class="row">
            <div class="col-7">
              <h1 class="title-1">{{ pageTitle }}</h1>
            </div>
            <div class="col-5 text-end">
              <c-header />
            </div>
          </div>
        </div>
        <div
          :class="
            $route.path === '/messages'
              ? 'crm-page-area d-flex flex-column px-0 pt-0'
              : 'crm-page-area'
          "
        >
          <nuxt />
          <Notification ref="Notification" />
        </div>
      </div>
    </body>
  </v-app>
</template>

<script>
import { Network } from "@capacitor/network";

import { mdiArrowUp } from "@mdi/js";
import CopyRight from "~/components/CopyRight.vue";
import CHeader from "~/components/CHeader.vue";

export default {
  components: { CopyRight, CHeader },
  data() {
    return {
      fab: false,
      mdiArrowUp,
    };
  },
  computed: {
    pageTitle() {
      return this.$store.state.page.title;
    },
  },
  // head() {
  //   return {
  //     title: "All Deliveries",
  //     script: [
  //       {
  //         src: "http://localhost:4555/js/custom.js",
  //         type: "text/javascript",
  //         defer: true,
  //       },
  //     ],
  //   };
  // },
  async created() {
    try {
      Network.addListener("networkStatusChange", (status) => {
        if (!status.connected)
          this.$root.Notification.error("Please check your Internet connection.");
      });
    } catch (error) {}
  },
  async mounted() {
    this.$root.Notification = this.$refs.Notification;
    if (this.$auth.loggedIn) this.createWebSocketConnection();
  },
  methods: {
    async createWebSocketConnection() {
      try {
        this.$root.socket = await this.$nuxtSocket({
          channel: "/",
          transports: ["websocket"],
          agent: false,
          upgrade: false,
          withCredentials: true,
          reconnection: true,
          auth: { token: this.$auth.strategy.token.get() },
        });
        this.socket = this.$root.socket;
        this.$root.socket.emit("join");
        this.$notify({
          text: "websocket connection created successfully",
        });
        // this.$root.socket.on("closeRoom", (state) => {
        //   this.$store.commit("socket/setRoom", state);
        // });
      } catch (error) {
        // this.$store.commit("socket/setSocket", false);
        console.log(error);
      }
    },
    onScroll(e) {
      if (typeof window === "undefined") return;
      this.fab = window.pageYOffset || e.target.scrollTop || 0 > 20;
    },
  },
};
</script>
