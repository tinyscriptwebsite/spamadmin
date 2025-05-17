<template>
  <v-app>
    <div class="d-flex flex-wrap">
      <LazyHydrate when-idle>
        <Sidebar />
      </LazyHydrate>
      <div class="crm-right-area">
        <div class="header">
          <div class="row">
            <div class="col-7">
              <h1 class="title-1">{{ pageTitle }}</h1>
            </div>
            <div class="col-5 text-end">
              <LazyHydrate when-idle>
                <CHeader />
              </LazyHydrate>
            </div>
          </div>
        </div>
        <div :class="$route.path === '/messages'
          ? 'crm-page-area d-flex flex-column px-0 pt-0'
          : 'crm-page-area'
          ">
          <nuxt />
          <Notification ref="Notification" />
        </div>
      </div>
      <!-- <v-navigation-drawer v-model="internalVisible" app right temporary width="350">
        
        <v-toolbar flat dense>
          <v-toolbar-title>{{ title }}</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="close">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>

        <v-divider></v-divider>

        <v-card flat class="pa-4">
          <slot />
        </v-card>
      </v-navigation-drawer> -->

      <!-- RIGHT SIDEBAR DRAWER -->
      <v-navigation-drawer v-model="showSidebar" app right temporary width="550" class="p-2">
        <v-toolbar flat dense class="">
          <v-toolbar-title class="fw-semibold">{{ sidebarTitle }}</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="close">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>

        <v-divider></v-divider>

        <v-card flat class="pa-4">
          <component :is="sidebarComponent" v-bind="sidebarProps" />
        </v-card>
      </v-navigation-drawer>
    </div>
  </v-app>
</template>

<script>
import { Network } from "@capacitor/network";

import { mdiArrowUp } from "@mdi/js";
import LazyHydrate from "vue-lazy-hydration";

export default {
  components: {
    LazyHydrate,
    Sidebar: () => import("~/components/Sidebar.vue"),
    CHeader: () => import("~/components/CHeader.vue"),
  },
  data() {
    return {
      fab: false,
      mdiArrowUp,
      socket: { connected: true },
      showSidebar: false,
      sidebarTitle: '',
      sidebarComponent: null,
      sidebarProps: {},
    };
  },
  provide() {
    return {
      openSidebar: this.openSidebar,
    };
  },
  computed: {
    pageTitle() {
      return this.$store.state.page.title;
    },
    getInterval() {
      return this.$store.state.pool.interval;
    },
  },
  watch: {
    "socket.connected"(newVal) {
      this.$store.commit("socket/setSocket", newVal);
    },
    $route(to, from) {
      if (from.path === "/deliveries/all-deliveries") {
        let interval = this.getInterval ? true : false;
        if (interval) {
          clearInterval(this.getInterval);
          this.$store.commit("pool/interval", undefined);
        }
      }
    },
  },
  async created() {
    try {
      Network.addListener("networkStatusChange", (status) => {
        if (!status.connected)
          this.$root.Notification.error("Please check your Internet connection.");
      });
    } catch (error) { }
  },
  async mounted() {
    this.$root.Notification = this.$refs.Notification;
    if (this.$auth.loggedIn) this.createWebSocketConnection();
  },
  methods: {
    openSidebar(title, component, props = {}) {
      this.sidebarTitle = title;
      this.sidebarComponent = component;
      this.sidebarProps = props;
      this.showSidebar = true;
    },
    close() {
      this.showSidebar = false;
      this.sidebarTitle = '';
      this.sidebarComponent = null;
      this.sidebarProps = {};
    },
    async createWebSocketConnection() {
      try {
        this.$store.commit("socket/setSocket", false);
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
        this.$root.Notification.success("websocket connection created successfully");
      } catch (error) {
        this.$store.commit("socket/setSocket", false);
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
