<template>
  <v-text-field
    v-model="key"
    type="text"
    outlined
    label="Search"
    placeholder="+4545 Alex"
    persistent-placeholder
    :loading="loading"
    hide-details
    style="max-width: 300px"
    dense
    class="rounded-lg"
  />
</template>

<script>
export default {
  props: {
    role: {
      type: String,
      default: "CLIENT",
    },
  },
  data() {
    return {
      loading: false,
      key: "",
    };
  },
  watch: {
    key(newVal) {
      if (newVal) this.findBest();
    },
  },
  methods: {
    findBest() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/search?page=1&limit=1&role=${this.role}`,
        method: "post",
        data: {
          key: this.key,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            if (response?.data?.data[0])
              this.$emit("update", {
                key: this.key,
                customer: response?.data?.data[0],
              });
            else this.$root.Notification.info(`${this.key} not found`);
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          else {
            this.dialog = false;
          }
        });
    },
  },
};
</script>
