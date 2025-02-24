<template>
  <div class="form-group">
    <!-- <label class="fw-semibold" for="">Search</label> -->
    <input
      v-model="phone"
      
      type="text"
      class="form-control shadow-none"
      placeholder="Search"
    />
  </div>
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
      phone: "",
    };
  },
  watch: {
    phone(newVal) {
      if (newVal) this.findBest();
    },
  },
  methods: {
    findBest() {
      this.$axios({
        url: `/api/v1/customer/search?page=1&limit=1&role=${this.role}`,
        method: "post",
        data: {
          key: this.phone,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$emit("update", {
              phone: this.phone,
              customer: response?.data?.data[0],
            });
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
