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
            <p class="card-header-text-1 text-dark mb-2">Cancelled by Client</p>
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
              <p class="title-1 ms-3">{{ state.client.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.client?.growth
                )}`"
              >
                {{ state.client.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <Timeline
                :items="state.client.timeline"
                title="Cancelled by Client"
              >
                <template #trigger="{ openDrawer }">
                  <a
                    href="javascript:"
                    @click="openDrawer"
                    class="text-link-1 opacity-75 border-0"
                  >
                    <i class="fas fa-eye me-1"></i> View</a
                  >
                </template>
              </Timeline>
            </div>
            <div class="col-6 text-end">
              <OrderAnalytics
                id="ao-pending"
                title="Cancelled by Client"
                :data="this.client"
                :headers="['Order Id', 'Cancelled At', 'Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'updatedAt',
                  thirdKey: 'orderAmount',
                }"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Cancelled by Driver</p>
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
              <p class="title-1 ms-3">{{ state.driver.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.driver?.growth
                )}`"
              >
                {{ state.driver.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <Timeline
                :items="state.driver.timeline"
                title="Cancelled by Driver"
              >
                <template #trigger="{ openDrawer }">
                  <a
                    href="javascript:"
                    @click="openDrawer"
                    class="text-link-1 opacity-75 border-0"
                  >
                    <i class="fas fa-eye me-1"></i> View</a
                  >
                </template>
              </Timeline>
            </div>
            <div class="col-6 text-end">
              <OrderAnalytics
                id="ao-pending"
                title="Cancelled by Driver"
                :data="this.driver"
                :headers="['Order Id', 'Cancelled At', 'Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'updatedAt',
                  thirdKey: 'orderAmount',
                }"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">
              Cancelled by Dispatcher
            </p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="Pending Roll-over"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">{{ state.dispatcher.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.dispatcher?.growth
                )}`"
              >
                {{ state.dispatcher.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <Timeline
                :items="state.dispatcher.timeline"
                title="Cancelled by Dispatcher"
              >
                <template #trigger="{ openDrawer }">
                  <a
                    href="javascript:"
                    @click="openDrawer"
                    class="text-link-1 opacity-75 border-0"
                  >
                    <i class="fas fa-eye me-1"></i> View</a
                  >
                </template>
              </Timeline>
            </div>
            <div class="col-6 text-end">
              <OrderAnalytics
                id="ao-pending"
                title="Cancelled by Dispatcher"
                :data="this.dispatcher"
                :headers="['Order Id', 'Cancelled At', 'Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'updatedAt',
                  thirdKey: 'orderAmount',
                }"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Cancelled by System</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="Pending Roll-over"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">{{ state.system.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.system?.growth
                )}`"
              >
                {{ state.system.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <Timeline
                :items="state.system.timeline"
                title="Cancelled by System"
              >
                <template #trigger="{ openDrawer }">
                  <a
                    href="javascript:"
                    @click="openDrawer"
                    class="text-link-1 opacity-75 border-0"
                  >
                    <i class="fas fa-eye me-1"></i> View</a
                  >
                </template>
              </Timeline>
            </div>
            <div class="col-6 text-end">
              <OrderAnalytics
                id="ao-pending"
                title="Cancelled by system"
                :data="this.system"
                :headers="['Order Id', 'Cancelled At', 'Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'updatedAt',
                  thirdKey: 'orderAmount',
                }"
              />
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
            <!-- <div class="cc-header-1-col col-3">
              <all-order-status-selector @update="afterSelectOrderStatus" />
            </div> -->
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
              show-expand
              single-expand
              :mobile-breakpoint="0"
              class="elevation-0"
              :search="search"
              :loading="loading"
              item-key="_id"
              @page-count="pageCount = $event"
            >
              <template #[`item.status`]="{ item }">
                <span
                  :class="{
                    'badge badge-red-1': item.status.includes('CANCELLED'),
                    'badge badge-yellow-1': item.status.includes('PROGRESS'),
                    'badge badge-green-1': item.status.includes('DELIVERED'),
                    'badge badge-blue-1':
                      item.status.includes('PENDING') ||
                      item.status.includes('RESCHEDULE'),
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
                {{ new Date(item.createdAt).toDateString("ca") }} <br />
                <!-- {{ $timeAgo.format(new Date(item.updatedAt)) }} -->
              </template>
              <template #[`item.orderQuantity`]="{ item }">
                {{ formatWeight(item.orderQuantity) }}
              </template>
              <template #[`item.orderId`]="{ item }">
                <div class="dt-type-numeric dtr-control">
                  <nuxt-link
                    :to="`/orders/details/${item._id}`"
                    class="order-id-text-1 text-decoration-none d-block"
                    >{{ item.orderId }}</nuxt-link
                  >
                  <div class="d-flex align-center justify-start pa-1">
                    <blocked-history
                      v-if="item.driver && item.driver?.blocked"
                      :items="item.driver.blockHistory"
                    />

                    <complaint
                      v-if="item.hasComplaint"
                      showingStyle="icon"
                      :defaultQuery="`?order=${item._id}`"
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
                  <a
                    href="javascript:"
                    class="text-black fw-medium mb-1 d-table opacity-75"
                    >{{ item?.creator?.role }}</a
                  >
                  {{ item?.creator?.fullName }}
                </div>
              </template>
              <!-- <template #[`item.actions`]="{ item }">
              <div class="d-flex align-center justify-space-between">
                <chat-with-person v-if="item.driver" :orderId="item._id" :name="item.driver.fullName" />
                <nuxt-link :to="'/orders/details/' + item._id" class="list-action-1 mx-1" title="View"><i
                    class="fas fa-eye"></i></nuxt-link>
                <delete-order :id="item._id" :reloadRequired="false" @update="getData" />
              </div>
            </template> -->
              <template #expanded-item="{ headers, item }">
                <td :colspan="headers.length">
                  <div class="px-10 py-2 expanded-content">
                    <!-- ETA Column Content -->
                    <div class="mb-2">
                      <div>
                        ETA:
                        <p>Approximate Arrival</p>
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

                    <!-- Actions Column Content -->
                    <div>
                      Actions:
                      <div class="d-flex align-center">
                        <chat-with-person
                          v-if="item.driver"
                          :orderId="item._id"
                          :name="
                            item.driver.fullName + ' ' + item.driver.lastName
                          "
                          class="mr-2"
                        />
                        <nuxt-link
                          :to="'/orders/details/' + item._id"
                          class="list-action-1 mx-1"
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
                      </div>
                    </div>
                  </div>
                </td>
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
import { EOrderStatus } from "~/utils/tyeps";
import {
  calculateGrowth,
  filterByStatuse,
  formatWeight,
  groupArrayByDate,
  growthColor,
  productName,
} from "~/utils/utils";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Orders / Cancelled");
  },
  head() {
    return {
      title: "Cancelled",
    };
  },
  data() {
    return {
      formatWeight,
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
        client: {
          value: 0,
          growth: "",
          timeline: [],
        },
        driver: {
          value: 0,
          growth: "",
          timeline: [],
        },
        dispatcher: {
          value: 0,
          growth: "",
          timeline: [],
        },
        system: {
          value: 0,
          growth: "",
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
          text: "Created By",
          value: "creator",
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
          text: "Collection",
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
        // {
        //   text: "ETA",
        //   value: "ETA",
        //   sortable: true,
        //   align: "center",
        //   sortable: true,
        //   class: "text-no-wrap subtitle-1 px-0",
        //   groupable: true,
        //   filterable: true,
        //   cellClass: ["text-no-wrap px-1"],
        // },
        // {
        //   text: "Actions",
        //   value: "actions",
        //   sortable: false,
        //   sortable: false,
        //   class: "text-no-wrap subtitle-1 px-0",
        //   groupable: false,
        //   filterable: false,
        //   cellClass: ["text-no-wrap px-1"],
        // },
      ],
    };
  },
  computed: {
    client() {
      return this.allList.filter(
        (order) => EOrderStatus.CANCELLED_BY_CLIENT === order.status
      );
    },
    driver() {
      return this.allList.filter(
        (order) => EOrderStatus.CANCELLED_BY_DRIVER === order.status
      );
    },
    dispatcher() {
      return this.allList.filter(
        (order) => EOrderStatus.CANCELLED_BY_DISPATCHER === order.status
      );
    },
    system() {
      return this.allList.filter(
        (order) => EOrderStatus.CANCELLED_BY_SYSTEM === order.status
      );
    },
  },
  methods: {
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
    getGrowthColor(value) {
      return growthColor(value);
    },
    getData() {
      this.list = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/cancelled?page=${this.page}&limit=${this.limit}&deleted=false${this.orderStatusQuery}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.allList = response.data.data;
            // Filter to show only orders within original selected range
            const originalStart = new Date(this.originalStart);
            const originalEnd = new Date(this.originalEnd);
            originalStart.setHours(0, 0, 0, 0);
            originalEnd.setHours(23, 59, 59, 999);

            this.list = this.allList.filter((order) => {
              const createdAt = new Date(order.createdAt);
              return createdAt >= originalStart && createdAt <= originalEnd;
            });
            // Filter data for the previous same-sized range
            const previousStart = new Date(originalStart);
            previousStart.setDate(
              originalStart.getDate() -
                (originalEnd - originalStart) / (1000 * 60 * 60 * 24)
            );

            const previousEnd = new Date(originalStart);
            previousEnd.setDate(originalStart.getDate() - 1);

            previousStart.setHours(0, 0, 0, 0);
            previousEnd.setHours(23, 59, 59, 999);
            const previousPeriodOrders = this.allList.filter((order) => {
              const createdAt = new Date(order.createdAt);
              return createdAt >= previousStart && createdAt <= previousEnd;
            });

            const client = filterByStatuse(
              [EOrderStatus.CANCELLED_BY_CLIENT],
              this.list
            );
            const driver = filterByStatuse(
              [EOrderStatus.CANCELLED_BY_DRIVER],
              this.list
            );
            const dispatcher = filterByStatuse(
              [EOrderStatus.CANCELLED_BY_DISPATCHER],
              this.list
            );
            const system = filterByStatuse(
              [EOrderStatus.CANCELLED_BY_SYSTEM],
              this.list
            );
            const dateWiseClient = groupArrayByDate(client);
            const dateWiseDriver = groupArrayByDate(driver);
            const dateWiseDispatcher = groupArrayByDate(dispatcher);
            const dateWiseSystem = groupArrayByDate(system);

            const preClient = filterByStatuse(
              [EOrderStatus.CANCELLED_BY_CLIENT],
              previousPeriodOrders
            ).length;
            const preDriver = filterByStatuse(
              [EOrderStatus.CANCELLED_BY_DRIVER],
              previousPeriodOrders
            ).length;
            const preDispatcher = filterByStatuse(
              [EOrderStatus.CANCELLED_BY_DISPATCHER],
              previousPeriodOrders
            ).length;
            const preSystem = filterByStatuse(
              [EOrderStatus.CANCELLED_BY_SYSTEM],
              previousPeriodOrders
            ).length;

            const clientGrowth = calculateGrowth(client.length, preClient);
            const driverGrowth = calculateGrowth(driver.length, preDriver);
            const dispatcherGrowth = calculateGrowth(
              dispatcher.length,
              preDispatcher
            );
            const systemGrowth = calculateGrowth(system.length, preSystem);
            this.state = {
              client: {
                value: client.length,
                growth: clientGrowth,
                timeline: dateWiseClient.map((pendingOrder) => {
                  return {
                    first: pendingOrder?.date,
                    second: `${formatWeight(
                      pendingOrder.orders.reduce(
                        (total, order) => total + order?.orderQuantity,
                        0
                      )
                    )}`,
                    details: pendingOrder?.orders.map((order) => {
                      return {
                        first: `#${order?.orderId} - ${productName(
                          order?.product
                        )} - at ${moment(order?.createdAt).format("hh:mma")}`,
                        second: `${formatWeight(order.orderQuantity)}`,
                      };
                    }),
                  };
                }),
              },
              driver: {
                value: driver.length,
                growth: driverGrowth,
                timeline: dateWiseDriver.map((pendingOrder) => {
                  return {
                    first: pendingOrder.date,
                    second: `${formatWeight(
                      pendingOrder.orders.reduce(
                        (total, order) => total + order.orderQuantity,
                        0
                      )
                    )}`,
                    details: pendingOrder.orders.map((order) => {
                      return {
                        first: `#${order.orderId} - ${productName(
                          order.product
                        )} - at ${moment(order.createdAt).format("hh:mma")}`,
                        second: `${formatWeight(order.orderQuantity)}`,
                      };
                    }),
                  };
                }),
              },
              dispatcher: {
                value: dispatcher.length,
                growth: dispatcherGrowth,
                timeline: dateWiseDispatcher.map((pendingOrder) => {
                  return {
                    first: pendingOrder.date,
                    second: `${formatWeight(
                      pendingOrder.orders.reduce(
                        (total, order) => total + order.orderQuantity,
                        0
                      )
                    )}`,
                    details: pendingOrder.orders.map((order) => {
                      return {
                        first: `#${order.orderId} - ${productName(
                          order.product
                        )} - at ${moment(order.createdAt).format("hh:mma")}`,
                        second: `${formatWeight(order.orderQuantity)}`,
                      };
                    }),
                  };
                }),
              },
              system: {
                value: system.length,
                growth: systemGrowth,
                timeline: dateWiseSystem.map((pendingOrder) => {
                  return {
                    first: pendingOrder.date,
                    second: `${formatWeight(
                      pendingOrder.orders.reduce(
                        (total, order) => total + order.orderQuantity,
                        0
                      )
                    )}`,
                    details: pendingOrder.orders.map((order) => {
                      return {
                        first: `#${order.orderId} - ${productName(
                          order.product
                        )} - at ${moment(order.createdAt).format("hh:mma")}`,
                        second: `${formatWeight(order.orderQuantity)}`,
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
