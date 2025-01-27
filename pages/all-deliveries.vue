<template>
  <h3>Please complete this section</h3>
</template>

<script>
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "All Deliveries");
  },
};
</script>

<style></style>
