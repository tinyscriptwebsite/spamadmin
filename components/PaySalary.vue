<template>
  <v-dialog v-model="dialog" width="500">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        :loading="loading"
        style="border: 1px solid black !important"
        color="black"
        class="rounded-lg white--text font-weight-bold py-5"
        depressed
        v-bind="attrs"
        v-on="on"
      >
        <i class="fas fa-coins me-1"></i>
        <span class="font-weight-medium"> Pay Salary</span>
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
              Pay
            </h5>
          </div>
          <div class="modal-body text-center">
            <div class="d-flex align-items-center">
              <a
                @click="decreaseAmount"
                class="ado-package-btn-1 ado-package-btn-1-decrease me-2"
                ><i class="fas fa-minus"></i
              ></a>
              <div class="input-group ado-package-item-input-group">
                <div class="input-group-text">
                  <p class="fw-semibold">$</p>
                </div>
                <input
                  type="number"
                  class="form-control shadow-none border-start-0"
                  placeholder="Enter Pay"
                  required
                  v-model="amount"
                />
              </div>
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-increase ms-2"
                @click="increaseAmount"
                ><i class="fas fa-plus"></i
              ></a>
            </div>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <v-btn
                  @click="pay"
                  type="button"
                  class="btn-black-1 black white--text m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-check me-1"></i> Yes, Pay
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
    tag: {
      type: String,
      default: "DRIVER",
    },
  },
  data() {
    return {
      dialog: false,
      loading: false,
      amount: 100,
    };
  },
  methods: {
    decreaseAmount() {
      if (this.amount <= 10) return;
      this.amount -= 10;
    },
    increaseAmount() {
      this.amount += 10;
    },
    pay() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/payment`,
        method: "post",
        data: {
          customer: this.id,
          tag: "DRIVER",
          amount: this.amount,
          description: "Payment",
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            this.$emit("update", true);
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
