<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <create-order />
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Unpaid Collection</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="Pending Order"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">${{ state.unpaid.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <Timeline
                :items="state.unpaid.timeline"
                title="Unpaid Collection"
              >
                <template #trigger="{ openDrawer }">
                  <a
                    href="javascript:"
                    @click="openDrawer"
                    class="text-link-1 text-black opacity-75 fw-bold border-0"
                  >
                    <i class="fas fa-eye me-1"></i> View</a
                  >
                </template>
              </Timeline>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Paid Collection</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="Pending Delay"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">${{ state.paid.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <Timeline :items="state.paid.timeline" title="Paid Collection">
                <template #trigger="{ openDrawer }">
                  <a
                    href="javascript:"
                    @click="openDrawer"
                    class="text-link-1 text-black opacity-75 border-0"
                  >
                    <i class="fas fa-eye me-1"></i> View</a
                  >
                </template>
              </Timeline>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-3">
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
          </div>
          <div class="table-responsive">
            <v-data-table
              :headers="headers"
              ref="dataTable"
              multi-sort
              :page.sync="page"
              hide-default-footer
              :items="list"
              :items-per-page="10"
              :mobile-breakpoint="0"
              class="elevation-0"
              :search="search"
              :loading="loading"
              item-key="_id"
              @page-count="pageCount = $event"
            >
              <template #[`item.status`]="{ item }" class="">
                <span
                  :class="{
                    'badge badge-red-1': item.status.includes('CANCELLED'),
                    'badge badge-yellow-1': item.status.includes('PROGRESS'),
                    'badge badge-green-1': item.status.includes('DELIVERED'),
                    'badge badge-purple-1':
                      item.status.includes('RESCHEDULE_REQUEST'),
                    'badge badge-blue-1': item.status.includes('PENDING'),
                    'badge badge-cyan-1': item.status.includes('RESCHEDULED'),
                  }"
                >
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
                {{ formatTime(item.createdAt, "MM/DD/YYYY") }}<br />
                {{ formatTime(item.createdAt, "hh:mm A") }}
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
              <template #[`item.unpaid`]="{ item }">
                ${{ item.unpaidCollection }}
              </template>
              <template #[`item.paid`]="{ item }">
                ${{ item.paidCollection }}
              </template>
              <template #[`item.customer`]="{ item }">
                <div>
                  <nuxt-link
                    :to="`/clients/details/${item?.client?._id}`"
                    class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75 mx-auto"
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
              <template #[`item.ETAValue`]="{ item }">
                <div>
                  <div>
                    {{
                      item.expectedDeliveryTime
                        ? formatTime(
                            item.status.includes("RESCHEDULED")
                              ? item.deliveryDate
                              : item.expectedDeliveryTime
                          )
                        : "To be calculated"
                    }}
                  </div>
                </div>
              </template>
              <template #[`item.actions`]="{ item }">
                <div class="mb-2">
                  <div class="d-flex align-center ga-8">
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
                    <chat-with-person
                      v-if="item.driver"
                      :orderId="item._id"
                      showingStyle="icon"
                      :name="item.driver.fullName"
                      class="ml-2"
                    />
                    <complaint
                      v-if="item.hasComplaint"
                      showingStyle="icon"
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
import {
  formatWeight,
  groupArrayByDate,
  formatTime,
  sumByKey,
} from "~/utils/utils";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Orders / Collection");
  },
  head() {
    return {
      title: "Collection",
    };
  },
  data() {
    return {
      formatWeight,
      formatTime,
      sumByKey,
      loading: false,
      list: [],
      allList: [],
      page: 1,
      limit: 500,
      pageCount: 0,

      date: undefined,
      orderStatusQuery: "",
      search: "",
      state: {
        unpaid: {
          value: 0,
          timeline: [],
        },
        paid: {
          value: 0,
          timeline: [],
        },
      },
      headers: [
        {
          text: "Order No.",
          value: "orderId",
          sortable: true,
          align: "center",
          sortable: true,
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
          sortable: true,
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
          sortable: true,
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
          sortable: true,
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
          sortable: true,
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
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Received",
          value: "receivedAmount",
          sortable: true,
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Unpaid",
          value: "unpaidCollection",
          sortable: true,
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Paid",
          value: "paidCollection",
          sortable: true,
          align: "center",
          sortable: true,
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
          sortable: true,
          class: "text-no-wrap subtitle-1 mx-0 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-0"],
        },
        {
          text: "ETA",
          value: "ETAValue",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Actions",
          value: "actions",
          align: "center",
          sortable: false,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: false,
          filterable: false,
          cellClass: ["text-no-wrap px-1"],
        },
      ],
    };
  },
  methods: {
    afterUpdateDate(selectedDate) {
      this.end = selectedDate.end;
      this.start = selectedDate.start;
      this.getData();
    },
    getData() {
      this.list = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/order?page=${this.page}&limit=${this.limit}&deleted=false${this.orderStatusQuery}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.list = response.data.data.filter(
              (order) => order.unpaidCollection > 0 || order.paidCollection > 0
            );
            const dateWiseUnpaidCollectionOrders = groupArrayByDate(
              this.list.filter((order) => order.unpaidCollection > 0)
            );
            const dateWisePaidCollectionOrders = groupArrayByDate(
              this.list.filter((order) => order.paidCollection > 0)
            );

            this.state = {
              unpaid: {
                value: this.sumByKey("unpaidCollection", this.list),
                timeline: dateWiseUnpaidCollectionOrders.map((order) => {
                  return {
                    first: order?.date,
                    second:
                      "$" + this.sumByKey("unpaidCollection", order?.orders),
                    details: order?.orders.map((order) => {
                      return {
                        first: `#${order?.orderId} by ${
                          order?.client?.fullName
                        } - at ${moment(order?.createdAt).format("hh:mma")}`,
                        second: `$${order.unpaidCollection}`,
                      };
                    }),
                  };
                }),
              },
              paid: {
                value: this.sumByKey("paidCollection", this.list),
                timeline: dateWisePaidCollectionOrders.map((order) => {
                  return {
                    first: order?.date,
                    second:
                      "$" + this.sumByKey("paidCollection", order?.orders),
                    details: order?.orders.map((order) => {
                      return {
                        first: `#${order?.orderId} by ${
                          order?.client?.fullName
                        } - at ${moment(order?.createdAt).format("hh:mma")}`,
                        second: "$" + order.paidCollection,
                      };
                    }),
                  };
                }),
              },
            };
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
