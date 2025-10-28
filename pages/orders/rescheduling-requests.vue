<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
        </div>
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-6">
              <v-text-field
                type="text"
                prefix="🔍"
                placeholder="Search..."
                id="to-search"
                outlined
                hide-details
                dense
                class="rounded-lg"
                v-model="search"
              />
            </div>
            <div class="cc-header-1-col col-6">
              <v-card outlined rounded="lg" class="pa-1">
                <v-tabs
                  v-model="querySwitch"
                  hide-slider
                  fixed-tabs
                  :show-arrows="false"
                  height="38"
                  active-class="black white--text rounded-lg"
                  class="primary--text"
                >
                  <v-tab v-for="item in tabs" :key="item">{{ item }}</v-tab>
                </v-tabs>
              </v-card>
            </div>
          </div>
          <div class="table-responsive">
            <v-data-table
              ref="dataTable"
              :headers="headers"
              multi-sort
              :page.sync="page"
              hide-default-footer
              :items="filteredList"
              :items-per-page="10"
              :mobile-breakpoint="0"
              class="elevation-0"
              :search="search"
              :loading="loading"
              item-key="_id"
              @page-count="pageCount = $event"
            >
              <template #[`item.status`]="{ item }">
                <span
                  v-if="item.status === 'RESCHEDULED'"
                  class="badge badge-cyan-1"
                >
                  {{ item.status.replaceAll("_", " ") }}
                </span>
                <span v-else class="badge badge-purple-1">
                  {{ item.status.replaceAll("_", " ") }}
                </span>
              </template>
              <template #[`item.product`]="{ item }">
                <div>
                  {{ item.product?.map((p) => p.name).join(", ") }}
                  <br />
                  {{ formatWeight(item.orderQuantity) }}
                </div>
              </template>
              <template #[`item.createdAt`]="{ item }">
                {{ new Date(item.createdAt).toDateString("ca") }} <br />
              </template>
              <template #[`item.orderQuantity`]="{ item }">
                {{ formatWeight(item.orderQuantity) }}
              </template>
              <template #[`item.orderId`]="{ item }">
                <div class="dt-type-numeric dtr-control">
                  <nuxt-link
                    :to="`/orders/details/${item._id}`"
                    class="order-id-text-1 text-decoration-underline d-block"
                    >#{{ item.orderId }}</nuxt-link
                  >
                  <div class="d-flex align-center justify-start pa-1">
                    <blocked-history
                      v-if="item.driver && item.driver?.blocked"
                      :items="item.driver.blockHistory"
                    />
                  </div>
                </div>
              </template>
              <template #[`item.orderAmount`]="{ item }">
                ${{ item.orderAmount }}
              </template>
              <template #[`item.customer`]="{ item }">
                <div>
                  <nuxt-link
                    :to="`/clients/details/${item?.client?._id}`"
                    style="margin-inline: auto"
                    class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75"
                    >{{ item?.client?.fullName }}</nuxt-link
                  >
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <span
                        class="d-inline-block text-truncate"
                        style="max-width: 100px"
                        v-bind="attrs"
                        v-on="on"
                      >
                        {{ item?.client?.address }}
                      </span>
                    </template>
                    <span> Address :{{ item?.client?.address }} </span>
                  </v-tooltip>
                  <!-- {{ item?.client?.address }} -->
                </div>
              </template>
              <template #[`item.creator`]="{ item }">
                <div>
                  <span
                    class="text-black mx-auto fw-medium mb-1 d-table opacity-75"
                    >{{ item?.creator?.role }}
                  </span>
                  {{ item?.creator?.fullName }}
                </div>
              </template>
              <template #[`item.confirm`]="{ item }">
                <div v-if="item?.status?.includes('RESCHEDULE_REQUEST')">
                  <reschedule-order
                    @update="getData"
                    :id="item?._id"
                    :orderData="item"
                    @rescheduleDate="onRescheduleDate"
                    :showDefaultButton="false"
                  >
                    <template #trigger="{ open, item }">
                      <v-btn @click="open" color="primary" small>
                        <i class="fas fa-clock me-1"></i>
                        Confirm
                      </v-btn>
                    </template>
                  </reschedule-order>
                </div>
                <div v-else class="mb-2">
                  <div class="d-flex justify-center align-center ga-8">
                    <nuxt-link
                      :to="'/orders/details/' + item._id"
                      class="list-action-1 mx-1 black--text"
                      title="View"
                    >
                      <i class="fas fa-eye"></i>
                    </nuxt-link>
                    <delete-order
                      :id="item._id"
                      :reloadRequired="false"
                      @update="getData"
                      class="ml-2"
                    />
                    <nuxt-link
                      :to="'/messages'"
                      class="list-action-1 mx-1 black--text"
                      title="View"
                    >
                      <img
                        src="/images/chat-icon.svg"
                        alt="complaint"
                        width="20"
                        height="19"
                        class="mw-100 h-auto"
                      />
                    </nuxt-link>
                    <complaint
                      v-if="item.hasComplaint"
                      showingStyle="icon"
                      :data="item"
                      :defaultQuery="`?order=${item._id}`"
                    />
                  </div>
                </div>
              </template>
            </v-data-table>
          </div>
          <div class="d-flex align-center justify-end">
            <v-pagination
              v-model="page"
              class="elevation-0"
              color="primary"
              circle
              total-visible="5"
              prev-icon="mdi-menu-left"
              next-icon="mdi-menu-right"
              :length="pageCount"
            ></v-pagination>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { formatWeight } from "~/utils/utils";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Orders / Reschedule");
  },
  head() {
    return {
      title: "Reschedule",
    };
  },
  data() {
    return {
      formatWeight,
      loading: false,
      list: [],
      filteredList: [],
      tabs: ["All", "Requested", "Approved"],
      querySwitch: 0,
      allList: [],
      page: 1,
      limit: 500,
      query: "",
      pageCount: 0,
      date: undefined,
      orderStatusQuery: "",
      search: "",
      headers: [
        {
          text: "Order No.",
          value: "orderId",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Product",
          value: "product",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Order Date",
          value: "createdAt",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Created By",
          value: "creator",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Customer",
          value: "customer",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Driver",
          value: "driver.fullName",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Price",
          value: "orderAmount",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Status",
          value: "status",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 mx-0 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-0"],
        },
        {
          text: "Action",
          value: "confirm",
          sortable: false,
          align: "center",
          class: "text-no-wrap subtitle-1 mx-0 px-0",
          groupable: false,
          filterable: false,
          cellClass: ["text-no-wrap px-0"],
        },
      ],
    };
  },
  watch: {
    querySwitch(newVal) {
      switch (newVal) {
        case 0:
          this.query = ""; // "All"
          break;
        case 1:
          this.query = "RESCHEDULE_REQUEST"; // "Requested"
          break;
        case 2:
          this.query = "RESCHEDULED"; // "Approved"
          break;
      }
      this.updateList();
    },
  },

  methods: {
    updateList() {
      this.filteredList = this.list.filter(
        (item) => !this.query || item.status === this.query
      );
    },
    onRescheduleDate() {
      this.getData();
    },
    formatTime(time) {
      return moment(time).format("hh:mm A");
    },
    afterUpdateDate(selectedDate) {
      const end = new Date(selectedDate.end);
      const originalStart = new Date(selectedDate.start);

      // Save original range for later filtering
      this.originalStart = new Date(originalStart);
      this.originalEnd = new Date(end);

      // Calculate duration (in days)
      const durationInMs = end - originalStart;
      const durationInDays = Math.ceil(durationInMs / (1000 * 60 * 60 * 24));

      // Set 3x range
      const newStart = new Date(end);
      newStart.setDate(end.getDate() - durationInDays * 3);

      newStart.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);

      this.start = newStart;
      this.end = end;
      this.getData();
    },
    getData() {
      this.list = [];
      this.renderTable += 1;
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/reschedule?page=${this.page}&limit=${this.limit}&deleted=false${this.orderStatusQuery}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
        method: "get",
      })
        .then((response) => {
          if (response.data.status) {
            this.allList = response.data.data;
            // Filter to show only orders within original selected range
            const originalStart = new Date(this.originalStart);
            const originalEnd = new Date(this.originalEnd);
            originalStart.setHours(0, 0, 0, 0);
            originalEnd.setHours(23, 59, 59, 999);

            this.list = this.allList.filter((order) => {
              const deliveryDate = new Date(order.deliveryDate);
              return (
                deliveryDate >= originalStart && deliveryDate <= originalEnd
              );
            });
            this.filteredList = this.list;
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        })
        .finally(() => {
          this.loading = false;
        });
    },
  },
};
</script>

<style scoped>
/* Optional: Add pointer cursor to rows */
.v-data-table tbody tr {
  cursor: pointer;
}
</style>
