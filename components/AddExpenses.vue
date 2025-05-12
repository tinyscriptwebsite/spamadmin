<template>
  <v-dialog v-model="dialog" width="500">
    <template v-slot:activator="{ on, attrs }">
      <a class="btn-blue-1 me-1 white--text d-inline-block" v-bind="attrs" v-on="on"
        ><i class="fas fa-coins me-1"></i> New Expense</a
      >
    </template>

    <v-card class="pa-5" rounded="xl">
      <div role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-semibold d-table mx-auto" id="modalTitleId">
              New Expense
            </h5>
          </div>
          <div class="modal-body text-center">
            <div class="d-flex align-items-center my-5">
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
              <div class="col-12">
                <v-select
                  :items="[
                    'SERVER',
                    'DOMAIN',
                    'DEVELOPERS',
                    'FIREBASE',
                    'GOOGLE_MAP',
                    'CLOUD_FLARE',
                  ]"
                  v-model="tag"
                  label="Tag"
                  dense
                  hide-details
                  class="rounded-lg"
                  :menu-props="{
                    nudgeBottom: 40 + 'px',
                    zIndex: 999,
                    rounded: 'lg',
                  }"
                />
              </div>
              <div class="col-12">
                <v-textarea rows="3" v-model="description" label="Description" />
              </div>
              <div class="col-12">
                <v-btn
                  type="button"
                  class="transparent btn-green-1 m-0 w-100 text-center green white--text"
                  depressed
                  large
                  :loading="loading"
                  @click="pay"
                >
                  Save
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
      amount: 100,
      description: "-",
      tag: "SERVER",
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
          tag: this.tag,
          amount: this.amount,
          description: this.description,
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
