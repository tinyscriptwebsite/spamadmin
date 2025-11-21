<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-3">
      <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
      <div class="d-flex align-center justify-space-between">
        <!-- <user-selector /> -->
        <v-divider vertical class="px-1" />
        <!-- <add-driver @update="getData" /> -->
        <nuxt-link
          v-if="this.$auth.user.data.role === 'ADMIN'"
          to="/staffs/drivers/adddriver"
          class="btn-blue-1 text-decoration-none d-table ms-auto white--text"
          >Add Driver</nuxt-link
        >
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-md-3 mb-3">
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
            <div class="col-6">
              <a
                class="text-link-1 text-black border-0 ao-analytics-opener border-b text-decoration"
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
            <div class="col-6 text-end">
              <ReusableAnalytics
                title="Total Salary"
                :data="customerAllList"
                calcKey="salary"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">
              Total Order Delivered
            </p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">{{ state?.totalOrderDeliverd?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalOrderDeliverd?.growth
                )}`"
              >
                {{ state?.totalOrderDeliverd?.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener border-b text-decoration"
                @click="
                  openTimeline(
                    'Total Order Delivered',
                    state?.totalOrderDeliverd?.value,
                    state.totalOrderDeliverd?.timeline
                  )
                "
                >View</a
              >
            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics
                title="Total Order Delivered"
                :data="analytics"
                calcKey="order"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">
              Total Received Amount
            </p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">${{ state?.totalReceivable?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalReceivable?.growth
                )}`"
              >
                {{ state?.totalReceivable?.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener border-b text-decoration"
                @click="
                  openTimeline(
                    'Total Received Amount',
                    state?.totalReceivable?.value,
                    state?.totalReceivable?.timeline
                  )
                "
                >View</a
              >
            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics
                title="Total Received Amount"
                :data="analytics"
                calcKey="receivedAmount"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Product Quantity</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">
                {{ formatWeight(state?.totalProductQuantity?.value || 0) }}
              </p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalProductQuantity?.growth
                )}`"
              >
                {{ state?.totalProductQuantity?.growth }}%
              </p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener border-b text-decoration"
                @click="
                  openTimeline(
                    'Product Quantity',
                    state?.totalProductQuantity?.value,
                    state?.totalProductQuantity?.timeline
                  )
                "
                >View</a
              >
            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics
                title="Product Quantity"
                :data="analytics"
                calcKey="productSold"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <Timeline
          title="Unpaid Collection"
          :items="state?.TotalUnpaidCollection?.timeline"
        >
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                  >
                    Unpaid Collection
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    ${{ state?.TotalUnpaidCollection?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
      </div>
      <div class="col-4 mb-3">
        <Timeline
          title="Paid Collection"
          :items="state?.TotalReceivedCollection?.timeline"
        >
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                  >
                    Paid Collection
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    ${{ state?.TotalReceivedCollection?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
      </div>
      <div class="col-4 mb-3">
        <Timeline title="Rescheduled" :items="state?.TotalRollOver?.timeline">
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                  >
                    Rescheduled
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    ${{ state?.TotalRollOver?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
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
            :items="customerList"
            :items-per-page="20"
            :mobile-breakpoint="0"
            class="elevation-0"
            :search="search"
            :page.sync="page"
            :loading="loading"
            item-key="_id"
            @page-count="pageCount = $event"
          >
            <template #[`item.delivered`]="{ item }">
              {{ formatWeight(item.delivered) }}
            </template>
            <template #[`item.revenue`]="{ item }">
              ${{ item.collected }}
            </template>
            <template #[`item.lastOrderQuantity`]="{ item }">
              {{ formatWeight(item.lastOrderQuantity) }}
            </template>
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
                <span class="font-weight-bold black--text"
                  >{{ item.fullName }} {{ item.lastName }}</span
                ><br />
                {{ item.phone }}
              </div>
            </template>
            <template #[`item.status`]="{ item }">
              <div>
                <span v-if="item.isOnline" class="badge badge-green-1"
                  >Online</span
                >
                <span v-else class="badge badge-red-1">Offline</span>
              </div>
            </template>
            <template #[`item.createdAt`]="{ item }">
              <div>
                {{ new Date(item.createdAt).toDateString("ca") }}
              </div>
            </template>
            <template #[`item.actions`]="{ item }">
              <div class="list-actions">
                <a
                  href="/app-release.apk"
                  class="list-action-1"
                  title="View Docs"
                  ><img
                    src="/images/doc-view-icon-1.svg"
                    width="24"
                    height="24"
                    alt="View Docs"
                    class="d-block mw-100 h-auto"
                /></a>

                <nuxt-link
                  :to="`/staffs/drivers/details/${item._id}`"
                  class="mx-1 mt-1"
                  title="View"
                  ><i class="fas fa-eye"></i
                ></nuxt-link>
                <nuxt-link
                  :to="`/staffs/drivers/edit/${item?._id}`"
                  class="mx-1 mt-1"
                  title="Edit"
                  ><i class="fas fa-pencil"></i
                ></nuxt-link>
                <delete-driver :id="item._id" @update="getData" />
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
import { EOrderStatus } from "~/utils/tyeps";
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
} from "~/utils/utils";
export default {
  components: {
    ReusableAnalytics: () => import("~/components/ReusableAnalytics.vue"),
    TabsTimeline: () => import("~/components/TabsTimeline.vue"),
    Timeline: () => import("~/components/Timeline.vue"),
    Timeline2: () => import("~/components/Timeline2.vue"),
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
    this.$store.commit("page/updateTitle", "Staff / Drivers");
  },
  head() {
    return {
      title: "Drivers",
    };
  },
  data() {
    return {
      tabs: ["All", "Online", "Offline", "suspended"],
      querySwitch: 0,
      formatWeight,
      state: {
        totalSalary: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalOrderDeliverd: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalReceivable: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalProductQuantity: {
          value: 0,
          growth: "",
          timeline: [],
        },
        TotalUnpaidCollection: {
          value: 0,
          timeline: [],
        },
        TotalReceivedCollection: {
          value: 0,
          timeline: [],
        },
        TotalRollOver: {
          value: 0,
          timeline: [],
        },
      },
      query: "",
      loading: false,
      search: "",
      paymentList: [],
      paymentAllList: [],
      orderlist: [],
      orderAllList: [],
      customerList: [],
      customerAllList: [],
      analytics: [],
      page: 1,
      limit: 500,
      pageCount: 0,
      headers: [
        {
          text: "Name",
          align: "center",
          sortable: false,
          value: "fullName",
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Area Code",
          value: "workingArea",
          align: "center",
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: false,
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
          align: "center",
          text: "Delivered",
          value: "delivered",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Revenue",
          align: "center",
          value: "revenue",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          align: "center",
          text: "Last Order Quantity",
          value: "lastOrderQuantity",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Status",
          value: "status",
          align: "center",
          sortable: true,
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
        },
        {
          text: "Action",
          align: "center",
          value: "actions",
          class: "text-no-wrap subtitle-1 ",
        },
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
    openTabsTimeline(title, value, timelineItems) {
      this.timelineTitle = title;
      this.timelineItems = timelineItems;
      this.tabsTimelineRef?.openDrawer?.();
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

    async getData() {
      if (process.client) {
        try {
          this.loading = true;
          const [driverData, paymentData] = await Promise.all([
            this.$axios.get(
              `/api/v1/customer/driver?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
            ),
            this.$axios.get(
              `/api/v1/payment?page=${this.page}&limit=${this.limit}${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
            ),
          ]);
          this.orderAllList = driverData?.data?.data?.orderDocs || [];
          this.customerAllList = driverData?.data?.data?.customerDocs || [];
          this.paymentAllList = paymentData?.data?.data || [];
          // Filter to show only orders within original selected range
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          originalStart.setHours(0, 0, 0, 0);
          originalEnd.setHours(23, 59, 59, 999);

          this.orderlist = filterByRange(
            this.orderAllList,
            originalStart,
            originalEnd,
            true
          );
          this.customerList = filterByRange(
            this.customerAllList,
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
          const previousPeriodCustomers = filterByRange(
            this.customerAllList,
            previousStart,
            previousEnd
          );
          const sumByKey = (key, list) =>
            list.reduce((total, date) => total + (date[key] || 0), 0);
          const customers = this.customerList;
          const orders = this.orderlist;

          const Receivable = filterByStatuse(deliveredStatuses, orders);
          const orderDeliverd = Receivable;
          this.analytics = orderDeliverd.map((item) => {
            return {
              ...item,
              productSold: item?.product.reduce(
                (total, prd) => total + (prd?.soldQuantity || 0),
                0
              ),
            };
          });
          const Salary = sumByKey("salary", customers);
          const ReceivableAmount = sumByKey("receivedAmount", Receivable);
          const ProductQuantity = orderDeliverd.reduce((total, order) => {
            return total + order.orderQuantity;
          }, 0);
          const unpaidCollection = sumByKey("unpaidCollection", orders);
          const totalRecivecollection = sumByKey(
            "paidCollection",
            orders.filter((order) => order.paidCollection > 0)
          );

          const rollOverOrders = this.orderlist.filter(
            (order) =>
              order.rollOver || order.status.includes(EOrderStatus.RESCHEDULED)
          );

          const rollOverAmount = rollOverOrders.reduce(
            (total, order) => total + order.orderAmount,
            0
          );
          const prevReceivableList = filterByStatuse(
            deliveredStatuses,
            previousPeriodOrders
          );
          const prevOrderDeliverdList = filterByStatuse(
            deliveredStatuses,
            previousPeriodOrders
          );

          const prevTotalSalary = sumByKey("salary", previousPeriodCustomers);
          const prevReceivable = sumByKey("receivedAmount", prevReceivableList);
          const prevtotalProductQuantity = prevOrderDeliverdList.reduce(
            (total, order) => {
              return total + order.orderQuantity;
            },
            0
          );

          const SalaryGrowth = calculateGrowth(Salary, prevTotalSalary);
          const OrderDeliverdGrowth = calculateGrowth(
            orderDeliverd.length,
            prevOrderDeliverdList.length
          );
          const receivableGrowth = calculateGrowth(
            ReceivableAmount,
            prevReceivable
          );
          const ProductQuantityGrowth = calculateGrowth(
            ProductQuantity,
            prevtotalProductQuantity
          );

          const dateWiseToalOrdersDeliverd = groupArrayByDate(orderDeliverd);
          const filterRecieveAmount = filterByStatuse(
            deliveredStatuses,
            this.orderlist
          );
          const dateWiseOrdersTotalRecieveAmount =
            groupArrayByDate(filterRecieveAmount);
          const dateWiseOrdersProductQuantity = groupArrayByDate(
            this.analytics
          );
          const dateWiseUnpaidCollection = groupArrayByDate(
            this.orderlist.filter((order) => order.unpaidCollection > 0)
          );
          const dateWiseRecieveCollection = groupArrayByDate(
            this.orderlist.filter((order) => order.paidCollection > 0)
          );
          const dateWiseRollOver = groupArrayByDate(
            this.orderlist.filter((order) => order.isScheduled)
          );
          const dateWiseTotalSalary = groupArrayByDate(
            this.paymentList.filter((payment) => payment.tag === "DRIVER")
          );
          this.state = {
            totalSalary: {
              value: Salary,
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
            totalOrderDeliverd: {
              value: orderDeliverd.length,
              growth: OrderDeliverdGrowth,
              timeline: dateWiseToalOrdersDeliverd.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `$${dateWiseOrder.orders.reduce(
                    (total, order) =>
                      total +
                      order.product.reduce(
                        (sum, product) => sum + (product?.soldAmount || 0),
                        0
                      ),
                    0
                  )}`,
                  details: dateWiseOrder.orders.map((order) => {
                    const totalOrderAmount = order.product.reduce(
                      (sum, p) => sum + (p?.soldAmount || 0),
                      0
                    );
                    return {
                      first: `#${order.orderId} - ${productName(
                        order.product
                      )} - at ${moment(order.createdAt).format("hh:mma")}`,
                      second: `$${totalOrderAmount}`,
                    };
                  }),
                };
              }),
            },
            totalProductQuantity: {
              value: ProductQuantity,
              growth: ProductQuantityGrowth,
              timeline: dateWiseOrdersProductQuantity.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `${formatWeight(
                    dateWiseOrder.orders.reduce(
                      (total, order) => total + order.productSold,
                      0
                    ) || 0
                  )}`,
                  details: dateWiseOrder.orders.map((order) => {
                    return {
                      first: `#${order.orderId} - ${productName(
                        order.product
                      )} - at ${moment(order.createdAt).format("hh:mma")} by ${
                        order.driver.fullName
                      } ${order.driver.lastName}`,
                      second: `${formatWeight(
                        order.product.reduce(
                          (total, prd) => total + prd.soldQuantity,
                          0
                        )
                      )}`,
                    };
                  }),
                };
              }),
            },
            totalReceivable: {
              value: ReceivableAmount,
              growth: receivableGrowth,
              timeline: dateWiseOrdersTotalRecieveAmount.map(
                (dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date,
                    second: `$${dateWiseOrder.orders.reduce(
                      (total, order) => total + order.receivedAmount,
                      0
                    )}`,
                    details: orders.map((order) => {
                      let message1 = "";
                      let extraOrPendingAmount1 = 0;
                      let message2 = "";
                      let extraOrPendingAmount2 = 0;
                      if (order.receivedAmount > order.orderAmount) {
                        const extraAmount =
                          order.receivedAmount -
                          (order.orderAmount + order.paidCollection);
                        if (order.paidCollection) {
                          message1 = "Extra Collection";
                          extraOrPendingAmount1 = order.paidCollection; // leftover extra for this order
                        }
                        if (extraAmount > 0) {
                          message2 = "Pending Collection Received";
                          extraOrPendingAmount2 = extraAmount;
                        }
                      }
                      return {
                        first: `#${order.orderId} - ${
                          order.client.fullName
                        } - at ${formatTime(order.createdAt, "hh:mma")} by ${
                          order.driver.fullName
                        } ${order.driver.lastName}`,
                        second: `$${
                          order.receivedAmount > order.orderAmount
                            ? order.orderAmount
                            : order.receivedAmount || 0
                        }`,
                        ...(message1 &&
                          extraOrPendingAmount1 && {
                            third: `${message1} on ${formatTime(
                              order.updatedAt,
                              "hh:mma"
                            )}`,
                            fourth: `$${extraOrPendingAmount1}`,
                          }),
                        ...(message2 &&
                          extraOrPendingAmount2 && {
                            fifth: `${message2} on ${formatTime(
                              order.updatedAt,
                              "hh:mma"
                            )}`,
                            sixth: `$${extraOrPendingAmount2}`,
                          }),
                      };
                    }),
                  };
                }
              ),
            },
            TotalUnpaidCollection: {
              value: unpaidCollection,
              timeline: dateWiseUnpaidCollection.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `$${dateWiseOrder.orders.reduce(
                    (total, order) => total + order.unpaidCollection,
                    0
                  )}`,
                  details: dateWiseOrder.orders.map((order) => {
                    return {
                      first: `#${order.orderId} - ${
                        order.client.fullName
                      } - at ${moment(order.createdAt).format("hh:mma")} by ${
                        order.driver.fullName
                      } ${order.driver.lastName}`,
                      second: `$${order.unpaidCollection}`,
                    };
                  }),
                };
              }),
            },
            TotalReceivedCollection: {
              value: totalRecivecollection,
              timeline: dateWiseRecieveCollection.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `$${dateWiseOrder.orders.reduce(
                    (total, order) =>
                      total +
                      (order.unpaidCollection || 0) +
                      (order.paidCollection || 0),
                    0
                  )}`,
                  details: dateWiseOrder.orders.map((order) => {
                    return {
                      first: `#${order.orderId} - ${
                        order.client.fullName
                      } - at ${moment(order.createdAt).format("hh:mma")} by ${
                        order.driver.fullName
                      } ${order.driver.lastName}`,
                      second: `$${
                        order.unpaidCollection + order.paidCollection
                      }`,
                    };
                  }),
                };
              }),
            },
            TotalRollOver: {
              value: rollOverAmount,
              timeline: dateWiseRollOver.map((dateWiseOrder) => {
                dateWiseOrder.orders = dateWiseOrder.orders.filter(
                  (order) =>
                    order.rollOver ||
                    order.status.includes(EOrderStatus.RESCHEDULED)
                );
                return {
                  first: dateWiseOrder.date,
                  second: `${formatWeight(
                    dateWiseOrder.orders.reduce(
                      (total, order) => total + order.orderQuantity,
                      0
                    )
                  )}`,
                  details: dateWiseOrder.orders.map((order) => {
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
        } catch (error) {
          console.error("Failed to fetch finance chart data:", error);
        } finally {
          this.loading = false;
        }
      }
    },
  },
};
</script>
