import Vue from "vue";
import VueApexCharts from "vue-apexcharts";
import io from "socket.io-client"; // Import socket.io-client
import { _API_ADDRESS } from "~/utils/constants";

// Register ApexCharts component globally
Vue.use(VueApexCharts);
Vue.component("apexchart", VueApexCharts);

// Socket.IO setup
const socket = io(_API_ADDRESS, {
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  transports: ["websocket"],
});

// Make socket available globally in all components
Vue.prototype.$socket = socket;

// Optional mixin with socket helpers
Vue.mixin({
  methods: {
    $listenSocket(event, callback) {
      this.$socket.on(event, callback);
      // Auto-remove listener when component is destroyed
      this.$once("hook:beforeDestroy", () => {
        this.$socket.off(event, callback);
      });
    },
    $emitSocket(event, data) {
      this.$socket.emit(event, data);
    },
  },
});

// Your existing Vue initialization
new Vue({
  // ... your existing configuration
}).$mount("#app");
