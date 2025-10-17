<template>
  <v-dialog v-model="dialog" max-width="350">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        v-if="showAsBtn"
        v-bind="attrs"
        v-on="on"
        color="black"
        class="rounded-lg font-weight-bold me-1 text-white py-5"
        depressed
        title="Delete Client"
      >
        <i class="fa-solid fa-trash-can fa-xl me-1"></i>
        <span class="font-weight-medium">Delete</span>
      </v-btn>

      <v-btn
        v-else
        v-bind="attrs"
        v-on="on"
        icon
        color="black"
        class="list-action-1 py-5"
        title="Delete"
      >
        <v-icon>mdi-trash-can-outline</v-icon>
      </v-btn>
    </template>
    <v-card class="pa-4" rounded="xl">
      <div role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5
              class="modal-title fw-semibold d-table mx-auto"
              id="modalTitleId"
            >
              Delete Client
            </h5>
          </div>
          <div class="modal-body text-center">
            <i class="fas fa-exclamation-triangle fa-2x mb-2 text-danger"></i>
            <p class="fw-medium">
              Are you sure,<br />you want to delete this client?
            </p>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <v-btn
                  @click="submit"
                  type="button"
                  class="btn-black-1 black white--text m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-check me-1"></i> Yes
                </v-btn>
              </div>
              <div class="col-6">
                <v-btn
                  @click="dialog = false"
                  type="button"
                  class="border border-black m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-times me-1"></i> Cancel
                </v-btn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
    showAsBtn: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dialog: false,
      loading: false,
    };
  },
  mounted() {},

  methods: {
    submit() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.id}`,
        method: "delete",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            if (!this.showAsBtn) this.$emit("update");
            this.$router.push("/clients/all-clients");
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
