<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <datepicker-component @update="afterUpdateDate" />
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
            <p class="card-header-text-1 text-dark mb-2">Order In-Progress</p>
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
              <p class="title-1 ms-3">{{ state.inProgress.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.inProgress?.growth
                )}`"
              >
                {{ state.inProgress.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <Timeline
                :items="state.inProgress.timeline"
                title="Order In-Progress"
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
                title="Order In-Progress"
                :data="this.inProgress"
                :headers="['Order Id', 'In Progress At', '	Amount']"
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
            <p class="card-header-text-1 text-dark mb-2">In-Progress Delay</p>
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
              <p class="title-1 ms-3">{{ state.delay.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.delay?.growth
                )}`"
              >
                {{ state.delay.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <Timeline :items="state.delay.timeline" title="Order In-Progress">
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
                title="In-Progress Delay"
                :data="this.delay"
                :headers="['Order Id', 'In Progress At', '	Amount']"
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
              In-Progress Collection
            </p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="Pending Collection"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">{{ state.collection.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.collection?.growth
                )}`"
              >
                {{ state.collection.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <Timeline
                :items="state.collection.timeline"
                title="In-Progress Collection"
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
                title="In-Progress Collection"
                :data="this.collection"
                :headers="['Order Id', 'In Progress At', '	Amount']"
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
              In-Progress Rescheduled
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
              <p class="title-1 ms-3">{{ state.rollOver.value }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.rollOver?.growth
                )}`"
              >
                {{ state.rollOver.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <Timeline
                :items="state.rollOver.timeline"
                title="In-Progress Rescheduled"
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
                title="In-Progress Rescheduled"
                :data="this.rollOver"
                :headers="['Order Id', 'In Progress At', '	Amount']"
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
              ref="dataTable"
              :headers="headers"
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
              <template #[`item.ETADelay`]="{ item }">
                <span
                  v-if="
                    item.ETADelay &&
                    (item.status.includes('DELIVERED') ||
                      item.status.includes('PROGRESS'))
                  "
                >
                  {{
                    item.ETADelay > 0
                      ? `Late by ${calculateLateTime(item.ETADelay)}`
                      : "On time"
                  }}
                </span>
                <span
                  v-else-if="
                    item.status.includes('PENDING') ||
                    item.status === 'RESCHEDULED'
                  "
                  >{{ formatDelay(item, list) }}</span
                >
                <span v-else>-</span>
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
                <div class="d-flex align-center justify-center pa-1">
                  <nuxt-link
                    :to="`/orders/details/${item._id}`"
                    class="order-id-text-1 text-decoration-none d-block"
                    >{{ item.orderId }}</nuxt-link
                  >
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
              </template>
              <template #[`item.orderAmount`]="{ item }">
                ${{ item.orderAmount }}
              </template>
              <!-- <template #[`item.ETA`]="{ item }">
              <div>
                <p>Approximate Arrival</p>
                {{ item.expectedDeliveryTime ? formatTime(item.expectedDeliveryTime) : "To be calculate" }}
              </div>
            </template> -->

              <template #[`item.customer`]="{ item }">
                <div>
                  <nuxt-link
                    :to="`/clients/details/${item?.client?._id}`"
                    class="text-black fw-medium text-decoration-underline mb-1 d-block text-center opacity-75"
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
                    class="text-black fw-medium mb-1 d-block text-center opacity-75"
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
                            ? formatTime(item.expectedDeliveryTime)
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
                          :name="item.driver.fullName"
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
  calculateLateTime,
  filterByStatuse,
  formatDelay,
  formatWeight,
  groupArrayByDate,
  growthColor,
  productName,
} from "~/utils/utils";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Orders / In-progress");
  },
  head() {
    return {
      title: "In-progress",
    };
  },
  data() {
    return {
      formatWeight,
      formatDelay,
      calculateLateTime,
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
        inProgress: {
          value: 0,
          growth: "",
          timeline: [],
        },
        delay: {
          value: 0,
          growth: "",
          timeline: [],
        },
        collection: {
          value: 0,
          growth: "",
          timeline: [],
        },
        rollOver: {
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
        {
          text: "Late by",
          value: "ETADelay",
          sortable: true,
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        // {
        //   text: "ETA",
        //   value: "ETA",
        //   sortable: true,
        //   align: "start",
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
    inProgress() {
      return this.allList.filter(
        (order) => EOrderStatus.ORDER_IN_PROGRESS === order.status
      );
    },
    delay() {
      return this.allList.filter(
        (order) => EOrderStatus.IN_PROGRESS_DELAY === order.status
      );
    },
    collection() {
      return this.allList.filter(
        (order) => EOrderStatus.IN_PROGRESS_COLLECTION === order.status
      );
    },
    rollOver() {
      return this.allList.filter(
        (order) => EOrderStatus.IN_PROGRESS_ROLL_OVER === order.status
      );
    },
  },
  methods: {
    formatTime(time) {
      return moment(time).format("hh:mm:ss A");
    },
    getGrowthColor(value) {
      return growthColor(value);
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
        url: `/api/v1/order/in-progress?page=${this.page}&limit=${this.limit}&deleted=false${this.orderStatusQuery}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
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

            const inProgress = filterByStatuse(
              [EOrderStatus.ORDER_IN_PROGRESS],
              this.list
            );
            const delay = filterByStatuse(
              [EOrderStatus.IN_PROGRESS_DELAY],
              this.list
            );
            const collection = filterByStatuse(
              [EOrderStatus.IN_PROGRESS_COLLECTION],
              this.list
            );
            const rollOver = filterByStatuse(
              [EOrderStatus.IN_PROGRESS_ROLL_OVER],
              this.list
            );

            const dateWiseInProgress = groupArrayByDate(inProgress);
            const dateWiseDelay = groupArrayByDate(delay);
            const dateWiseCollection = groupArrayByDate(collection);
            const dateWiseRollOver = groupArrayByDate(rollOver);

            const preinProgress = filterByStatuse(
              [EOrderStatus.ORDER_IN_PROGRESS],
              previousPeriodOrders
            ).length;
            const predelay = filterByStatuse(
              [EOrderStatus.IN_PROGRESS_DELAY],
              previousPeriodOrders
            ).length;
            const precollection = filterByStatuse(
              [EOrderStatus.IN_PROGRESS_COLLECTION],
              previousPeriodOrders
            ).length;
            const prerollOver = filterByStatuse(
              [EOrderStatus.IN_PROGRESS_ROLL_OVER],
              previousPeriodOrders
            ).length;

            const inProgressGrowth = calculateGrowth(
              inProgress.length,
              preinProgress
            );
            const deleyGrowth = calculateGrowth(delay.length, predelay);
            const collectionGrowth = calculateGrowth(
              collection.length,
              precollection
            );
            const rollOverGrowth = calculateGrowth(
              rollOver.length,
              prerollOver
            );

            this.state = {
              inProgress: {
                value: inProgress.length,
                growth: inProgressGrowth,
                timeline: dateWiseInProgress.map((pendingOrder) => {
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
              delay: {
                value: delay.length,
                growth: deleyGrowth,
                timeline: dateWiseDelay.map((pendingOrder) => {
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
              collection: {
                value: collection.length,
                growth: collectionGrowth,
                timeline: dateWiseCollection.map((pendingOrder) => {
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
              rollOver: {
                value: rollOver.length,
                growth: rollOverGrowth,
                timeline: dateWiseRollOver.map((pendingOrder) => {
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

/* Table responsive styles to prevent horizontal scrolling */
.table-responsive {
  overflow-x: auto;
  max-width: 100%;
}

.table-responsive .v-data-table {
  min-width: 100%;
}

/* Ensure table cells don't wrap unnecessarily */
.v-data-table th,
.v-data-table td {
  white-space: nowrap;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center !important;
}

/* Center table headers */
.v-data-table th {
  text-align: center !important;
  justify-content: center !important;
}

/* Center table cells */
.v-data-table td {
  text-align: center !important;
  justify-content: center !important;
}
</style>
