<template>
  <div class="card rounded-4 p-3">
    <div class="card-header-1 row align-items-center">
      <p :class="`card-header-text-1 ${getColor} mb-2`">{{ title }}</p>
      <div
        class="card-header-img-holder col-6 d-inline-flex align-items-center"
      >
        <img
          src="/images/client-icon-1.png"
          width="40"
          height="40"
          :alt="title"
          class="d-block mw-100 h-auto"
        />
        <v-fade-transition hide-on-leave>
          <v-skeleton-loader
            v-if="loading"
            type="card-heading"
            min-width="100"
            max-height="40"
            class="pa-0 ma-0"
            loading
          ></v-skeleton-loader>
        </v-fade-transition>
        <p v-if="!loading" class="title-1 ms-3">{{ state.count || 0 }}</p>
      </div>
      <div class="card-header-cntnt-holder col-6 text-end">
        <p :class="`card-header-text-2 ${getGrowthColor(state?.growth)}`">
          {{ state.growth }}%
        </p>
      </div>
    </div>
    <div class="card-body-1 row">
      <div class="col-6">
        <v-fade-transition v-if="loading" hide-on-leave>
          <v-skeleton-loader
            type="card-heading"
            min-width="100"
            max-height="40"
            class="pa-0 ma-0"
            loading
          ></v-skeleton-loader>
        </v-fade-transition>
        <Timeline
          v-else-if="list && !loading"
          :title="title"
          :items="state.timeline"
        >
          <template #trigger="{ openDrawer }">
            <v-btn
              text
              @click="openDrawer"
              class="black--text d-flex align-center justify-center"
              rounded
            >
              <div class="d-flex"><i class="fas fa-eye me-1"></i> View</div>
              <v-divider />
            </v-btn>
          </template>
        </Timeline>
      </div>
      <div class="col-6 text-end">
        <ClientAnalytics
          id="ao-pending"
          :title="`${title}`"
          :data="list"
          statusType="Created At"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { calculateGrowth, groupArrayByDate, growthColor } from "~/utils/utils";
import Timeline from "./Timeline.vue";
import moment from "moment";

export default {
  props: {
    classText: {
      type: String,
      default: "text-blue-1",
    },
    title: {
      type: String,
      default: "New Clients",
    },
    color: {
      type: String,
      default: "",
    },
    defaultQuery: {
      type: String,
      default: "",
    },
    originalStart: {
      type: Date,
      default: "",
    },
    originalEnd: {
      type: Date,
      default: "",
    },
  },
  computed: {
    getColor() {
      if (this.title === "New Clients") {
        return "text-blue-1";
      } else if (this.title === "Active Clients") {
        return "text-green-1";
      } else {
        return "text-orange-1";
      }
    },
  },
  data() {
    return {
      loading: false,
      list: [],
      state: {
        count: 0,
        growth: "",
        timeline: [],
        analytics: [],
      },
    };
  },
  mounted() {
    this.getReport();
  },
  watch: {
    defaultQuery(newVal) {
      this.getReport();
    },
  },
  methods: {
    getGrowthColor(value) {
      return growthColor(value);
    },
    getReport() {
      // this.data = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/dashboard/client-all-page-report${this.defaultQuery}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.listAll = response.data.data || [];

            // Filter to show only orders within original selected range
            const originalStart = new Date(this.originalStart);
            const originalEnd = new Date(this.originalEnd);
            originalStart.setHours(0, 0, 0, 0);
            originalEnd.setHours(23, 59, 59, 999);

            this.list = this.listAll.filter((client) => {
              const createdAt = new Date(client.createdAt);
              return createdAt >= originalStart && createdAt <= originalEnd;
            });

            const previousStart = new Date(originalStart);
            previousStart.setDate(
              originalStart.getDate() -
                (originalEnd - originalStart) / (1000 * 60 * 60 * 24)
            );

            const previousEnd = new Date(originalStart);
            previousEnd.setDate(originalStart.getDate() - 1);
            previousStart.setHours(0, 0, 0, 0);
            previousEnd.setHours(23, 59, 59, 999);
            const previousPeriodClients = this.listAll.filter((client) => {
              const createdAt = new Date(client.createdAt);
              return createdAt >= previousStart && createdAt <= previousEnd;
            });

            const dateWiseClients = groupArrayByDate(this.list);
            this.state = {
              count: this.list.length,
              growth: calculateGrowth(
                this.list.length,
                previousPeriodClients.length
              ),
              timeline: dateWiseClients.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: dateWiseOrder.orders.length,
                  details: dateWiseOrder.orders.map((order) => {
                    return {
                      first: `${
                        order.fullName + " " + order.lastName
                      } - onboard at - ${moment(order.createdAt).format(
                        "hh:mma"
                      )} by ${order?.creator?.fullName || "N/A"}`,
                    };
                  }),
                };
              }),
              analytics: dateWiseClients,
            };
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
