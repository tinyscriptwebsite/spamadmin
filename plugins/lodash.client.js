import _ from "lodash";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.globalProperties.$lodash = _;
  nuxtApp.provide("lodash", _);
});

