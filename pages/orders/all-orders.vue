<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <datepicker-component @update="afterUpdateDate" />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <create-order @update="afterCreateNewOrder" />
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <p class="card-header-text-1 text-green-1 mb-2">Delivered</p>
            <div class="card-header-img-holder col-3">
              <img src="/images/delivered-icon-1.webp" width="40" height="40" alt="Delivered"
                class="d-block mw-100 h-auto" />
            </div>
            <div class="card-header-cntnt-holder col-9 text-end">
              <p class="title-1">{{ state.delivered }}</p>
              <p class="card-header-text-2 text-green-1">+22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <router-link to="/orders/delivered-orders" class="d-table ms-auto me-0 text-link-1 opacity-75 border-0">
                View Products
              </router-link>
            </div>
            <div class="col-6 text-end">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#ao-delivered">Analytics</a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <p class="card-header-text-1 text-blue-1 mb-2">Pending Delivery</p>
            <div class="card-header-img-holder col-3">
              <img src="/images/pending-deliveries-icon-1.webp" width="40" height="40" alt="Pending Delivery"
                class="d-block mw-100 h-auto" />
            </div>
            <div class="card-header-cntnt-holder col-9 text-end">
              <p class="title-1">{{ state.pending }}</p>
              <p class="card-header-text-2 text-red-1">-25%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <router-link to="/orders/pending-orders" class="d-table ms-auto me-0 text-link-1 opacity-75 border-0">
                View Products
              </router-link>
            </div>
            <div class="col-6 text-end">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#ao-pd">Analytics</a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <p class="card-header-text-1 text-orange-1 mb-2">In-progress Delivery</p>
            <div class="card-header-img-holder col-3">
              <img src="/images/in-progress-deliveries-icon-1.webp" width="40" height="40" alt="In-progress Delivery "
                class="d-block mw-100 h-auto" />
            </div>
            <div class="card-header-cntnt-holder col-9 text-end">
              <p class="title-1">{{ state.inProgress }}</p>
              <p class="card-header-text-2 text-green-1">+49%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <router-link to="/orders/in-progress-orders" class="d-table ms-auto me-0 text-link-1 opacity-75 border-0">
                View Products
              </router-link>
            </div>
            <div class="col-6 text-end">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#ao-ipd">Analytics</a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <p class="card-header-text-1 text-red-1 mb-2">Cancelled Delivery</p>
            <div class="card-header-img-holder col-3">
              <img src="/images/cancelled-icon-1.webp" width="41" height="40" alt="Cancelled Delivery"
                class="d-block mw-100 h-auto" />
            </div>
            <div class="card-header-cntnt-holder col-9 text-end">
              <p class="title-1">{{ state.cancle }}</p>
              <p class="card-header-text-2 text-green-1">+1.9%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <router-link to="/orders/cancelled-orders" class="d-table ms-auto me-0 text-link-1 opacity-75 border-0">
                View Products
              </router-link>
            </div>
            <div class="col-6 text-end">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#ao-cd">Analytics</a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-2 mb-3">
        <Timeline2 title="Order Quantity" :state="`${state.orderQuantity.value} kg`"
          :items="state.orderQuantity.timeline" />
      </div>
      <div class="col-2 mb-3">
        <Timeline2 title="Order Amount" :state="`$${state.orderAmount.value}`" :items="state.orderAmount.timeline" />
      </div>
      <div class="col-2 mb-3">
        <Timeline2 title="Received Amount" :state="`$${state.receivedAmount.value}`"
          :items="state.receivedAmount.timeline" />
      </div>
      <div class="col-2 mb-3">
        <Timeline2 title="Collection Amount" :state="`$${state.collectionAmount.value}`"
          :items="state.collectionAmount.timeline" />
      </div>
      <div class="col-2 mb-3">
        <Timeline2 title="Roll-Over" :state="`$${state.rollOverAmount.value}`" :items="state.rollOverAmount.timeline" />
      </div>
      <div class="col-2 mb-3">
        <Timeline2 title="Complaints" :state="`${state.complaints.value}`" :items="state.complaints.timeline" />
      </div>
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-9">
              <v-text-field type="text" prefix="🔍" placeholder="Search..." id="to-search" outlined hide-details dense
                class="rounded-lg" v-model="search" />
            </div>
            <div class="cc-header-1-col col-3">
              <all-order-status-selector @update="afterSelectOrderStatus" />
            </div>
          </div>
          <v-data-table :headers="headers" multi-sort :page.sync="page" hide-default-footer :items="list"
            :items-per-page="10" :mobile-breakpoint="0" class="elevation-0" :search="search" :loading="loading"
            item-key="_id" @page-count="pageCount = $event">
            <template #[`item.status`]="{ item }">
              <span :class="{
                'badge badge-red-1': item.status.includes('CANCELLED'),
                'badge badge-yellow-1': item.status.includes('PROGRESS'),
                'badge badge-green-1': item.status.includes('DELIVERED'),
                'badge badge-blue-1': item.status.includes('PENDING'),
              }">
                {{ item.status.replaceAll("_", " ") }}
              </span>
            </template>
            <template #[`item.product`]="{ item }">
              <div>
                {{ item.product?.name }}
                <br />
                {{ item.orderQuantity * 1000 }} gm
              </div>
            </template>
            <template #[`item.createdAt`]="{ item }">
              {{ new Date(item.createdAt).toDateString("ca") }} <br />
              <!-- {{ $timeAgo.format(new Date(item.updatedAt)) }} -->
            </template>
            <template #[`item.orderQuantity`]="{ item }">
              {{ item.orderQuantity }} gm
            </template>
            <template #[`item.orderId`]="{ item }">
              <div class="dt-type-numeric dtr-control">
                <nuxt-link :to="`/orders/details/${item._id}`" class="order-id-text-1 text-decoration-none d-block">{{
                  item.orderId }}</nuxt-link>
                <div class="d-flex align-center justify-start pa-1">
                  <blocked-history v-if="item.driver && item.driver?.blocked" :items="item.driver.blockHistory" />

                  <complaint v-if="item.hasComplaint" showingStyle="icon" :defaultQuery="`?order=${item._id}`" />
                </div>
              </div>
            </template>
            <template #[`item.orderAmount`]="{ item }">
              ${{ item.orderAmount }}
            </template>
            <template #[`item.ETA`]="{ item }">
              <div>
                <p>Approximate Arrival</p>
                {{ item.ETA }}
              </div>
            </template>

            <template #[`item.customer`]="{ item }">
              <div>
                <nuxt-link :to="`/clients/details/${item?.client?._id}`"
                  class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">{{
                    item?.client?.fullName }}</nuxt-link>
                <v-tooltip top>
                  <template v-slot:activator="{ on, attrs }">
                    <span class="d-inline-block text-truncate" style="max-width: 100px" v-bind="attrs" v-on="on">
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
                <a href="javascript:" class="text-black fw-medium mb-1 d-table opacity-75">{{ item?.creator?.role }}</a>
                {{ item?.creator?.fullName }}
              </div>
            </template>
            <template #[`item.actions`]="{ item }">
              <div class="d-flex align-center justify-space-between">
                <chat-with-person v-if="item.driver" :orderId="item._id" :name="item.driver.fullName" />
                <nuxt-link :to="'/orders/details/' + item._id" class="list-action-1 mx-1" title="View"><i
                    class="fas fa-eye"></i></nuxt-link>
                <delete-order :id="item._id" :reloadRequired="false" @update="getData" />
              </div>
            </template>
          </v-data-table>
          <div class="d-flex align-center justify-end">
            <v-pagination v-model="page" class="elevation-0" color="primary" circle total-visible="5"
              prev-icon="mdi-menu-left" next-icon="mdi-menu-right" :length="pageCount"></v-pagination>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import moment from 'moment';
import Timeline2 from '~/components/Timeline2.vue';
import { EOrderStatus } from '~/utils/tyeps';
import { groupArrayByDate } from '~/utils/utils';

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Orders / All Orders");
  },
  data() {
    return {
      loading: false,
      list: [],
      page: 1,
      limit: 500,
      pageCount: 0,
      date: undefined,
      orderStatusQuery: "",
      search: "",
      state: {
        delivered: "",
        pending: "",
        inProgress: "",
        cancle: "",
        orderAmount: {
          value: 0,
          timeline: [],
        },
        orderQuantity: {
          value: 0,
          timeline: [],
        },
        rollOverAmount: {
          value: 0,
          timeline: [],
        },
        complaints: {
          value: 0,
          timeline: [],
        },
        receivedAmount: {
          value: 0,
          timeline: [],
        },
        collectionAmount: {
          value: 0,
          timeline: [],
        },

      },
      headers: [
        {
          text: "Order No.",
          value: "orderId",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Product",
          value: "product",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Order Date",
          value: "createdAt",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Created By",
          value: "creator",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Customer",
          value: "customer",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Driver",
          value: "driver.fullName",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Price",
          value: "orderAmount",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Received",
          value: "paidCollection",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Collection",
          value: "unpaidCollection",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Status",
          value: "status",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "ETA",
          value: "ETA",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Actions",
          value: "actions",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1",
          groupable: false,
          filterable: false,
          cellClass: ["text-no-wrap"],
        },
      ],
    };
  },
  methods: {
    afterCreateNewOrder() {
      this.getData();
    },
    afterSelectOrderStatus(newVal) {
      if (newVal === "") {
        this.orderStatusQuery = "";
      } else this.orderStatusQuery = `&status=${newVal}`;
      this.getData();
    },
    afterUpdateDate(e) {
      this.date = e;
      this.getData();
    },
    getData() {
      this.list = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/order?page=${this.page}&limit=${this.limit}&deleted=false${this.orderStatusQuery}&createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.list = response.data.data;

            const sumByKey = (key) =>
              this.list.reduce((total, order) => total + (order[key] || 0), 0);

            // --- Helper methods ---
            const filterByStatuses = (statuses) =>
              this.list.filter(order => statuses.includes(order.status));

            // --- Status groups ---
            const deliveredStatuses = [
              EOrderStatus.DELIVERED_DELAYED,
              EOrderStatus.DELIVERED_ON_TIME,
              EOrderStatus.DELIVERED_ROLL_OVER
            ];

            const pendingStatuses = [
              EOrderStatus.PENDING_COLLECTION,
              EOrderStatus.PENDING_DELAY,
              EOrderStatus.PENDING_ORDER,
              EOrderStatus.PENDING_ROLL_OVER
            ];

            const inProgressStatuses = [
              EOrderStatus.IN_PROGRESS_COLLECTION,
              EOrderStatus.IN_PROGRESS_DELAY,
              EOrderStatus.ORDER_IN_PROGRESS,
              EOrderStatus.IN_PROGRESS_ROLL_OVER
            ];

            const cancelledStatuses = [
              EOrderStatus.CANCELLED_BY_CLIENT,
              EOrderStatus.CANCELLED_BY_DISPATCHER,
              EOrderStatus.CANCELLED_BY_DRIVER,
              EOrderStatus.CANCELLED_BY_SYSTEM
            ]

            const dateWiseOrders = groupArrayByDate(this.list)


            let rollOverDateWiseOrders = groupArrayByDate(this.list)
              .map(({ date, orders }) => {
                const rollOverOrders = orders.filter(order => order.rollOver);
                if (rollOverOrders.length > 0) {
                  return { date, orders: rollOverOrders };
                }
                return null;
              })
              .filter(Boolean);

            let complaintDateWiseOrders = groupArrayByDate(this.list)
              .map(({ date, orders }) => {
                const complaintOrders = orders.filter(order => order.hasComplaint);
                if (complaintOrders.length > 0) {
                  return { date, orders: complaintOrders };
                }
                return null;
              })
              .filter(Boolean);

            // --- Stats ---
            const delivered = filterByStatuses(deliveredStatuses).length;
            const pending = filterByStatuses(pendingStatuses).length;
            const inProgress = filterByStatuses(inProgressStatuses).length;
            const cancle = filterByStatuses(cancelledStatuses).length;

            const rollOverOrders = this.list.filter(
              (order) => order.rollOver
            )

            const rollOverAmount = rollOverOrders.reduce(
              (total, order) => total + order.orderAmount,
              0
            )

            const complaints = this.list.filter(
              (order) => order.hasComplaint
            ).length

            this.state = {
              delivered,
              pending,
              inProgress,
              cancle,
              orderQuantity: {
                value: sumByKey("orderQuantity"),
                timeline: dateWiseOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date, second: `${dateWiseOrder.orders.reduce((total, order) => total + order.orderQuantity, 0)}kg`, 
                    details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")}`, second: `${order.orderQuantity}kg` } })
                  }
                }
                )
              },
              orderAmount: {
                value: sumByKey("orderAmount"),
                timeline: dateWiseOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date, second: `$${dateWiseOrder.orders.reduce((total, order) => total + order.orderAmount, 0)}`, details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`, second: `$${order.orderAmount}` } })
                  }
                }
                )
              },
              receivedAmount: {
                value: sumByKey("receivedAmount"),
                timeline: dateWiseOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date, second: `$${dateWiseOrder.orders.reduce((total, order) => total + order.receivedAmount, 0)}`, 
                    details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`, second: `$${order.receivedAmount}` } })
                  }
                }
                )
              },
              collectionAmount: {
                value: sumByKey("unpaidCollection"),
                timeline: dateWiseOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date, second: `$${dateWiseOrder.orders.reduce((total, order) => total + order.unpaidCollection, 0)}`, details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`, second: `$${order.unpaidCollection}` } })
                  }
                }
                )
              },
              rollOverAmount: {
                value: rollOverAmount,
                timeline: rollOverDateWiseOrders.map((dateWiseOrder) => {
                  dateWiseOrder.orders = dateWiseOrder.orders.filter((order) => order.rollOver)
                  return {
                    first: dateWiseOrder.date, second: `${dateWiseOrder.orders.reduce((total, order) => total + order.orderQuantity, 0)}kg`, details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")}`, second: `${order.orderQuantity}kg` } })
                  }
                }
                )
              },
              complaints: {
                value: complaints,
                timeline: complaintDateWiseOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date, second: `${dateWiseOrder.orders.reduce((total, order) => total + order.orderQuantity, 0)}kg`, details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")}`, second: `${order.orderQuantity}kg` } })
                  }
                }
                )
              }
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
