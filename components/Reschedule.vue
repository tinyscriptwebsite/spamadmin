<template>
  <v-dialog v-model="dialog" max-width="500">
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        v-bind="attrs"
        v-on="on"
        depressed
        class="rounded-lg blue white--text"
      >
        Rearrange Orders</v-btn
      >
    </template>
    <v-card rounded="xl" class="pa-4">
      <div class="d-flex align-center justify-space-between">
        <div>
          <v-card-title>Reschedule</v-card-title>
          <v-card-subtitle
            >Please use drag and drop to update driver schedule</v-card-subtitle
          >
        </div>
        <v-btn
          v-if="!loading"
          icon
          color="blue"
          :loading="loadingCommit"
          @click="submit"
        >
          <v-icon>{{ mdiCheck }}</v-icon>
        </v-btn>
      </div>
      <v-divider />
      <div v-if="loading" class="d-flex align-center justify-center py-10">
        <v-progress-circular indeterminate />
      </div>
      <div class="pa-1" v-else>
        <draggable v-model="items">
          <template v-for="item in items">
            <v-list-item :id="item._id">
              <v-list-item-avatar> #{{ item.orderId }} </v-list-item-avatar>
              <v-list-item-content>
                <v-list-item-title>
                  <p class="pd-title-1">
                    {{
                      isDelayed(item).isDelay &&
                      item.status === EOrderStatus?.PENDING_ORDER
                        ? "PENDING DELAY"
                        : item.status?.replaceAll("_", " ")
                    }}
                  </p>
                </v-list-item-title>
                <v-list-item-subtitle>
                  <p class="pd-text-1"></p>
                </v-list-item-subtitle>
                <v-list-item-subtitle>
                  <p class="pd-text-2">ETA: {{ item.ETA }}</p>
                </v-list-item-subtitle>
              </v-list-item-content>

              <chat-with-person :orderId="item._id" />
            </v-list-item>
          </template>
        </draggable>

        <h3 v-if="items.length === 0">There is no item here yet ...</h3>
      </div>
    </v-card>
    <v-dialog v-model="reasonDialog" max-width="400" height="200">
      <!-- <v-card class="pa-0 px-4 rounded-lg ">
        <v-card-title>Enter Reason</v-card-title>
        <v-textarea v-model="reason" rows="4" label="Reason for reschedule" outlined dense auto-grow />
        <v-card-actions class="d-flex justify-end">
          <v-btn text @click="reasonDialog = false">Cancel</v-btn>
          <v-btn color="blue" dark @click="submitWithReason">Submit</v-btn>
        </v-card-actions>
      </v-card> -->

      <v-card class="pa-6" rounded="xl">
        <div role="document">
          <div class="modal-content">
            <div class="modal-header">
              <h5
                class="modal-title fw-semibold d-table mx-auto"
                id="modalTitleId"
              >
                Enter Reason
              </h5>
            </div>
            <div class="modal-body text-center">
              <textarea
                rows="4"
                name=""
                id=""
                v-model="reason"
                class="form-control shadow-none"
                placeholder="Please Enter Reason For Reschedule"
              ></textarea>
              <div class="row mt-3 gx-2">
                <div class="col-6">
                  <v-btn
                    :loading="loading"
                    class="btn-green-1 m-0 w-100 text-center green white--text"
                    depressed
                    large
                    @click="submitWithReason"
                  >
                    <i class="fas fa-check me-1"></i> Submit
                  </v-btn>
                </div>
                <div class="col-6">
                  <v-btn
                    depressed
                    large
                    class="red white--text w-100 text-center rounded-lg"
                    @click="reasonDialog = false"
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
  </v-dialog>
</template>

<script>
import draggable from "vuedraggable";
import { mdiCheck } from "@mdi/js";
import { isDelayed } from "~/utils/utils";
import { EOrderStatus } from "~/utils/tyeps";
export default {
  components: {
    draggable,
  },
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
    driver: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      mdiCheck,
      dialog: false,
      loading: false,
      loadingCommit: false,
      EOrderStatus,
      reason: "",
      reasonDialog: false,
      items: [],
      server: [],
    };
  },
  watch: {
    dialog(newVal) {
      if (newVal) this.getData();
    },
  },
  methods: {
    submit() {
      const hasChanges = this.items.some(
        (item, index) => item._id !== this.server[index]?._id
      );
      if (hasChanges) {
        this.reasonDialog = true;
      } else {
        this.$root.Notification.info("No changes detected in the schedule.");
      }
      // this.reasonDialog = true
      // this.reason = ""
    },
    submitWithReason() {
      this.loadingCommit = true;
      const payload = {
        driver: this.driver,
        rescheduleReason: this.reason,
        orders: [],
      };
      for (let i = 0; i < this.items.length; i++) {
        const order = this.items[i];
        const oldPosition = this.server[i];
        if (order._id !== oldPosition._id)
          payload.orders.push({
            _id: order._id,
            order: i,
          });
      }
      this.$axios({
        url: `/api/v1/order/reschedule`,
        method: "patch",
        data: payload,
      })
        .then((response) => {
          this.loadingCommit = false;
          if (response.data.status) {
            this.$root.Notification.success(`Reschedule has been completed`);
            this.$emit("update");
            this.dialog = false;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loadingCommit = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          else {
            this.dialog = false;
          }
        });
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order${this.defaultQuery}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.items = response.data.data;
            this.server = response.data.data;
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
