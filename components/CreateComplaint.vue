<template>
  <v-dialog v-model="dialog" max-width="450">
    <template v-slot:activator="{ on, attrs }">
      <a v-bind="attrs" v-on="on" class="btn-orange-1 d-inline-block me-1 white--text"
        >Complaint</a
      >
    </template>
    <v-card class="pa-4">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title fw-semibold" id="modalTitleId">Complaint</h5>
        </div>
        <div class="modal-body my-2">
          <p class="fw-medium mb-2">
            <span class="opacity-75 fw-medium">Order ID:</span>
            <span v-if="orderId">#{{ orderId }}</span>
          </p>
          <p class="fw-medium mb-2">
            <span class="opacity-75 fw-medium">Driver Name:</span> {{ currentDriverName }}
          </p>
          <p class="fw-medium mb-2">
            <span class="opacity-75 fw-medium">Complaint by:</span>
          </p>
          <v-radio-group v-model="body.complaintBy" row hide-details>
            <v-radio label="Creator" v-if="creator" :value="creator"></v-radio>
            <v-radio label="Client" v-if="client" :value="client"></v-radio>
            <v-radio label="Driver" v-if="driver" :value="driver"></v-radio>
          </v-radio-group>

          <textarea
            name=""
            class="form-control shadow-none mt-2"
            id=""
            v-model="body.description"
            placeholder="Complaint"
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
                <i class="fas fa-check me-1"></i> Submit
              </v-btn>
            </div>
            <div class="col-6">
              <button
                type="button"
                class="btn-red-1 m-0 w-100 text-center"
                @click="dialog = false"
              >
                <i class="fas fa-times me-1"></i> Cancel
              </button>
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
    driver: {
      type: String,
      default: "",
    },
    client: {
      type: String,
      default: "",
    },
    creator: {
      type: String,
      default: "",
    },
    order: {
      type: String,
      default: "",
    },
    orderId: {
      type: Number,
      default: 0,
    },
    currentDriverName: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      dialog: false,
      loading: false,
      body: {
        complaintBy: undefined,
        complaintByText: undefined,
        description: "",
      },
    };
  },
  watch: {
    "body.complaintBy"(newVal) {
      if (this.driver === newVal) this.body.complaintByText = "Driver Complaint";
      if (this.client === newVal) this.body.complaintByText = "Client Complaint";
      if (this.creator === newVal) this.body.complaintByText = "Creator Complaint";
    },
  },
  methods: {
    submit() {
      this.loading = true;
      this.body.order = this.order;
      this.$axios({
        url: `/api/v1/complaint`,
        method: "post",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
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
