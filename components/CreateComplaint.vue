<template>
  <v-dialog v-model="dialog" max-width="450">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
      class="black--text !px-1 me-1 d-inline-flex rounded-lg align-items-center justify-content-center position-relative font-weight-bold"
      depressed
      v-bind="attrs"
      v-on="on"
      color="transparent"
      style="border: 1px solid black !important; min-width: 45px; padding-inline: 8px;"
      title="Create Note"
    >
      <img
        src="/images/note-icon.svg"
        alt="complaint"
        width="24"
        height="24"
      />
    </v-btn>
    </template>
    <v-card class="pa-4">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title fw-semibold" id="modalTitleId">Note</h5>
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
            <span class="opacity-75 fw-medium">Note by:</span>
          </p>
          <v-radio-group v-model="body.complaintBy" row hide-details>
            <v-radio label="Dispatcher" v-if="creator" :value="creator"></v-radio>
            <v-radio label="Client" v-if="client" :value="client"></v-radio>
            <v-radio label="Driver" v-if="driver" :value="driver"></v-radio>
          </v-radio-group>

          <textarea name="" class="form-control shadow-none mt-2" id="" v-model="body.description" placeholder="Note"
            rows="4"></textarea>
          <div class="row mt-3 gx-2">
            <div class="col-6">
              <v-btn :loading="loading" large depressed class="black white--text rounded-lg m-0 w-100 text-center"
                @click="submit">
                <i class="fas fa-check me-1"></i> Submit
              </v-btn>
            </div>
            <div class="col-6">
              <v-btn large depressed class="w-100 text-center border border-black black--text rounded-lg" @click="dialog = false">
                <i class="fas fa-times me-1"></i> Cancel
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
      if (this.driver === newVal) this.body.complaintByText = "Driver Note";
      if (this.client === newVal) this.body.complaintByText = "Client Note";
      if (this.creator === newVal) this.body.complaintByText = "Dispatcher Note";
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
            this.$emit("update", response.data.data);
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
