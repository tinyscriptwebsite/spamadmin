export default ({ app }, inject) => {
  if (typeof google !== "undefined") {
    inject("google", google);
  }
};
