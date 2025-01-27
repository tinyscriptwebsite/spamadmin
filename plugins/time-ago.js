import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en";
// TimeAgo.addDefaultLocale(en.locale);
export default ({ app }, inject) => {
  TimeAgo.addLocale(en);
  const TimeAgoConfig = new TimeAgo();
  inject("timeAgo", TimeAgoConfig);
};
