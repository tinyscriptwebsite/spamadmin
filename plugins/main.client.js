import VueApexCharts from "vue3-apexcharts";
import io from "socket.io-client";

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  const apiAddress = config.public.apiAddress || "http://localhost:7010";

  // Socket.IO setup
  const socket = io(apiAddress, {
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    transports: ["websocket"],
  });

  // Make socket available globally in all components
  Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "$socket", {
    value: socket,
    writable: true,
    configurable: true,
  });
  
  nuxtApp.provide("socket", socket);

  // Register ApexCharts
  nuxtApp.vueApp.use(VueApexCharts);

  // Add socket helpers as composable
  nuxtApp.provide("listenSocket", (event, callback) => {
    socket.on(event, callback);
    return () => socket.off(event, callback);
  });
  
  nuxtApp.provide("emitSocket", (event, data) => {
    socket.emit(event, data);
  });
  
  // Note: $listenSocket and $emitSocket are available via provide/inject
  // Use useNuxtApp().$listenSocket or useNuxtApp().$emitSocket in components
});

