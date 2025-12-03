import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en";

export default defineNuxtPlugin((nuxtApp) => {
  TimeAgo.addLocale(en);
  const TimeAgoConfig = new TimeAgo();
  
  nuxtApp.vueApp.config.globalProperties.$timeAgo = TimeAgoConfig;
  nuxtApp.provide("timeAgo", TimeAgoConfig);
});

