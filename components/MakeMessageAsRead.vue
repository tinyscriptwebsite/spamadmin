<template></template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
  },
  mounted() {
    this.makeMessageAsRead();
  },
  methods: {
    async makeMessageAsRead() {
      const { data } = await this.$axios({
        url: `/api/v1/chat/messages/read/${this.id}`,
        method: "get",
      });
      if (data.status) this.$emit("update");
    },
  },
};
</script>
