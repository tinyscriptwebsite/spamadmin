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
        // console.log(message.status)
        if (!message.status) console.log(payload.message.message);
        else {
          if (payload.type === "config") {
            this.channel = message?.data?.channel;
          } else if (payload.type === "process") {
            // console.log(this.channel, message.data.channel);
            if ((this.channel = message.data.channel)) {
              const location = JSON.parse(message.data.location);
              // console.log(location);
              this.$emit("update", location);
            }
          }
        }
      };
      // this.events.onerror = (e) => {
      //   if (this.events.readyState === 2) console.log("لطفا کمی صبر کنید");
      // };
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
