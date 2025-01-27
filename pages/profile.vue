<template>
  <div>Profile</div>
</template>

<script>
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Profile");
  },
};
</script>

<style></style>
