<template></template>
<script>
export default {
  created() {
    this.$root.socket.on("typing", (msg, cb) => {
      this.$emit("update", { type: "typing", data: JSON.parse(msg) });
    });
    this.$root.socket.on("offline", (msg, cb) => {
      this.$emit("update", { type: "offline", data: JSON.parse(msg) });
    });
    this.$root.socket.on("online", (msg, cb) => {
      this.$emit("update", { type: "online", data: JSON.parse(msg) });
    });
    this.$root.socket.on("message", (msg, cb) => {
      this.$emit("update", { type: "message", data: JSON.parse(msg) });
    });
    this.$root.socket.on("create_chat", (msg, cb) => {
      this.$emit("update", { type: "create_chat", data: JSON.parse(msg) });
    });
    this.$root.socket.on("order", (msg, cb) => {
      this.$emit("update", { type: "order", data: msg });
    });
    this.$root.socket.on("remaining_minutes", (msg, cb) => {
      this.$emit("update", {
        type: "remaining_minutes",
        data: JSON.parse(msg),
      });
    });
  },
};
</script>
