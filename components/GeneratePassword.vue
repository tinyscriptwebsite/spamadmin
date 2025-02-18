<template>
  <div>
    <a class="text-link-2 text-black me-4 d-table" @click="drawer = true"
      ><i class="fas fa-key me-1"></i> Generate Password</a
    >
    <v-navigation-drawer v-model="drawer" fixed right width="400" app>
      <v-card flat class="pa-4" rounded="xl">
        <div v-if="loading" class="d-flex align-center justify-center">
          <v-progress-circular indeterminate class="mt-5" color="orange" />
        </div>
        <div v-else>
          <div class="charts-header mb-3">
            <p class="charts-title-1">Generate Password</p>
            <a title="Close" @click="drawer = !drawer"><i class="fas fa-times"></i></a>
          </div>
          <div class="form-group mb-3">
            <label class="fw-medium opacity-75 mb-1" for="">User name</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter user name"
              v-model="body.userName"
            />
          </div>
          <div class="form-group mb-3">
            <label class="fw-medium opacity-75 mb-1" for="">Password</label>
            <input
              type="text"
              v-model="body.password"
              class="form-control shadow-none"
              placeholder="Enter password"
            />
          </div>
          <div class="d-flex flex-wrap justify-content-between">
            <a href="javascript:" class="btn-blue-1" @click="copyToClipboard"
              >Copy Details</a
            >
            <a href="javascript:" class="btn-blue-bordered-1" @click="getData"
              >Auto Generate</a
            >
          </div>
          <!-- <div class="d-flex flex-wrap justify-content-end mt-5">
          <a href="javascript:" class="btn-blue-bordered-1 me-2 slider-1-closer"
            ><i class="fas fa-times me-1"></i> Cancel</a
          >
          <a href="javascript:" class="btn-blue-1"
            ><i class="fas fa-save me-1"></i> Save</a
          >
        </div> -->
        </div>
      </v-card>
    </v-navigation-drawer>
  </div>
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
      drawer: false,
      loading: false,
      body: {
        userName: "",
        password: "",
      },
    };
  },
  watch: {
    drawer(newVal) {
      if (newVal) this.getData();
    },
  },
  methods: {
    async copyToClipboard() {
      try {
        await navigator.clipboard.writeText(
          `user name : ${this.body.userName} \npassword : ${this.body.password}`
        );
        this.$root.Notification.info("Copied to clipboard");
        this.drawer = false;
      } catch (err) {
        this.$root.Notification.error("Failed to copy text to clipboard: ", err);
      }
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/new-credentials/${this.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.body = response.data.data;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          this.loading = false;
          this.dialog = false;
        });
    },
  },
};
</script>

<style scoped>
.v-navigation-drawer {
  height: 100vh;
}
</style>
