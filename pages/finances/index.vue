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
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Gross Profit</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Gross Profit',
                    state.totalGrossProfit.value,
                    state.totalGrossProfit.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state.totalGrossProfit?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalGrossProfit?.growth
                )}`"
              >
                {{ state?.totalGrossProfit.growth }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3 border-light-2">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-black mb-2">Total Receivable</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Received Amount',
                    state.totalReceivable?.value,
                    state.totalReceivable?.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state.totalReceivable?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state.totalReceivable?.growth
                )}`"
              >
                {{ state.totalReceivable?.growth }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Total Expenses</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Total Expenses',
                    state.totalExpenses.value,
                    state.totalExpenses.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state.totalExpenses?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalExpenses?.growth
                )}`"
              >
                {{ state?.totalExpenses.growth }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Net Profit</p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="openTimeline('Net Profit', state.totalNetProfit.value, state.totalNetProfit.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state.totalNetProfit?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state?.totalNetProfit?.growth)}`">
                {{ state?.totalNetProfit.growth }}%</p>
            </div>
          </div>
        </div>
      </div> -->
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Purchased Inventory Cost
              </p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Added Product (Purchased Inventory Cost)',
                    state.totalPICost.value,
                    state.totalPICost.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state?.totalPICost.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state.totalPICost.growth
                )}`"
              >
                {{ state?.totalPICost?.growth }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Purchased Inventory Qty
              </p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="openTimeline('Added Product (Purchased Inventory Quantity)', state.totalPIQuantity.value, state.totalPIQuantity.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">{{ state?.totalPIQuantity?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state?.totalPIQuantity?.growth)}`">
                {{ state?.totalPIQuantity?.growth }}%</p>
            </div>
          </div>
        </div>
      </div> -->
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Inventory Sold Amount
              </p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Sold Amount',
                    state.totalInvSoldAmount.value,
                    state.totalInvSoldAmount.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">
                ${{ state?.totalInvSoldAmount?.value || 0 }}
              </p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalInvSoldAmount?.growth
                )}`"
              >
                {{ state?.totalInvSoldAmount?.growth || 0 }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Inventory Sold Quantity
              </p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="openTimeline('Sold Quantity', state.totalInvSoldQuantity.value, state.totalInvSoldQuantity.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">{{ state?.totalInvSoldQuantity?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state?.totalInvSoldQuantity?.growth)}`">
                {{ state?.totalInvSoldQuantity?.growth || 0 }}%</p>
            </div>
          </div>
        </div>
      </div> -->
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Total Paid Collection
              </p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Total Collection',
                    state.totalPaidCollection.value,
                    state.totalPaidCollection.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">
                ${{ state?.totalPaidCollection?.value || 0 }}
              </p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalPaidCollection?.growth
                )}`"
              >
                {{ state?.totalPaidCollection?.growth || 0 }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Total Unpaid Collection
              </p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Total Collection',
                    state.totalCollection.value,
                    state.totalCollection.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state?.totalCollection?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalCollection?.growth
                )}`"
              >
                {{ state?.totalCollection?.growth || 0 }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Driver Cost</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black border-0 ao-analytics-opener ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Driver Cost',
                    state.totalDriverCost.value,
                    state.totalDriverCost.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state?.totalDriverCost?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state?.totalDriverCost?.growth
                )}`"
              >
                {{ state?.totalDriverCost?.growth || 0 }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Dispatcher Cost</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black opacity-75 border-0 ao-analytics-opener opacity-75 ao-analytics-opener opacity-75 fw-bold"
                data-id="#dc2-timeline"
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">$50.2K</p>
            </div>
            <div class="col-6 text-end">
              <p :class="`card-header-text-2`">+22%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Subscription Cost</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 text-black opacity-75 border-0 ao-analytics-opener opacity-75"
                @click="
                  openTimeline(
                    'Subscription Cost',
                    state.totalSubscriptionCost.value,
                    state.totalSubscriptionCost.timeline
                  )
                "
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">
                ${{ state?.totalSubscriptionCost?.value || 0 }}
              </p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${getGrowthColor(
                  state.totalSubscriptionCost.growth
                )}`"
              >
                {{ state?.totalSubscriptionCost?.growth || 0 }}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div id="financechart1"></div>
        </div>
      </div>
    </div>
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
  filterByRange,
  formatTime,
  formatWeight,
  groupArrayByDate,
  growthColor,
  productName,
  subscriptionCostList,
  sumByKey,
} from "~/utils/utils";
export default {
  components: {
    Timeline2: () => import("~/components/Timeline2.vue"),
  },
  setup() {
    const timelineRef = ref(null);
    const timelineTitle = ref("");
    const timelineState = ref("");
    const timelineItems = ref([]);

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
      timelineRef,
      timelineTitle,
      timelineState,
      timelineItems,
      openTimeline,
    };
  },
  layout: "dashboard",
  data() {
    return {
      state: {
        totalReceivable: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalExpenses: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalGrossProfit: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalNetProfit: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalPICost: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalPIQuantity: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalInvSoldAmount: {
          value: 0,
          growth: "",
        },
        totalInvSoldQuantity: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalCollection: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalPaidCollection: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalDriverCost: {
          value: 0,
          growth: "",
          timeline: [],
        },
        totalSubscriptionCost: {
          value: 0,
          growth: "",
          timeline: [],
        },
      },
      orderlist: [],
      paymentsList: [],
      inventorieslist: [],
      orderAllList: [],
      paymentsAllList: [],
      inventoriesAllList: [],
      allList: [],
      financechart1: null,
      financechart1options: {
        series: [
          {
            name: "Total Receivable",
            data: [
              28, 19, 33, 36, 32, 45, 29, 34, 30, 40, 25, 31, 38, 24, 26, 37,
              29, 35, 39, 32, 36, 27, 41, 28, 33, 29, 42, 30, 34, 32,
            ],
          },
          {
            name: "Total Expenses",
            data: [
              12, 15, 17, 13, 19, 11, 18, 16, 14, 10, 21, 13, 17, 14, 19, 12,
              11, 15, 13, 16, 20, 18, 12, 14, 11, 15, 14, 18, 12, 16,
            ],
          },
          {
            name: "Gross Profit",
            data: [
              20, 21, 24, 25, 22, 23, 27, 28, 24, 26, 30, 22, 29, 23, 25, 28,
              20, 24, 27, 29, 22, 30, 23, 21, 26, 29, 28, 22, 24, 27,
            ],
          },
          {
            name: "Net Profit",
            data: [
              10, 12, 14, 13, 15, 18, 11, 13, 17, 16, 15, 14, 18, 12, 16, 17,
              11, 19, 12, 14, 15, 13, 17, 16, 14, 15, 19, 12, 14, 16,
            ],
          },
          {
            name: "Purchased Inventory Cost",
            data: [
              20, 18, 22, 23, 21, 24, 25, 27, 26, 28, 30, 29, 25, 27, 24, 28,
              26, 25, 30, 24, 28, 29, 27, 21, 26, 25, 23, 27, 22, 24,
            ],
          },
          {
            name: "Driver Cost",
            data: [
              15, 12, 16, 18, 14, 17, 13, 19, 11, 16, 12, 15, 14, 18, 12, 13,
              19, 11, 17, 16, 12, 18, 15, 14, 17, 13, 19, 15, 11, 16,
            ],
          },
          {
            name: "Dispatcher Cost",
            data: [
              22, 23, 25, 24, 27, 30, 26, 28, 27, 23, 22, 26, 29, 24, 27, 28,
              26, 30, 25, 27, 29, 24, 23, 30, 22, 28, 29, 25, 27, 30,
            ],
          },
          {
            name: "Subscription Cost",
            data: [
              10, 12, 15, 13, 17, 11, 18, 14, 19, 10, 16, 11, 13, 19, 15, 12,
              14, 13, 10, 11, 14, 15, 18, 13, 16, 10, 17, 19, 12, 11,
            ],
          },
          {
            name: "Total Collection",
            data: [
              30, 28, 31, 33, 29, 35, 27, 32, 30, 33, 29, 36, 28, 30, 27, 33,
              34, 28, 32, 29, 36, 27, 35, 30, 34, 29, 33, 28, 32, 31,
            ],
          },
          {
            name: "Inventory Sold Amount",
            data: [
              22, 24, 28, 29, 26, 25, 23, 30, 27, 28, 24, 26, 27, 25, 29, 22,
              30, 28, 24, 25, 29, 30, 28, 27, 25, 22, 30, 29, 24, 27,
            ],
          },
          {
            name: "Purchased Inventory Quantity",
            data: [
              15, 16, 12, 18, 19, 13, 14, 17, 16, 18, 12, 15, 13, 19, 17, 16,
              14, 15, 12, 19, 16, 17, 18, 15, 14, 16, 13, 17, 19, 18,
            ],
          },
          {
            name: "Inventory Sold Quantity",
            data: [
              10, 11, 14, 12, 15, 17, 13, 18, 14, 16, 19, 11, 15, 14, 18, 12,
              13, 19, 15, 17, 12, 10, 11, 14, 16, 15, 18, 13, 19, 60,
            ],
          },
        ], // empty initially
        chart: {
          height: 500,
          type: "line",
          zoom: { enabled: true },
          toolbar: { show: false },
          animations: { enabled: false },
        },
        colors: [
          "#0066FF",
          "#F47820",
          "#4CAF50",
          "#006838",
          "#F9C06C",
          "#4FB2F9",
          "#FE5C73",
          "#16DBAA",
          "#FFC107",
          "#8C9018",
          "#B78876",
          "#EB001B",
        ],
        dataLabels: { enabled: false },
        stroke: { curve: "straight", width: 3, lineCap: "round" },
        markers: { size: 5 },
        xaxis: {
          categories: [
            1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
            20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
          ],
        },
        legend: {
          position: "top",
          horizontalAlign: "center",
          markers: { size: 9, shape: "square" },
          itemMargin: { horizontal: 10, vertical: 5 },
          fontFamily: "Montserrat, serif",
          fontSize: "15px",
          fontWeight: 500,
          labels: { colors: "#3F4753" },
        },
      },
    };
  },
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Finances");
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
      this.getData();
    },
    getData: async function () {
      // if (process.client) {
      const ApexCharts = require("apexcharts");
      try {
        const { data } = await this.$axios.get(
          `/api/v1/finances?createdAt[gte]=${this.start}&createdAt[lte]=${this.end}&deleted=false`
        );

        this.orderAllList = data?.data.orderdocs || [];
        this.inventoriesAllList = data?.data.Inventorydocs || [];
        this.paymentsAllList = data?.data.Paymentdocs || [];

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

        this.inventorieslist = filterByRange(
          this.inventoriesAllList,
          this.originalStart,
          this.originalEnd
        );
        this.paymentsList = filterByRange(
          this.paymentsAllList,
          originalStart,
          originalEnd
        );

        // Filter data for the previous same-sized range
        const previousStart = new Date(originalStart);
        const daysDiff = Math.ceil(
          (originalEnd.getTime() - originalStart.getTime()) /
            (1000 * 60 * 60 * 24)
        );
        previousStart.setDate(originalStart.getDate() - daysDiff);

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
        const previousPeriodPayments = filterByRange(
          this.paymentsAllList,
          previousStart,
          previousEnd
        );
        const previousPeriodInventories = filterByRange(
          this.inventoriesAllList,
          previousStart,
          previousEnd
        );

        // --- Stats ---
        const Inventory = this.inventorieslist;
        const Payments = this.paymentsList;
        const orders = this.orderlist;

        // for received amount and unpaid collection
        const deliveredOrderWithoutCollectionOrders = orders.filter((order) =>
          order.status.includes("DELIVERED")
        );
        const totalReceivedAmount = sumByKey(
          "receivedAmount",
          deliveredOrderWithoutCollectionOrders
        );
        const dateWiseReceivedAmountOrders = groupArrayByDate(
          deliveredOrderWithoutCollectionOrders.filter(
            (order) => order.receivedAmount > 0
          )
        );

        const totalUnpaidCollection = sumByKey(
          "unpaidCollection",
          deliveredOrderWithoutCollectionOrders
        );
        const dateWiseUnpaidCollectionOrders = groupArrayByDate(
          deliveredOrderWithoutCollectionOrders.filter(
            (order) => order.unpaidCollection > 0
          )
        );
        const totalPaidCollection = sumByKey(
          "paidCollection",
          deliveredOrderWithoutCollectionOrders
        );
        const dateWisePaidCollectionOrders = groupArrayByDate(
          deliveredOrderWithoutCollectionOrders.filter(
            (order) => order.paidCollection > 0
          )
        );

        const DriverCost = this.paymentsList.filter((p) => p.tag === "DRIVER");

        const totalInventoryCost = sumByKey("stockCost", Inventory);
        const totalPaymentCost = sumByKey("amount", Payments);
        const totalDriverCost = sumByKey("amount", DriverCost);
        const purchasedCostValue = sumByKey("stockCost", Inventory);
        const purchasedQuantityValue = sumByKey("addStock", Inventory);
        const soldCostValue = sumByKey(
          "orderAmount",
          deliveredOrderWithoutCollectionOrders
        );
        const soldQuantityValue = sumByKey(
          "orderQuantity",
          deliveredOrderWithoutCollectionOrders
        );
        const subscriptionCostValue = sumByKey("amount", subscriptionCostList);

        // PREVIOUS PERIOD
        const prevDeliveredOrderWithoutCollectionOrders =
          previousPeriodOrders.filter((order) =>
            order.status.includes("DELIVERED")
          );
        const prevReceivedAmount = sumByKey(
          "receivedAmount",
          prevDeliveredOrderWithoutCollectionOrders
        );
        const prevUnpaidCollection = sumByKey(
          "unpaidCollection",
          prevDeliveredOrderWithoutCollectionOrders
        );
        const prevPaidCollection = sumByKey(
          "paidCollection",
          prevDeliveredOrderWithoutCollectionOrders
        );
        const prevInventoryCost = sumByKey(
          "stockCost",
          previousPeriodInventories
        );
        const prevPaymentCost = sumByKey("amount", previousPeriodPayments);
        const prevDriverCost = sumByKey(
          "amount",
          previousPeriodPayments.filter((p) => p.tag === "DRIVER")
        );
        const prevSubscriptionCost = sumByKey(
          "amount",
          previousPeriodPayments.filter((p) => p.tag !== "DRIVER")
        );

        const purchasedCostValuePre = sumByKey(
          "stockCost",
          previousPeriodInventories
        );
        const purchasedQuantityValuePre = sumByKey(
          "addStock",
          previousPeriodInventories
        );
        const soldCostValuePre = sumByKey("orderAmount", previousPeriodOrders);
        const soldQuantityValuePre = sumByKey(
          "orderQuantity",
          previousPeriodOrders
        );

        // Revenue / Profit
        const totalRevenue = totalReceivedAmount;
        const grossProfit = totalRevenue;
        const totalExpenses = totalInventoryCost + totalPaymentCost;
        const netProfit = grossProfit - totalExpenses;

        const prevRevenue = prevReceivedAmount;
        const prevGrossProfit = prevRevenue;
        const prevTotalExpenses = prevInventoryCost + prevPaymentCost;
        // const prevNetProfit = prevGrossProfit - prevTotalExpenses;

        const dateWiseExpenses = groupArrayByDate([...Payments, ...Inventory]);
        const updatedPayments = Payments.map((item) => ({
          ...item,
          stockCost: item.amount, // Rename 'amount' to 'addStock'
          amount: undefined, // Optional: remove the original 'amount' key
        }));
        const dateWiseTotalExpenses = groupArrayByDate([
          ...updatedPayments,
          ...Inventory,
        ]);
        const dateWisedriver = groupArrayByDate(DriverCost);
        const dateWiseSubscription = groupArrayByDate(subscriptionCostList);

        const dateWisePurchased = groupArrayByDate(Inventory);
        const dateWiseSold = groupArrayByDate(
          deliveredOrderWithoutCollectionOrders
        );
        // const dateWiseNetProfit = groupArrayByDate([...deliveredOrderWithoutCollectionOrders, ...Payments, ...Inventory]);

        const receivableGrowth = calculateGrowth(
          totalReceivedAmount,
          prevReceivedAmount
        );
        const CollectionGrowth = calculateGrowth(
          totalUnpaidCollection,
          prevUnpaidCollection
        );
        const paidCollectionGrowth = calculateGrowth(
          totalPaidCollection,
          prevPaidCollection
        );
        const expensesGrowth = calculateGrowth(
          totalExpenses,
          prevTotalExpenses
        );
        const grossProfitGrowth = calculateGrowth(grossProfit, prevGrossProfit);
        // const netProfitGrowth = calculateGrowth(netProfit, prevNetProfit);

        const purchasedCostGrowth = calculateGrowth(
          totalInventoryCost,
          purchasedCostValuePre
        );
        const purchasedQuantityGrowth = calculateGrowth(
          purchasedQuantityValue,
          purchasedQuantityValuePre
        );
        const soldCostGrowth = calculateGrowth(soldCostValue, soldCostValuePre);
        const soldQuantityGrowth = calculateGrowth(
          soldQuantityValue,
          soldQuantityValuePre
        );
        const driverCostGrowth = calculateGrowth(
          totalDriverCost,
          prevDriverCost
        );
        const subscriptionCostGrowth = calculateGrowth(
          subscriptionCostValue,
          prevSubscriptionCost
        );
        this.state = {
          totalReceivable: {
            value: totalReceivedAmount,
            growth: receivableGrowth,
            timeline: dateWiseReceivedAmountOrders.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (sum, order) => sum + (order.receivedAmount || 0),
                  0
                )}`,
                details: dateWiseOrder.orders.map((order) => {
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
            }),
          },
          totalExpenses: {
            value: totalExpenses,
            growth: expensesGrowth,
            timeline: dateWiseExpenses.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (sum, order) => sum + (order.amount ?? order.stockCost ?? 0),
                  0
                )}`,
                details: dateWiseOrder.orders.map((order) => {
                  const name =
                    order?.product?.name ||
                    order?.customer?.fullName ||
                    order.tag ||
                    "N/A";
                  const amount = order.amount ?? order.stockCost ?? 0;

                  return {
                    first: `${name} - at ${formatTime(
                      order.createdAt,
                      "hh:mma"
                    )} by ${order.creator?.fullName || "Unknown"}`,
                    second: `$${amount}`,
                  };
                }),
              };
            }),
          },
          totalPICost: {
            value: purchasedCostValue,
            growth: purchasedCostGrowth,
            timeline: dateWisePurchased.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (sum, order) => sum + (order.stockCost || 0),
                  0
                )} (qty: ${formatWeight(
                  dateWiseOrder.orders.reduce(
                    (sum, order) => sum + (order.addStock || 0),
                    0
                  )
                )})`,
                details: dateWiseOrder.orders.map((order) => {
                  return {
                    first: ` ${order.product.name} - at ${formatTime(
                      order.createdAt,
                      "hh:mma"
                    )} by ${order.creator.fullName} `,
                    second: `$${order.stockCost || 0} (qty: ${formatWeight(
                      order.addStock || 0
                    )})`,
                  };
                }),
              };
            }),
          },
          totalGrossProfit: {
            value: grossProfit,
            growth: grossProfitGrowth,
            timeline: dateWiseReceivedAmountOrders.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (sum, order) => sum + (order.receivedAmount || 0),
                  0
                )}`,
                details: dateWiseOrder.orders.map((order) => {
                  return {
                    first: ` ${productName(order.product)} - at ${formatTime(
                      order.createdAt,
                      "hh:mma"
                    )} by ${order.creator.fullName} `,
                    second: `$${order.receivedAmount || 0}`,
                  };
                }),
              };
            }),
          },
          // totalNetProfit: {
          //   value: netProfit,
          //   growth: netProfitGrowth,
          //   timeline: dateWiseNetProfit.map((dateWiseOrder) => {
          //     const expenses = dateWiseOrder.orders.reduce((sum, order) => sum + (order.amount ?? order.stockCost ?? 0), 0);
          //     return {
          //       first: dateWiseOrder.date,
          //       second: `$${dateWiseOrder.orders.reduce((sum, order) => sum + (order.receivedAmount || 0), 0) - expenses}`,
          //       details: dateWiseOrder.orders.map((order) => {
          //         if (order.amount) return { first: "Salary Expense", second: "-" + order.amount || 0 }
          //         else if (order.stockCost) return { first: "Inventory Expense", second: "-" + order.stockCost || 0 }
          //         else return { first: "Gross Profit", second: `$${order.receivedAmount || 0}` }
          //       })
          //     }
          //   })
          // },
          totalPIQuantity: {
            value: formatWeight(purchasedQuantityValue),
            growth: purchasedQuantityGrowth,
            timeline: dateWisePurchased.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `${formatWeight(
                  dateWiseOrder.orders.reduce(
                    (sum, order) => sum + (order.addStock || 0),
                    0
                  )
                )} (cost: $${dateWiseOrder.orders
                  .reduce((sum, order) => sum + (order.stockCost || 0), 0)
                  .toLocaleString()})`,
                details: dateWiseOrder.orders.map((order) => {
                  return {
                    first: ` ${order.product.name} - at ${formatTime(
                      order.createdAt,
                      "hh:mma"
                    )} by ${order.creator.fullName} `,
                    second: `${formatWeight(order.addStock || 0)} (cost: $${
                      order.stockCost || 0
                    })`,
                  };
                }),
              };
            }),
          },
          totalInvSoldAmount: {
            value: soldCostValue,
            growth: soldCostGrowth,
            timeline: dateWiseSold.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${sumByKey(
                  "orderAmount",
                  dateWiseOrder.orders
                )} (qty: ${formatWeight(
                  sumByKey("orderQuantity", dateWiseOrder.orders)
                )}`,
                details: dateWiseOrder.orders.map((order) => {
                  return {
                    first: `#${order.orderId} - ${
                      order.client.fullName
                    } - at ${formatTime(order.createdAt, "hh:mma")} by ${
                      order.driver.fullName
                    } ${order.driver.lastName}`,
                    second: `$${order.orderAmount || 0} (qty: ${formatWeight(
                      order.orderQuantity || 0
                    )})`,
                  };
                }),
              };
            }),
          },
          totalInvSoldQuantity: {
            value: formatWeight(soldQuantityValue),
            growth: soldQuantityGrowth,
            timeline: dateWiseSold.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `${formatWeight(
                  dateWiseOrder.orders.reduce(
                    (total, order) => total + (order.orderQuantity || 0),
                    0
                  )
                )} (cost: $${dateWiseOrder.orders.reduce(
                  (total, order) => total + (order.receivedAmount || 0),
                  0
                )})`,
                details: dateWiseOrder.orders.map((order) => {
                  return {
                    first: `#${order.orderId} - ${
                      order.client.fullName
                    } - at ${formatTime(order.createdAt, "hh:mma")} by ${
                      order.driver.fullName
                    } ${order.driver.lastName}`,
                    second: `${formatWeight(
                      order.orderQuantity || 0
                    )} (cost: $${order.receivedAmount || 0})`,
                  };
                }),
              };
            }),
          },
          totalCollection: {
            value: totalUnpaidCollection,
            growth: CollectionGrowth,
            timeline: dateWiseUnpaidCollectionOrders.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (total, order) => total + (order.unpaidCollection || 0),
                  0
                )} `,
                details: dateWiseOrder.orders.map((order) => {
                  return {
                    first: `#${order.orderId} - ${
                      order.client.fullName
                    } - at ${formatTime(order.createdAt, "hh:mma")} by ${
                      order.driver.fullName
                    } ${order.driver.lastName}`,
                    second: `$${order.unpaidCollection || 0} `,
                  };
                }),
              };
            }),
          },
          totalPaidCollection: {
            value: totalPaidCollection,
            growth: paidCollectionGrowth,
            timeline: dateWisePaidCollectionOrders.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (total, order) => total + (order.paidCollection || 0),
                  0
                )} `,
                details: dateWiseOrder.orders.map((order) => {
                  return {
                    first: `#${order.orderId} - ${
                      order.client.fullName
                    } - at ${formatTime(order.createdAt, "hh:mma")} by ${
                      order.driver.fullName
                    } ${order.driver.lastName}`,
                    second: `$${order.paidCollection || 0} `,
                  };
                }),
              };
            }),
          },
          totalDriverCost: {
            value: totalDriverCost,
            growth: driverCostGrowth,
            timeline: dateWisedriver.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (total, order) => total + (order?.amount || 0),
                  0
                )} `,
                details: dateWiseOrder.orders.map((order) => ({
                  first: `${order?.customer?.fullName} - Paid by ${
                    order.creator?.role || "N/A"
                  } at ${formatTime(order.createdAt, "hh:mma")} `,
                  second: `$${order.amount} `,
                })),
              };
            }),
          },
          totalSubscriptionCost: {
            value: subscriptionCostValue,
            growth: subscriptionCostGrowth,
            timeline: dateWiseSubscription.map((dateWiseOrder) => {
              return {
                first: dateWiseOrder.date,
                second: `$${dateWiseOrder.orders.reduce(
                  (total, order) => total + (order?.amount || 0),
                  0
                )} `,
                details: dateWiseOrder.orders.map((order) => ({
                  first: `${order.tag} paid by ${
                    order.creator?.role || "N/A"
                  } at ${formatTime(order.createdAt, "hh:mma")} `,
                  second: `$${order.amount} `,
                })),
              };
            }),
          },
        };

        function getDatesBetween(startDate, endDate) {
          const dates = [];
          let current = moment(startDate).startOf("day");
          const end = moment(endDate).endOf("day");

          while (current <= end) {
            dates.push(current.format("DD")); // format as needed
            current = current.add(1, "days");
          }
          return dates;
        }

        function getChartSeriesData(dates, dataList, key) {
          const dataMap = [];
          dataList.forEach((entry) => {
            const dateStr = moment(entry.date, "DD MMM YYYY").format("DD");
            let totalAmount = 0;
            entry.orders.forEach((order) => {
              totalAmount += order[key] || 0;
            });
            dataMap[dateStr] = (dataMap[dateStr] || 0) + totalAmount;
          });
          // Build final chart data array aligned with x-axis dates
          const chartData = dates.map((date) => dataMap[date] || 0);
          return chartData;
        }

        const categories = getDatesBetween(
          this.originalStart,
          this.originalEnd
        );

        const dateWiseReceivableChart = getChartSeriesData(
          categories,
          dateWiseReceivedAmountOrders,
          "receivedAmount"
        );
        const dateWiseGrossProfitChart = getChartSeriesData(
          categories,
          dateWiseReceivedAmountOrders,
          "receivedAmount"
        );
        // const dateWiseNetProfitChart = getChartSeriesData(categories, dateWiseNetProfit, "receivedAmount")
        const dateWiseCollectionChart = getChartSeriesData(
          categories,
          dateWiseUnpaidCollectionOrders,
          "unpaidCollection"
        );
        const dateWisePaidCollectionChart = getChartSeriesData(
          categories,
          dateWisePaidCollectionOrders,
          "paidCollection"
        );
        const dateWisedriverChart = getChartSeriesData(
          categories,
          dateWisedriver,
          "amount"
        );
        const dateWiseSubscriptionChart = getChartSeriesData(
          categories,
          dateWiseSubscription,
          "amount"
        );
        const dateWisepurchasedCostChart = getChartSeriesData(
          categories,
          dateWisePurchased,
          "stockCost"
        );
        // const dateWisePurchasedQuantityChart = getChartSeriesData(categories, dateWisePurchased, "addStock")
        const dateWiseSoldCostChart = getChartSeriesData(
          categories,
          dateWiseSold,
          "receivedAmount"
        );
        // const dateWisesoldQuantityChart = getChartSeriesData(categories, dateWiseSold, "orderQuantity")

        const dateWiseExpensesChart = getChartSeriesData(
          categories,
          dateWiseTotalExpenses,
          "stockCost"
        );

        this.financechart1options.xaxis.categories = categories;
        this.financechart1options.series = [
          {
            name: "Gross Profit",
            data: dateWiseGrossProfitChart,
          },
          {
            name: "Total Receivable",
            data: dateWiseReceivableChart,
          },
          {
            name: "Total Expenses",
            data: dateWiseExpensesChart,
          },
          // {
          //   name: 'Net Profit',
          //   data: dateWiseNetProfitChart,
          // },
          {
            name: "Purchased Inventory Cost",
            data: dateWisepurchasedCostChart,
          },
          {
            name: "Inventory Sold Amount",
            data: dateWiseSoldCostChart,
          },
          {
            name: "Total Unpaid Collection",
            data: dateWiseCollectionChart,
          },
          {
            name: "Total Paid Collection",
            data: dateWisePaidCollectionChart,
          },
          {
            name: "Driver Cost",
            data: dateWisedriverChart,
          },
          {
            name: "Dispatcher Cost",
            data: dateWisedriverChart,
          },
          {
            name: "Subscription Cost",
            data: dateWiseSubscriptionChart,
          },
          // {
          //   name: 'Purchased Inventory Quantity',
          //   data: dateWisePurchasedQuantityChart,
          // },
          // {
          //   name: 'Inventory Sold Quantity',
          //   data: dateWisesoldQuantityChart,
          // },
        ];

        this.financechart1 = new ApexCharts(
          document.querySelector("#financechart1"),
          this.financechart1options
        );
        this.financechart1.render();
      } catch (error) {
        console.error("Failed to fetch finance chart data:", error);
      }
      // }
    },
  },
};
</script>
