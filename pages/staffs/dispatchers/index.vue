<template>
  <div class="row">
    <div class="d-flex align-center justify-space-between mb-3">
      <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
      <add-dispatcher @update="afterAddNewOne" />
    </div>
    <div class="row gx-3">
      <div class="col-md-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Salary</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">${{ state?.totalSalary?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalSalary?.growth
                )}`"
              >
                {{ state?.totalSalary?.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-5">
              <a
                href="javascript:"
                class="text-link-1 text-black opacity-75 border-0 ao-analytics-opener"
                @click="
                  openTabsTimeline(
                    'Total Salary',
                    state.totalSalary?.value,
                    state.totalSalary?.timeline
                  )
                "
                >View</a
              >
            </div>
            <div class="col-7 text-end">
              <ReusableAnalytics
                title="Total Salary"
                :data="paymentAllList"
                calcKey="salary"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Orders</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">{{ state?.totalOrders?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalOrders?.growth
                )}`"
              >
                {{ state?.totalOrders?.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-5">
              <a
                href="javascript:"
                class="text-link-1 text-black opacity-75 border-0 ao-analytics-opener"
                @click="
                  openTimeline(
                    'Total Orders',
                    state?.totalOrders?.value,
                    state?.totalOrders?.timeline
                  )
                "
                >View</a
              >
            </div>
            <div class="col-7 text-end">
              <ReusableAnalytics
                title="Total Orders"
                :data="
                  orderAllList.map((item) => ({
                    ...item,
                    order: (item.order = 1),
                  }))
                "
                calcKey="order"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Sold Amount</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">${{ state?.totalSoldAmount?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalSoldAmount?.growth
                )}`"
              >
                {{ state?.totalSoldAmount?.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-5">
              <a
                class="text-link-1 text-gray border-0 opacity-75 ao-analytics-opener border-b text-decoration"
                @click="
                  openTimeline(
                    'Total Sold Amount',
                    state.totalSoldAmount?.value,
                    state.totalSoldAmount?.timeline
                  )
                "
                >View</a
              >
            </div>
            <div class="col-7 text-end">
              <ReusableAnalytics
                title="Total Sold Amount"
                :data="filterByStatuse(deliveredStatuses, orderAllList)"
                calcKey="receivedAmount"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Product Sold Qty</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">${{ state?.productSoldQty?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.productSoldQty?.growth
                )}`"
              >
                {{ state?.productSoldQty?.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 text-black opacity-75 border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Product Sold Qty',
                    state?.productSoldQty?.value,
                    state?.productSoldQty?.timeline
                  )
                "
                >View</a
              >
            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics
                title="Product Sold Qty"
                :data="filterByStatuse(deliveredStatuses, orderAllList)"
                calcKey="orderQuantity"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Added Product</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">${{ state?.addedProduct?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.addedProduct?.growth
                )}`"
              >
                {{ state?.addedProduct?.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 text-black opacity-75 border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Added Product',
                    state?.addedProduct?.value,
                    state?.addedProduct?.timeline
                  )
                "
                >View</a
              >
            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics
                title="Product Added Stock"
                :data="inventoryAllList"
                calcKey="addStock"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row gx-3">
      <v-card flat rounded="xl" class="pa-4 mb-10">
        <div class="cc-header-1 row align-items-center">
          <div class="cc-header-1-col col-6">
            <div class="form-group position-relative search-input-group h-100">
              <input
                type="text"
                class="form-control shadow-none search-input h-100"
                placeholder="Search..."
                id="to-search"
                v-model="search"
              />
              <img
                src="/images/Icon-search.svg"
                width="15"
                height="16"
                alt="🔍"
                class="search-input-icon"
              />
            </div>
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
            :headers="headers"
            hide-default-footer
            :items="list"
            :items-per-page="20"
            :mobile-breakpoint="0"
            class="elevation-0"
            :search="search"
            :page.sync="page"
            :loading="loading"
            item-key="_id"
            @page-count="pageCount = $event"
          >
            <template #[`item.workingArea`]="{ item }">
              <div>
                <span class="font-weight-bold grey--text">{{
                  item.workingArea?.length > 0
                    ? `${item.workingArea?.length}+`
                    : 0
                }}</span>
                <area-code-review
                  :area="item.workingArea"
                  :mapKey="`map${item._id}`"
                />
              </div>
            </template>
            <template #[`item.fullName`]="{ item }">
              <div>
                <span class="font-weight-bold black--text">{{
                  item.fullName
                }}</span
                ><br />
                {{ item.phone }}
              </div>
            </template>
            <template #[`item.status`]="{ item }">
              <div>
                <span
                  v-if="!item.hasAccess"
                  :class="{
                    badge: true,
                    'badge-red-1': !item.hasAccess,
                  }"
                  >Suspended</span
                >
                <span
                  v-else
                  :class="{
                    badge: true,
                    'badge-green-1': item.isLive,
                    'badge-red-1': !item.isLive,
                  }"
                  >{{ item.isLive ? "Available" : "Unavailable" }}</span
                >
              </div>
            </template>
            <template #[`item.createdAt`]="{ item }">
              <div>
                {{ new Date(item.createdAt).toDateString("ca") }}
              </div>
            </template>
            <template #[`item.drivers`]="{ item }">
              <dispatcher-drivers :despatcherId="item._id" />
            </template>
            <template #[`item.paidSalary`]="{ item }">
              {{ getTotalPaidSalary(item) }}
            </template>
            <template #[`item.totalOrders`]="{ item }">
              {{ getTotalOrders(item) }}
            </template>
            <template #[`item.lastActivity`]="{ item }">
              <!-- <div>
              {{
                item.updatedAt ? item.updatedAt formatDate(item.updatedAt) : "-"
              }}
            </div> -->
              <div v-html="formatFullDateTime(item.updatedAt)" />
            </template>
            <template #[`item.actions`]="{ item }">
              <div class="list-actions">
                <nuxt-link
                  :to="`/staffs/dispatchers/details/${item._id}`"
                  class="list-action-1"
                  title="View"
                  ><i class="fas fa-eye"></i
                ></nuxt-link>
                <delete-dispatcher :id="item._id" @update="getData" />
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
      </v-card>
    </div>
    <TabsTimeline
      ref="tabsTimelineRef"
      :title="timelineTitle"
      :items="timelineItems"
      :tabs="['Paid Salary', 'Unpaid Salary']"
      :statusKeys="['Paid', 'Unpaid']"
    />
    x``
    <Timeline2
      ref="timelineRef"
      :title="timelineTitle"
      :state="timelineState"
      :items="timelineItems"
    />
  </div>
</template>

<script>
import moment from "moment";
import { ref } from "vue";
import {
  calculateGrowth,
  deliveredStatuses,
  filterByRange,
  filterByStatuse,
  formatTime,
  formatWeight,
  groupArrayByDate,
  growthColor,
  productName,
  sumByKey,
} from "~/utils/utils";
export default {
  components: {
    DeleteClient: () => import("~/components/DeleteClient.vue"),
    DeleteDispatcher: () => import("~/components/DeleteDispatcher.vue"),
    Timeline2: () => import("~/components/Timeline2.vue"),
    ReusableAnalytics: () => import("~/components/ReusableAnalytics.vue"),
    TabsTimeline: () => import("~/components/TabsTimeline.vue"),
    Timeline: () => import("~/components/Timeline.vue"),
  },

  setup() {
    const timelineRef = ref(null);
    const timelineTitle = ref("");
    const timelineState = ref("");
    const timelineItems = ref([]);
    const tabsTimelineRef = ref(null);

    function openTimeline(title, stateValue, items) {
      timelineTitle.value = title;
      timelineState.value = `$${stateValue}`;
      timelineItems.value = items;
      if (timelineRef.value?.openDrawer) {
        timelineRef.value.openDrawer();
      } else {
        console.warn("timelineRef or openDrawer method not found");
      }
    }

    return {
      tabsTimelineRef,
      timelineRef,
      timelineTitle,
      timelineState,
      timelineItems,
      openTimeline,
    };
  },
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Staff / Dispatchers");
  },
  head() {
    return {
      title: "Staffs / Dispatchers",
    };
  },

  data() {
    return {
      formatWeight,
      filterByStatuse,
      deliveredStatuses,
      tabs: ["All", "Available", "unavailable", "suspended"],
      querySwitch: 0,
      query: "",
      search: "",
      loading: false,
      analytics: [],
      state: {
        totalSalary: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalOrders: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalSoldAmount: {
          value: 0,
          growth: "",
          timeline: [],
        },
        productSoldQty: {
          value: 0,
          growth: "",
          timeline: [],
        },
        addedProduct: {
          growth: "",
          value: 0,
          timeline: [],
        },
      },
      list: [],
      allList: [],
      orderList: [],
      orderAllList: [],
      inventoryList: [],
      inventoryAllList: [],
      paymentList: [],
      paymentAllList: [],
      renderTable: 1,
      page: 1,
      limit: 500,
      pageCount: 0,
      headers: [
        {
          text: "Name",
          align: "center",
          value: "fullName",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Area Code",
          value: "workingArea",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          align: "center",
          text: "Drivers",
          value: "drivers",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Last Activity",
          value: "lastActivity",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Starting Date",
          align: "center",
          value: "createdAt",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Salary",
          value: "salary",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Paid Salary",
          value: "paidSalary",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Orders",
          value: "totalOrders",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          align: "center",
          filterable: true,
          cellClass: ["text-no-wrap"],
        },

        {
          text: "Status",
          align: "center",
          value: "status",
          sortable: true,
          groupable: true,
          filterable: true,
        },
        { text: "Action", value: "actions" },
      ],
    };
  },
  watch: {
    querySwitch(newVal) {
      switch (newVal) {
        case 0:
          this.query = "";
          break;
        case 1:
          this.query = "&isOnline=true";
          break;
        case 2:
          this.query = "&isOnline=false";
          break;
        case 3:
          this.query = "&hasAccess=false";
          break;

        default:
          break;
      }
      this.getData();
    },
  },
  methods: {
    getTotalPaidSalary(customer) {
      console.log(customer, this.paymentList);
      return (
        this.paymentList
          .filter((payment) => payment.customer._id === customer._id)
          .reduce((total, data) => total + data.amount, 0) || 0
      );
    },
    getTotalOrders(customer) {
      return (
        this.orderList
          .filter((order) => order.creator._id === customer._id)
          .reduce((total, data) => total + 1, 0) || 0
      );
    },
    openTabsTimeline(title, value, timelineItems) {
      this.timelineTitle = title;
      this.timelineItems = timelineItems;
      this.tabsTimelineRef?.openDrawer?.();
    },
    formatFullDateTime(dateStr) {
      if (!dateStr) return "-";

      const date = new Date(dateStr);
      const now = new Date();

      const isSameDay = (d1, d2) => d1.toDateString() === d2.toDateString();

      const yesterday = new Date();
      yesterday.setDate(now.getDate() - 1);

      const fullDate = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const time = date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });

      let relativeLine = "";
      if (isSameDay(date, now)) {
        relativeLine = `Today at ${time}`;
      } else if (isSameDay(date, yesterday)) {
        relativeLine = `Yesterday at ${time}`;
      }

      // Return HTML string with line break
      return `${fullDate}${relativeLine ? `<br/>${relativeLine}` : ""}`;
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

    afterAddNewOne() {
      this.getData();
    },
    async getData() {
      this.loading = true;
      this.list = [];
      this.renderTable += 1;
      try {
        const [dispatcherRes, orderRes, inventoryRes, paymentRes] =
          await Promise.all([
            this.$axios.get(
              `/api/v1/customer/dispatcher?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
            ),
            this.$axios.get(
              `/api/v1/order/dispatcher-orders?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
            ),
            this.$axios.get(
              `/api/v1/inventory?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
            ),
            this.$axios.get(
              `/api/v1/payment?page=${this.page}&limit=${this.limit}&tag=DISPATCHER${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
            ),
          ]);
        this.allList = dispatcherRes.data.data || [];
        this.orderAllList = orderRes.data.data || [];
        this.inventoryAllList = inventoryRes.data.data || [];
        this.paymentAllList = paymentRes.data.data || [];

        const originalStart = new Date(this.originalStart);
        const originalEnd = new Date(this.originalEnd);
        originalStart.setHours(0, 0, 0, 0);
        originalEnd.setHours(23, 59, 59, 999);

        this.orderList = filterByRange(
          this.orderAllList,
          originalStart,
          originalEnd,
          true
        );
        this.list = filterByRange(this.allList, originalStart, originalEnd);
        this.inventoryList = filterByRange(
          this.inventoryAllList,
          originalStart,
          originalEnd
        );
        this.paymentList = filterByRange(
          this.paymentAllList,
          originalStart,
          originalEnd
        );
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

        const previousPeriodOrders = filterByRange(
          this.orderAllList,
          previousStart,
          previousEnd,
          true
        );
        const previousPeriodInventory = filterByRange(
          this.inventoryAllList,
          previousStart,
          previousEnd
        );
        const previousPeriodList = filterByRange(
          this.allList,
          previousStart,
          previousEnd
        );

        const orderDeliverd = filterByStatuse(
          deliveredStatuses,
          this.orderList
        );
        const addedInventory = sumByKey("addStock", this.inventoryList);
        const receivedAmount = sumByKey("receivedAmount", orderDeliverd);
        const orderQuantity = sumByKey("orderQuantity", orderDeliverd);
        const salary = sumByKey("salary", this.list);

        const prevOrderDeliverdList = filterByStatuse(
          deliveredStatuses,
          previousPeriodOrders
        );
        const prevTotalSalary = sumByKey("salary", previousPeriodList);
        const preAddedInventory = sumByKey("addStock", previousPeriodInventory);
        const preReceivedAmount = sumByKey(
          "receivedAmount",
          prevOrderDeliverdList
        );
        const preOrderQuantity = sumByKey(
          "orderQuantity",
          prevOrderDeliverdList
        );

        const OrderGrowth = calculateGrowth(
          this.orderList.length,
          previousPeriodOrders.length
        );
        const addInventoryGrowth = calculateGrowth(
          addedInventory,
          preAddedInventory
        );
        const SalaryGrowth = calculateGrowth(salary, prevTotalSalary);
        const soldAmountGrowth = calculateGrowth(
          receivedAmount,
          preReceivedAmount
        );
        const soldQtyGrowth = calculateGrowth(orderQuantity, preOrderQuantity);

        const dateWiseToalOrdersDeliverd = groupArrayByDate(orderDeliverd);
        const dateWiseToalOrders = groupArrayByDate(this.orderList);
        const dateWiseTotalSalary = groupArrayByDate(
          this.paymentList.filter((payment) => payment.tag === "DISPATCHER")
        );
        const dateWiseAddedInventories = groupArrayByDate(this.inventoryList);
        this.analytics = orderDeliverd.map((item, i) => {
          const orderDate = new Date(item.updatedAt);
          return {
            ...item,
            order: 1,
            productSold: item.orderQuantity,
          };
        });
        this.state = {
          totalSalary: {
            value: salary,
            growth: SalaryGrowth,
            timeline: dateWiseTotalSalary.map((dateWiseOrder) => {
              const paidDetails = [];
              const unpaidDetails = [];
              const paidAmounts = {}; // Track total paid per customer
              const customerSalaries = {}; // Track salaries per customer
              let paidTotal = 0;
              let unpaidTotal = 0;

              // First pass: Calculate total paid per customer and collect salaries
              dateWiseOrder.orders.forEach((order) => {
                const customerName = order.customer?.fullName || "N/A";
                const salary = order.customer?.salary || 0;
                const amount = order.amount || 0;
                customerSalaries[customerName] = salary; // Store salary

                if (amount > 0) {
                  paidDetails.push({
                    first: `${customerName} - Paid by ${
                      order?.creator?.fullName || "N/A"
                    } at ${moment(order.createdAt).format("hh:mma")}`,
                    second: `$${amount}`,
                    status: "Paid",
                  });

                  // Accumulate paid amount per customer
                  paidAmounts[customerName] =
                    (paidAmounts[customerName] || 0) + amount;
                  paidTotal += amount;
                }
              });

              // Second pass: Calculate unpaid amounts (only once per customer)
              Object.keys(customerSalaries).forEach((customerName) => {
                const salary = customerSalaries[customerName];
                const paid = paidAmounts[customerName] || 0;
                const unpaid = salary - paid;

                if (unpaid > 0) {
                  unpaidDetails.push({
                    first: `${customerName} - payment pending`,
                    second: `$${unpaid}`,
                    status: "Unpaid",
                  });
                  unpaidTotal += unpaid;
                }
              });

              return {
                first: dateWiseOrder.date,
                paidTotal,
                unpaidTotal,
                details: [...paidDetails, ...unpaidDetails],
              };
            }),
          },
          totalOrders: {
            value: this.orderList.length,
            growth: OrderGrowth,
            timeline: dateWiseToalOrders.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (total, order) => total + order?.receivedAmount,
                  0
                )}`,
                details: dateWiseOrder?.orders.map((order) => {
                  return {
                    first: `${productName(order.product)}  at ${formatTime(
                      order.createdAt,
                      "hh:mma"
                    )} by ${order?.creator?.fullName}`,
                    second: `$${order.receivedAmount}`,
                  };
                }),
              };
            }),
          },
          totalSoldAmount: {
            value: sumByKey("receivedAmount", orderDeliverd),
            growth: soldAmountGrowth,
            timeline: dateWiseToalOrdersDeliverd.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (total, order) => total + order?.receivedAmount,
                  0
                )}`,
                details: dateWiseOrder?.orders.map((order) => {
                  return {
                    first: `${productName(order.product)}  at ${formatTime(
                      order.createdAt,
                      "hh:mma"
                    )} by ${order?.creator?.fullName}`,
                    second: `$${order.receivedAmount}`,
                  };
                }),
              };
            }),
          },
          productSoldQty: {
            value: formatWeight(orderQuantity),
            growth: soldQtyGrowth,
            timeline: dateWiseToalOrdersDeliverd.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${formatWeight(
                  dateWiseOrder.orders.reduce(
                    (total, order) => total + order?.orderQuantity,
                    0
                  )
                )}`,
                details: dateWiseOrder?.orders.map((order) => {
                  return {
                    first: `${productName(order.product)}  at ${formatTime(
                      order.createdAt,
                      "hh:mma"
                    )} by ${order?.creator?.fullName}`,
                    second: `$${formatWeight(order.orderQuantity)}`,
                  };
                }),
              };
            }),
          },
          addedProduct: {
            value: formatWeight(addedInventory),
            growth: addInventoryGrowth,
            timeline: dateWiseAddedInventories.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${formatWeight(
                  dateWiseOrder.orders.reduce(
                    (total, product) => total + product?.addStock,
                    0
                  )
                )}`,
                details: dateWiseOrder?.orders.map((order) => {
                  return {
                    first: `${order.product.name}  at ${formatTime(
                      order.createdAt,
                      "hh:mma"
                    )} by ${order?.creator?.fullName}`,
                    second: `$${formatWeight(order.addStock)}`,
                  };
                }),
              };
            }),
          },
        };
      } catch (e) {
        this.$root.Notification.error(
          e?.response?.data?.message || "Failed to load data."
        );
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
