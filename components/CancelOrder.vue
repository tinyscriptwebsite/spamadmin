<template>
  <v-dialog v-model="dialog" max-width="450">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        v-bind="attrs"
        v-on="on"
        style="border: 1px solid black !important"
        color="transparent"
        class="border-black transparent border rounded-lg black--text py-5"
        depressed
      >
        <v-icon size="18" class="me-1">mdi-close</v-icon>
        <span class="font-weight-medium">Cancle Order</span>
      </v-btn>
    </template>
    <v-card class="pa-4">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title fw-semibold" id="modalTitleId">
            Cancel Reason
          </h5>
        </div>
        <v-divider />
        <div class="modal-body my-2">
          <p class="fw-medium mb-2">
            <span class="opacity-75 fw-medium">Cancelled by:</span>
          </p>
          <v-radio-group v-model="body.status" row hide-details>
            <v-radio label="Creator" value="CANCELLED_BY_DISPATCHER"></v-radio>
            <v-radio label="Client" value="CANCELLED_BY_CLIENT"></v-radio>
            <v-radio label="Driver" value="CANCELLED_BY_DRIVER"></v-radio>
          </v-radio-group>

          <textarea
            name=""
            class="form-control shadow-none mt-2"
            id=""
            v-model="body.cancelReason"
            placeholder="Reason"
            rows="4"
          ></textarea>
          <div class="row mt-3 gx-2">
            <div class="col-6">
              <v-btn
                :loading="loading"
                large
                type="button"
                depressed
                class="green white--text rounded-lg m-0 w-100 text-center"
                @click="submit"
              >
                <i class="fas fa-check me-1"></i> Yes
              </v-btn>
            </div>
            <div class="col-6">
              <v-btn
                depressed
                class="red white--text w-100 text-center rounded-lg"
                large
                @click="dialog = false"
              >
                <i class="fas fa-times me-1"></i> No
              </v-btn>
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
      body: {
        status: undefined,
        cancelReason: "",
      },
    };
  },
  methods: {
    submit() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/cancel-by-operator/${this.id}`,
        method: "post",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            this.$emit("update");
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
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
