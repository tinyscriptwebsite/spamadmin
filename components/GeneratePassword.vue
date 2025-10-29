<template>
  <div>
    <a class="text-link-2 text-black me-4 d-table" @click="drawer = true"
      ><i class="fas fa-key me-1"></i> Generate Password</a
    >
    <v-navigation-drawer v-model="drawer" fixed right width="400" app>
      <v-card flat class="pa-4" rounded="xl">
        <!-- <div v-if="autoGenerateButtonLoading" class="d-flex align-center justify-center">
          <v-progress-circular indeterminate class="mt-5" color="orange" />
        </div> -->
        <div>
          <div class="charts-header mb-3">
            <p class="charts-title-1">Generate Password</p>
            <a title="Close" @click="drawer = !drawer"
              ><i class="fas fa-times"></i
            ></a>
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
            <a class="btn-blue-1 white--text" @click="copyToClipboard"
              >Copy Details</a
            >
            <v-btn
              :loading="autoGenerateButtonLoading"
              class="black white--text rounded-lg"
              outlined
              large
              @click="autoGenerateButton"
              >Auto Generate</v-btn
            >
          </div>
          <div class="d-flex flex-wrap justify-content-end mt-5">
            <a class="btn-blue-bordered-1 me-2" @click="drawer = false"
              ><i class="fas fa-times me-1"></i> Cancel</a
            >
            <v-btn
              large
              depressed
              class="black rounded-lg white--text"
              :loading="saveBtnLoading"
              @click="submitForm"
              ><i class="fas fa-save me-1"></i> Save</v-btn
            >
          </div>
        </div>
      </v-card>
    </v-navigation-drawer>
    <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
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
      autoGenerateButtonLoading: false,
      saveBtnLoading: false,
      body: {
        userName: "",
        password: "",
      },
    };
  },
  methods: {
    async copyToClipboard() {
      try {
        await navigator.clipboard.writeText(
          `user name : ${this.body.userName} \npassword : ${this.body.password}`
        );
        this.$root.Notification.info("Copied to clipboard");
        // this.drawer = false;
      } catch (err) {
        this.$root.Notification.error(
          "Failed to copy text to clipboard: ",
          err
        );
      }
    },
    autoGenerateButton() {
      this.autoGenerateButtonLoading = true;
      this.$axios({
        url: `/api/v1/customer/new-credentials/DRIVER`,
        method: "get",
      })
        .then((response) => {
          this.autoGenerateButtonLoading = false;
          if (response.data.status) {
            this.body = response.data.data;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          this.autoGenerateButtonLoading = false;
          this.drawer = false;
        });
    },
    submitForm() {
      this.saveBtnLoading = true;
      this.$axios({
        url: `/api/v1/customer/new-credentials/${this.id}`,
        method: "post",
        data: this.body,
      })
        .then((response) => {
          this.saveBtnLoading = false;
          if (response.data.status) {
            // this.body = response.data.data;
            this.drawer = false;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          this.saveBtnLoading = false;
          // this.drawer = false;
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
