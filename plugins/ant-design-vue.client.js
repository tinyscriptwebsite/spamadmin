import { TimePicker } from "ant-design-vue";
import "ant-design-vue/dist/reset.css";

export default defineNuxtPlugin((nuxtApp) => {
  // Register TimePicker component globally
  nuxtApp.vueApp.component("a-time-picker", TimePicker);
});

