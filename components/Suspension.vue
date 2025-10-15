<template>
  <v-dialog v-model="dialog" max-width="500">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        v-bind="attrs"
        v-on="on"
        style="border: 1px solid black !important"
        color="transparent"
        class="border-black border black--text rounded-lg me-1 py-5"
        depressed
        title="Suspend Driver"
      >
        <img
          src="/images/suspend.svg"
          alt="Suspend"
          width="18"
          height="16"
          class="mw-100 h-auto me-2"
        />
        <!-- <span class="font-weight-medium"> Suspend</span> -->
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
                  :loading="loading"
                  class="btn-green-1 m-0 w-100 text-center green white--text"
                  depressed
                  large
                  @click="doJob"
                >
                  <i class="fas fa-check me-1"></i> Yes Suspend
                </v-btn>
              </div>
              <div class="col-6">
                <v-btn
                  depressed
                  large
                  class="red white--text w-100 text-center rounded-lg"
                  @click="dialog = !dialog"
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
  },
  data() {
    return {
      dialog: false,
      loading: false,
      reason: "",
    };
  },
  methods: {
    doJob() {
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
            this.dialog = false;
            this.$root.Notification.error("Driver Suspended Successfully");
            this.$emit("update", true);
          } else if (response.data.message) {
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
