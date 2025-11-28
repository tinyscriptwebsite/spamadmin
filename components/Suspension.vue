<template>
  <v-dialog v-model="dialog" max-width="500">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        v-bind="attrs"
        v-on="on"
        color="black"
        class="white--text rounded-lg py-5"
        depressed
        :title="`Suspend ${title}`"
      >
        <img
          src="/images/suspend.svg"
          style="filter: invert(1)"
          alt="Suspend"
          width="18"
          height="16"
          class="mw-100 h-auto"
        />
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
              Suspension Reason
            </h5>
          </div>
          <div class="modal-body text-center">
            <textarea
              rows="4"
              name=""
              id=""
              v-model="reason"
              class="form-control shadow-none"
              placeholder="Please enter Suspension Reason"
            ></textarea>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <v-btn
                  @click="submit"
                  type="button"
                  class="btn-black-1 black white--text m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-check me-1"></i> Yes, Suspend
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
    title: {
      type: String,
      default: "Driver",
    },
  },
  data() {
    return {
      dialog: false,
      loading: false,
      reason: "",
    };
  },
  methods: {
    submit() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.id}/suspend`,
        method: "patch",
        data: {
          reason: this.reason,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$root.Notification.success(
              `${this.title} Suspended Successfully`
            );
            this.$emit("update", true);
            this.dialog = false;
          } else {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>
