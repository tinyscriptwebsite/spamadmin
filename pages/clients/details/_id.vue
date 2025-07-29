<template>
  <div>
    <loading-card v-if="loading" />
    <div v-else-if="data">
      <div class="row gx-3 align-items-center">
        <div class="col-5 mb-2 d-inline-flex align-items-center">
          <a @click="$router.go(-1)" class="text-decoration-none me-3 text-dark opacity-75 title-1"><i
              class="fas fa-long-arrow-left"></i></a>
          <div class="od-driver-card">
            <div class="od-driver-card-dp-holder">
              <img v-if="data?.client && data?.avatar" :src="`http://api.spamadmin.cloud/files/${data?.avatar}`"
                alt="Driver Name" width="54" height="54" class="object-fit-cover w-100 h-100" />
              <img v-else src="/images/user-placeholder.webp" alt="Driver Name" width="54" height="54"
                class="object-fit-cover w-100 h-100" />
            </div>
            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-status-1 line-height-1">Customer</p>
              <p class="od-driver-card-name">
                {{ data?.fullName }}
              </p>
              <p class="od-driver-card-status-1 line-height-1">
                Added by {{ data?.creator?.fullName || "-" }} on
                {{
                  data.createdAt
                    ? new Date(data.createdAt).toISOString().split("T")[0]
                    : "-"
                }}
              </p>
            </div>
          </div>
        </div>
        <div class="col-7 mb-2 text-end d-inline-flex justify-content-end">
          <complaint v-if="data" :defaultQuery="`?people=${data?._id}`" showingStyle="showWithText" />
          <a class="btn-blue-1 me-1 d-inline-block white--text" @click="showAverage = !showAverage">
            <img src="/images/orders-icon-1.webp" alt="order" width="16" height="18" class="mw-100 h-auto me-1" />
            {{ showAverage ? "Hide" : "View" }} Average Orders</a>
          <delete-client :id="data?._id" :showAsBtn="true" @update="updateListIsRequired" />
          <div class="mt-1">
            <datepicker-component @update="afterUpdateDate" />
          </div>
        </div>
      </div>
      <div class="row gx-3">
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#od-orders">
            <p class="card-header-text-1 text-dark mb-1">Total Orders</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">{{ state.totalOrders.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.totalOrders.growth)}`">
                  {{ state.totalOrders.growth }}%</p>
              </div>
              <!-- <OrderAnalytics :data="list" title="Orders" /> -->
              <ReusableInventoryAnalytics title="Orders" :data="list" calcKey="orderCount"
                :headers="['Order Id', 'Quantity', '	Amount']" :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'orderQuantity',
                  thirdKey: 'orderAmount'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#od-spending">
            <p class="card-header-text-1 text-dark mb-1">Total Spending</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.totalSpending.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.totalSpending.growth)}`">
                  {{ state.totalSpending.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Spending" :data="list" calcKey="totalSpending"
                :headers="['Product Name', 'Date & Time', '	Amount']" :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'totalSpending'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#od-qty">
            <p class="card-header-text-1 text-dark mb-1">Total Quantity</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">{{ formatWeight(state.totalQuantity.value) }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.totalQuantity.growth)}`">
                  {{ state.totalQuantity.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Quantity" :data="list" calcKey="orderQuantity"
                :headers="['Product Name', 'Date & Time', '	Quantity']" :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderQuantity'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#od-collection">
            <p class="card-header-text-1 text-dark mb-1">Unpaid Collection</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.unpaidCollection.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.unpaidCollection.growth)}`">
                  {{ state.unpaidCollection.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Unpaid Collections" :data="list" calcKey="unpaidCollection"
                :headers="['Product Name', 'Date & Time', '	Amount']" :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderAmount'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#pc-collection">
            <p class="card-header-text-1 text-dark mb-1">Paid Collection</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.paidCollection.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.paidCollection.growth)}`">
                  {{ state.paidCollection.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Paid Collections" :data="list" calcKey="paidCollection"
                :headers="['Product Name', 'Date & Time', '	Amount']" :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderAmount'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#cancelled-order-slider">
            <p class="card-header-text-1 text-dark mb-1">Cancelled Orders</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">{{ state.cancelOrders.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.cancelOrders.growth)}`">
                  {{ state.cancelOrders.growth }}%</p>
              </div>
              <ReusableAnalytics title="Cancelled Orders" :data="list" calcKey="cancelledCount" />
            </div>
          </div>
        </div>
        <div class="col-12 mb-3">
          <div class="card d-flex rounded-4 p-3">
            <nuxt-link v-if="data" :to="`/clients/edit/${data?._id}`" class="text-blue-1" title="Edit Client"><i
                class="fas fa-pencil"></i></nuxt-link>
            <div class="row">
              <div class="col-md-3">
                <p class="text-1 opacity-50 mb-1">Full Name</p>
                <p class="text-2">{{ data?.fullName || "-" }}</p>
              </div>
              <div class="col-md-3">
                <p class="text-1 opacity-50 mb-1">Phone Number</p>
                <p class="text-2">{{ data?.phone || "-" }}</p>
              </div>
              <div class="col-md-6">
                <p class="text-1 opacity-50 mb-1">Address</p>
                <p class="text-2">{{ data?.address || "-" }}</p>
              </div>
            </div>
          </div>
        </div>
        <v-scale-transition hide-on-leave>
          <average-orders v-if="showAverage" :defaultQuery="`&client=${data?._id}`" />
        </v-scale-transition>

        <orders-list :client="data" @order-lists="getOrdersList" v-if="data && this.start && this.end"
          :defaultQuery="`&client=${data?._id}&createdAt[gte]=${start}&createdAt[lte]=${end}`" :start="start" :end="end"
          :originalStart="originalStart" :originalEnd="originalEnd" />
        <v-divider />
        <div class="col-12">
          <p class="text-center mt-3 line-height-1">
            <small>Copyright @ 2025 SpamFolder</small>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { calculateGrowth, deliveredStatuses, filterByStatuse, formatWeight, growthColor, sumByKey } from '~/utils/utils';

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Clients / Client Details");
  },
  data() {
    return {
      loading: false,
      formatWeight,
      data: null,
      search: "",
      list: [],
      showAverage: false,
      start: null,
      end: null,
      originalStart: null,
      originalEnd: null,
      state: {
        totalOrders: {
          value: 0,
          growth: ""
        },
        totalSpending: {
          value: 0,
          growth: ""
        },
        totalQuantity: {
          value: 0,
          growth: ""
        },
        unpaidCollection: {
          value: 0,
          growth: ""
        },
        paidCollection: {
          value: 0,
          growth: ""
        },
        cancelOrders: {
          value: 0,
          growth: ""
        }
      }
    };
  },
  created() {
    this.loadData();
  },
  methods: {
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
    },
    afterReorder() {
      this.loadData();
    },
    getOrdersList(orders) {
      const { current, prev, all } = orders.order;

      // Process all orders for analytics
      this.list = all?.map((item) => {
        const isCancelled = item?.status?.includes("CANCELLED");
        const productName = Array.isArray(item?.product)
          ? item.product.map(value => value.name).join(", ")
          : item?.product?.name || "N/A";

        return {
          ...item,
          name: productName,
          cancelledCount: isCancelled ? 1 : 0,
          orderCount: 1,
          totalSpending: (item.unpaidCollection || 0) + (item.paidCollection || 0),
        }
      });
      console.log(">>", this.list);
      // Filter current delivered orders
      const Receivable = filterByStatuse(deliveredStatuses, current);
      const prevReceivable = filterByStatuse(deliveredStatuses, prev);

      // Current period calculations
      const totalOrders = current?.length || 0;
      const totalQuantity = sumByKey("orderQuantity", Receivable) || 0;
      const unpaidCollection = sumByKey("unpaidCollection", Receivable) || 0;
      const paidCollection = sumByKey("paidCollection", Receivable) || 0;
      const totalSpending = unpaidCollection + paidCollection;
      const cancelOrders = current?.filter((order) => order?.status?.includes("CANCELLED"))?.length || 0;

      // Previous period calculations (using same logic as current)
      const preTotalOrders = prev?.length || 0;
      const preUnpaidCollection = sumByKey("unpaidCollection", prevReceivable) || 0;
      const prePaidCollection = sumByKey("paidCollection", prevReceivable) || 0;
      const preTotalSpending = preUnpaidCollection + prePaidCollection;
      const preTotalQuantity = sumByKey("orderQuantity", prevReceivable) || 0;
      const preCancelOrders = prev?.filter((order) => order?.status?.includes("CANCELLED"))?.length || 0;

      // Calculate growth percentages
      const totalOrdersGrowth = calculateGrowth(totalOrders, preTotalOrders);
      const totalSpendingGrowth = calculateGrowth(totalSpending, preTotalSpending);
      const totalQuantityGrowth = calculateGrowth(totalQuantity, preTotalQuantity);
      const unpaidCollectionGrowth = calculateGrowth(unpaidCollection, preUnpaidCollection);
      const paidCollectionGrowth = calculateGrowth(paidCollection, prePaidCollection);
      const cancelOrdersGrowth = calculateGrowth(cancelOrders, preCancelOrders);

      // Update state
      this.state = {
        totalOrders: {
          value: totalOrders,
          growth: totalOrdersGrowth
        },
        totalSpending: {
          value: totalSpending,
          growth: totalSpendingGrowth
        },
        totalQuantity: {
          value: totalQuantity,
          growth: totalQuantityGrowth
        },
        unpaidCollection: {
          value: unpaidCollection,
          growth: unpaidCollectionGrowth
        },
        paidCollection: {
          value: paidCollection,
          growth: paidCollectionGrowth
        },
        cancelOrders: {
          value: cancelOrders,
          growth: cancelOrdersGrowth
        }
      }
    },
    afterCancelOrder() {
      this.loadData();
    },
    updateListIsRequired() {
      this.loadData();
    },
    loadData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.$route.params.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.data = response.data.data;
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
