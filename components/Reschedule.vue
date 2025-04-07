<template>
  <v-dialog v-model="dialog" max-width="500">
    <template v-slot:activator="{ on, attrs }">
      <v-btn v-bind="attrs" v-on="on" depressed class="rounded-lg blue white--text">
        Reschedule</v-btn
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
        <v-btn v-if="!loading" icon color="blue" :loading="loadingCommit" @click="submit">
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
            <v-list-item :key="item._id" :id="item._id">
              <v-list-item-avatar> #{{ item.orderId }} </v-list-item-avatar>
              <v-list-item-content>
                <v-list-item-title>
                  <p class="pd-title-1">{{ item.status?.replaceAll("_", " ") }}</p>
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
  </v-dialog>
</template>

<script>
import draggable from "vuedraggable";
import { mdiCheck } from "@mdi/js";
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
      this.loadingCommit = true;
      console.log("-----");
      const payload = {
        driver: this.driver,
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
      console.log("-----");
      console.log(payload);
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
