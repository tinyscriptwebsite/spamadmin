<template></template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      events: undefined,
      channel: undefined,
    };
  },
  mounted() {
    this.listen();
  },
  methods: {
    listen() {
      if (!process.client) return;
      const bearerToken = this.$axios.defaults.headers.common.Authorization;
      const token = bearerToken.split(" ")[1];
      this.events = new EventSource(
        this.$axios.defaults.baseURL +
        `/api/v1/authentication/driver-live-location-report/${this.id}?authorization=${token}`,
        {
          withCredentials: true,
        }
      );
      this.events.onmessage = (e) => {
        const payload = JSON.parse(e.data);
        const message = payload.message;
        if (message.status) {
          if (payload.type === "config") {
            this.channel = message?.data?.channel;
          } else if (payload.type === "process") {
            if ((this.channel = message.data.channel)) {
              console.log(message.data);
              const location = JSON.parse(message.data.location);
              this.$emit("update", location);
            }
          }
        }
      };
    },
  },
  beforeDestroy() {
    if (this.events) this.events.close();
  },
  destroyed() {
    if (this.events) this.events.close();
  },
};
</script>
