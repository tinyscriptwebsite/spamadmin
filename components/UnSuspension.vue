<template>
  <v-btn
    v-bind="attrs"
    v-on="on"
    style="border: 1px solid black !important"
    color="transparent"
    class="border-black border black--text rounded-lg me-1 py-5"
    depressed
    title="Suspend Driver"
    @click="unsuspendDriver"
  >
    <i class="fa-regular fa-user me-1"></i>
    <!-- <span class="font-weight-medium"> UnSuspend</span> -->
  </v-btn>
</template>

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
      loading: false,
    };
  },
  methods: {
    unsuspendDriver() {
      this.$axios({
        url: `/api/v1/customer/${this.id}/un-suspend`,
        method: "patch",
      })
        .then((response) => {
          if (response.data.status) {
            this.$root.Notification.success("Driver unsuspended successfully.");
            this.$emit("update", true);
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>
