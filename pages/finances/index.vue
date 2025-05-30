<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <datepicker-component @update="afterUpdateDate" />
        </div>
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3 badge-blue-1 border-light-2">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-blue-1 mb-2">
                Total Receivable
              </p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Received Amount', state.totalReceivable.value, state.totalReceivable.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state.totalReceivable.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalReceivable?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state.totalReceivable.growth }}%</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Total Expenses', state.totalExpenses.value, state.totalExpenses.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state.totalExpenses?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalExpenses?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state?.totalExpenses.growth }}%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Gross Profit</p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Gross Profit', state.totalGrossProfit.value, state.totalGrossProfit.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state.totalGrossProfit?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalGrossProfit?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state?.totalGrossProfit.growth }}%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Net Profit</p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Net Profit', state.totalNetProfit.value, state.totalNetProfit.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state.totalNetProfit?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalNetProfit?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state?.totalNetProfit.growth }}%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Purchased Inventory Cost
              </p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Added Product (Purchased Inventory Cost)', state.totalPICost.value, state.totalPICost.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state?.totalPICost.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ state?.totalPICost?.growth }}%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Purchased Inventory Quantity
              </p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Added Product (Purchased Inventory Quantity)', state.totalPIQuantity.value, state.totalPIQuantity.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">{{ state?.totalPIQuantity?.value || 0 }}kg</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalPIQuantity?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state?.totalPIQuantity?.growth }}%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Inventory Sold Amount
              </p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Sold Amount', state.totalInvSoldAmount.value, state.totalInvSoldAmount.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state?.totalInvSoldAmount?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalInvSoldAmount?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state?.totalInvSoldAmount?.growth || 0 }}%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">
                Inventory Sold Quantity
              </p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Sold Quantity', state.totalInvSoldQuantity.value, state.totalInvSoldQuantity.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">{{ state?.totalInvSoldQuantity?.value || 0 }}kg</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalInvSoldQuantity?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state?.totalInvSoldQuantity?.growth || 0 }}%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-2">Total Collection</p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Total Collection', state.totalCollection.value, state.totalCollection.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ state?.totalCollection?.value || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalCollection?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state?.totalCollection?.growth || 0 }}%</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Driver Cost', state.totalDriverCost.value, state.totalDriverCost.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">
              <p class="title-1">${{ state?.totalDriverCost?.value || 0 }}</p>
              </p>
            </div>
            <div class="col-6 text-end">
              <p
                :class="`card-header-text-2 ${state?.totalDriverCost?.growth?.startsWith('-') ? 'text-red-1' : 'text-green-1'}`">
                {{ state?.totalDriverCost?.growth || 0 }}%</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#dc2-timeline">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">$50.2K</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">+22%</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#sc-timeline">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">$50.2K</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">+22%</p>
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
    <Timeline2 ref="timelineRef" :title="timelineTitle" :state="timelineState" :items="timelineItems" />

  </div>
</template>

<!-- <script>
export default {
  layout: 'dashboard',
  beforeCreate() {
    this.$store.commit('page/updateTitle', 'Finances');
  },
  data() {
    return {
      financechart1options: {
        series: [
          {
            name: 'Total Receivable',
            data: [
              28, 19, 33, 36, 32, 45, 29, 34, 30, 40, 25, 31, 38, 24, 26, 37,
              29, 35, 39, 32, 36, 27, 41, 28, 33, 29, 42, 30, 34, 32,
            ],
          },
          {
            name: 'Total Expenses',
            data: [
              12, 15, 17, 13, 19, 11, 18, 16, 14, 10, 21, 13, 17, 14, 19, 12,
              11, 15, 13, 16, 20, 18, 12, 14, 11, 15, 14, 18, 12, 16,
            ],
          },
          {
            name: 'Gross Profit',
            data: [
              20, 21, 24, 25, 22, 23, 27, 28, 24, 26, 30, 22, 29, 23, 25, 28,
              20, 24, 27, 29, 22, 30, 23, 21, 26, 29, 28, 22, 24, 27,
            ],
          },
          {
            name: 'Net Profit',
            data: [
              10, 12, 14, 13, 15, 18, 11, 13, 17, 16, 15, 14, 18, 12, 16, 17,
              11, 19, 12, 14, 15, 13, 17, 16, 14, 15, 19, 12, 14, 16,
            ],
          },
          {
            name: 'Purchased Inventory Cost',
            data: [
              20, 18, 22, 23, 21, 24, 25, 27, 26, 28, 30, 29, 25, 27, 24, 28,
              26, 25, 30, 24, 28, 29, 27, 21, 26, 25, 23, 27, 22, 24,
            ],
          },
          {
            name: 'Driver Cost',
            data: [
              15, 12, 16, 18, 14, 17, 13, 19, 11, 16, 12, 15, 14, 18, 12, 13,
              19, 11, 17, 16, 12, 18, 15, 14, 17, 13, 19, 15, 11, 16,
            ],
          },
          {
            name: 'Dispatcher Cost',
            data: [
              22, 23, 25, 24, 27, 30, 26, 28, 27, 23, 22, 26, 29, 24, 27, 28,
              26, 30, 25, 27, 29, 24, 23, 30, 22, 28, 29, 25, 27, 30,
            ],
          },
          {
            name: 'Subscription Cost',
            data: [
              10, 12, 15, 13, 17, 11, 18, 14, 19, 10, 16, 11, 13, 19, 15, 12,
              14, 13, 10, 11, 14, 15, 18, 13, 16, 10, 17, 19, 12, 11,
            ],
          },
          {
            name: 'Total Collection',
            data: [
              30, 28, 31, 33, 29, 35, 27, 32, 30, 33, 29, 36, 28, 30, 27, 33,
              34, 28, 32, 29, 36, 27, 35, 30, 34, 29, 33, 28, 32, 31,
            ],
          },
          {
            name: 'Inventory Sold Amount',
            data: [
              22, 24, 28, 29, 26, 25, 23, 30, 27, 28, 24, 26, 27, 25, 29, 22,
              30, 28, 24, 25, 29, 30, 28, 27, 25, 22, 30, 29, 24, 27,
            ],
          },
          {
            name: 'Purchased Inventory Quantity',
            data: [
              15, 16, 12, 18, 19, 13, 14, 17, 16, 18, 12, 15, 13, 19, 17, 16,
              14, 15, 12, 19, 16, 17, 18, 15, 14, 16, 13, 17, 19, 18,
            ],
          },
          {
            name: 'Inventory Sold Quantity',
            data: [
              10, 11, 14, 12, 15, 17, 13, 18, 14, 16, 19, 11, 15, 14, 18, 12,
              13, 19, 15, 17, 12, 10, 11, 14, 16, 15, 18, 13, 19, 11,
            ],
          },
        ],
        chart: {
          height: 500,
          type: 'line',
          zoom: { enabled: true },
          toolbar: { show: false },
          animations: { enabled: false },
        },
        colors: [
          '#0066FF',
          '#F47820',
          '#4CAF50',
          '#006838',
          '#F9C06C',
          '#4FB2F9',
          '#FE5C73',
          '#16DBAA',
          '#FFC107',
          '#8C9018',
          '#B78876',
          '#EB001B',
        ],
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 3, lineCap: 'round' },
        markers: { size: 5 },
        xaxis: {
          categories: [
            1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
            20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
          ],
        },
        legend: {
          position: 'top',
          horizontalAlign: 'center',
          markers: { size: 9, shape: 'square' },
          itemMargin: { horizontal: 10, vertical: 5 },
          fontFamily: 'Montserrat, serif',
          fontSize: '15px',
          fontWeight: 500,
          labels: { colors: '#3F4753' },
        },
      },
    };
  },
  mounted() {
    if (process.client) {
      // Ensure this runs only on the client side
      const ApexCharts = require('apexcharts');
      const financechart1 = new ApexCharts(
        document.querySelector('#financechart1'),
        this.financechart1options
      );
      financechart1.render();
    }
  },
};
</script> -->

<script>
import { ref } from 'vue';
import Timeline2 from '~/components/Timeline2.vue';
import { calculateGrowth, deliveredStatuses, filterByStatuse, groupArrayByDate } from '~/utils/utils';

export default {
  components: { Timeline2 },
  setup() {
    const timelineRef = ref(null)
    const timelineTitle = ref('')
    const timelineState = ref('')
    const timelineItems = ref([])

    function openTimeline(title, stateValue, items) {
      timelineTitle.value = title
      timelineState.value = `$${stateValue}`
      timelineItems.value = items

      if (timelineRef.value?.openDrawer) {
        timelineRef.value.openDrawer()
      } else {
        console.warn('timelineRef or openDrawer method not found')
      }
    }
    return {
      timelineRef,
      timelineTitle,
      timelineState,
      timelineItems,
      openTimeline,
    }
  },
  layout: 'dashboard',
  data() {
    return {
      state: {
        totalReceivable: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalExpenses: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalGrossProfit: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalNetProfit: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalPICost: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalPIQuantity: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalInvSoldAmount: {
          value: 0,
          growth: ""
        },
        totalInvSoldQuantity: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalCollection: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalDriverCost: {
          value: 0,
          growth: "",
          timeline: []
        },

      },
      orderlist: [],
      paymentsList: [],
      inventorieslist: [],
      orderAllList: [],
      paymentsAllList: [],
      inventoriesAllList: [],
      allList: [],
      // start: `${start.getFullYear()}-${(start.getMonth() + 1)
      //   .toString()
      //   .padStart(2, '0')}-${start.getDate().toString().padStart(2, '0')}`,

      // end: `${end.getFullYear()}-${(end.getMonth() + 1)
      //   .toString()
      //   .padStart(2, '0')}-${end.getDate().toString().padStart(2, '0')}`,
      financechart1: null,
      financechart1options: {
        series: [
          {
            name: 'Total Receivable',
            data: [
              28, 19, 33, 36, 32, 45, 29, 34, 30, 40, 25, 31, 38, 24, 26, 37,
              29, 35, 39, 32, 36, 27, 41, 28, 33, 29, 42, 30, 34, 32,
            ],
          },
          {
            name: 'Total Expenses',
            data: [
              12, 15, 17, 13, 19, 11, 18, 16, 14, 10, 21, 13, 17, 14, 19, 12,
              11, 15, 13, 16, 20, 18, 12, 14, 11, 15, 14, 18, 12, 16,
            ],
          },
          {
            name: 'Gross Profit',
            data: [
              20, 21, 24, 25, 22, 23, 27, 28, 24, 26, 30, 22, 29, 23, 25, 28,
              20, 24, 27, 29, 22, 30, 23, 21, 26, 29, 28, 22, 24, 27,
            ],
          },
          {
            name: 'Net Profit',
            data: [
              10, 12, 14, 13, 15, 18, 11, 13, 17, 16, 15, 14, 18, 12, 16, 17,
              11, 19, 12, 14, 15, 13, 17, 16, 14, 15, 19, 12, 14, 16,
            ],
          },
          {
            name: 'Purchased Inventory Cost',
            data: [
              20, 18, 22, 23, 21, 24, 25, 27, 26, 28, 30, 29, 25, 27, 24, 28,
              26, 25, 30, 24, 28, 29, 27, 21, 26, 25, 23, 27, 22, 24,
            ],
          },
          {
            name: 'Driver Cost',
            data: [
              15, 12, 16, 18, 14, 17, 13, 19, 11, 16, 12, 15, 14, 18, 12, 13,
              19, 11, 17, 16, 12, 18, 15, 14, 17, 13, 19, 15, 11, 16,
            ],
          },
          {
            name: 'Dispatcher Cost',
            data: [
              22, 23, 25, 24, 27, 30, 26, 28, 27, 23, 22, 26, 29, 24, 27, 28,
              26, 30, 25, 27, 29, 24, 23, 30, 22, 28, 29, 25, 27, 30,
            ],
          },
          {
            name: 'Subscription Cost',
            data: [
              10, 12, 15, 13, 17, 11, 18, 14, 19, 10, 16, 11, 13, 19, 15, 12,
              14, 13, 10, 11, 14, 15, 18, 13, 16, 10, 17, 19, 12, 11,
            ],
          },
          {
            name: 'Total Collection',
            data: [
              30, 28, 31, 33, 29, 35, 27, 32, 30, 33, 29, 36, 28, 30, 27, 33,
              34, 28, 32, 29, 36, 27, 35, 30, 34, 29, 33, 28, 32, 31,
            ],
          },
          {
            name: 'Inventory Sold Amount',
            data: [
              22, 24, 28, 29, 26, 25, 23, 30, 27, 28, 24, 26, 27, 25, 29, 22,
              30, 28, 24, 25, 29, 30, 28, 27, 25, 22, 30, 29, 24, 27,
            ],
          },
          {
            name: 'Purchased Inventory Quantity',
            data: [
              15, 16, 12, 18, 19, 13, 14, 17, 16, 18, 12, 15, 13, 19, 17, 16,
              14, 15, 12, 19, 16, 17, 18, 15, 14, 16, 13, 17, 19, 18,
            ],
          },
          {
            name: 'Inventory Sold Quantity',
            data: [
              10, 11, 14, 12, 15, 17, 13, 18, 14, 16, 19, 11, 15, 14, 18, 12,
              13, 19, 15, 17, 12, 10, 11, 14, 16, 15, 18, 13, 19, 60,
            ],
          },
        ], // empty initially
        chart: {
          height: 500,
          type: 'line',
          zoom: { enabled: true },
          toolbar: { show: false },
          animations: { enabled: false },
        },
        colors: [
          '#0066FF', '#F47820', '#4CAF50', '#006838', '#F9C06C',
          '#4FB2F9', '#FE5C73', '#16DBAA', '#FFC107', '#8C9018',
          '#B78876', '#EB001B',
        ],
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 3, lineCap: 'round' },
        markers: { size: 5 },
        xaxis: {
          categories: [
            1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
            20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
          ],
        },
        legend: {
          position: 'top',
          horizontalAlign: 'center',
          markers: { size: 9, shape: 'square' },
          itemMargin: { horizontal: 10, vertical: 5 },
          fontFamily: 'Montserrat, serif',
          fontSize: '15px',
          fontWeight: 500,
          labels: { colors: '#3F4753' },
        },
      }
    };
  },
  beforeCreate() {
    this.$store.commit('page/updateTitle', 'Finances');
  },
  methods: {
    // Define the afterUpdateDate method to capture the selected date
    // afterUpdateDate: async function (selectedDate) {
    //   console.log('Selected date:', selectedDate, selectedDate?.flag);

    //   // Assuming selectedDate is a string or Date object, format it accordingly.
    //   // const formattedDate = new Date(selectedDate); // convert to Date object if needed
    //   // console.log(formattedDate)
    //   // Assuming you want to create a start and end date for the selected date:
    //   const start = new Date(selectedDate.start);
    //   const end = new Date(selectedDate.end);
    //   const flag = selectedDate?.flag || "";
    //   // Set the start and end dates
    //   start.setHours(0, 0, 0, 0); // Set start time to midnight (00:00)
    //   end.setHours(23, 59, 59, 999); // Set end time to 23:59:59 (last moment of the day)

    //   // Format the dates into YYYY-MM-DD format
    //   this.start = this.formatDate(start);
    //   this.end = this.formatDate(end);
    //   // You can now use startDate and endDate in your component or send them to the backend
    //   if (process.client) {
    //     const ApexCharts = require('apexcharts');
    //     try {
    //       const { data } = await this.$axios.get(`/api/v1/finances?start=${this.start}&end=${this.end}&flag=${flag}`,);
    //       this.finance = data?.data
    //       this.financechart1options.series = this.financechart1options.series;
    //       this.financechart1options.xaxis.categories = this.financechart1options.xaxis.categories

    //       this.financechart1 = new ApexCharts(
    //         document.querySelector('#financechart1'),
    //         this.financechart1options
    //       );
    //       this.financechart1.render();
    //     } catch (error) {
    //       console.error('Failed to fetch finance chart data:', error);
    //     }
    //   }
    // },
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
      if (process.client) {
        const ApexCharts = require('apexcharts');
        try {
          const { data } = await this.$axios.get(
            `/api/v1/finances?&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
          );

          this.orderAllList = data?.data.orderdocs || []
          this.inventoriesAllList = data?.data.Inventorydocs || []
          this.paymentsAllList = data?.data.Paymentdocs || []
          // Filter to show only orders within original selected range
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          originalStart.setHours(0, 0, 0, 0);
          originalEnd.setHours(23, 59, 59, 999);

          this.orderlist = this.orderAllList.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          });
          this.inventorieslist = this.inventoriesAllList.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          });
          this.paymentsList = this.paymentsAllList.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          });
          // Filter data for the previous same-sized range
          const previousStart = new Date(originalStart);
          previousStart.setDate(originalStart.getDate() - (originalEnd - originalStart) / (1000 * 60 * 60 * 24));

          const previousEnd = new Date(originalStart);
          previousEnd.setDate(originalStart.getDate() - 1);
          previousStart.setHours(0, 0, 0, 0);
          previousEnd.setHours(23, 59, 59, 999);
          const previousPeriodOrders = this.orderAllList.filter(order => {
            const createdAt = new Date(order.createdAt);

            return createdAt >= previousStart && createdAt <= previousEnd;
          });
          const previousPeriodPayments = this.paymentsAllList.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= previousStart && createdAt <= previousEnd;
          });
          const previousPeriodInventories = this.inventoriesAllList.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= previousStart && createdAt <= previousEnd;
          });

          // --- Stats ---  
          const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);

          const Inventory = this.inventorieslist;
          const Payments = this.paymentsList;
          const orders = this.orderlist
          const Receivable = filterByStatuse(deliveredStatuses, orders);
          const Collection = filterByStatuse(deliveredStatuses, orders);
          const DriverCost = this.paymentsList.filter(p => p.tag === 'DRIVER');
          const totalReceivable = sumByKey('receivedAmount', Receivable);
          const totalCollection = sumByKey('unpaidCollection', Collection);
          const totalInventoryCost = sumByKey('stockCost', Inventory);
          const totalPaymentCost = sumByKey('amount', Payments);
          const totalDriverCost = sumByKey('amount', DriverCost);
          const purchasedCostValue = sumByKey('stockCost', Inventory);
          const purchasedQuantityValue = sumByKey('addStock', Inventory);
          const soldCostValue = sumByKey('receivedAmount', this.orderlist);
          const soldQuantityValue = sumByKey('orderQuantity', this.orderlist);

          // PREVIOUS PERIOD
          const prevReceivableList = filterByStatuse(deliveredStatuses, previousPeriodOrders);
          const prevCollectionList = filterByStatuse(deliveredStatuses, previousPeriodOrders);

          const prevReceivable = sumByKey('receivedAmount', prevReceivableList);
          const prevCollection = sumByKey('unpaidCollection', prevCollectionList);
          const prevInventoryCost = sumByKey('stockCost', previousPeriodInventories);
          const prevPaymentCost = sumByKey('amount', previousPeriodPayments);
          const prevDriverCost = previousPeriodPayments
            .filter(p => p.tag === 'DRIVER')
            .reduce((sum, p) => sum + (p.amount || 0), 0);

          const purchasedCostValuePre = sumByKey('stockCost', previousPeriodInventories);
          const purchasedQuantityValuePre = sumByKey('addStock', previousPeriodInventories);
          const soldCostValuePre = sumByKey('receivedAmount', previousPeriodOrders);
          const soldQuantityValuePre = sumByKey('orderQuantity', previousPeriodOrders);

          // Revenue / Profit
          const totalRevenue = totalReceivable;
          const grossProfit = totalRevenue;
          const totalExpenses = totalInventoryCost + totalPaymentCost;
          const netProfit = grossProfit - totalExpenses;

          const prevRevenue = prevReceivable;
          const prevGrossProfit = prevRevenue;
          const prevTotalExpenses = prevInventoryCost + prevPaymentCost;
          const prevNetProfit = prevGrossProfit - prevTotalExpenses;

          const dateWiseReceivable = groupArrayByDate(this.orderlist);
          const dateWiseCollection = groupArrayByDate(this.orderlist);
          const dateWiseExpenses = groupArrayByDate([...Payments, ...Inventory]);
          const updatedPayments = Payments.map(item => ({
            ...item,
            stockCost: item.amount, // Rename 'amount' to 'addStock'
            amount: undefined       // Optional: remove the original 'amount' key
          }));
          const dateWiseTotalExpenses = groupArrayByDate([...updatedPayments, ...Inventory]);
          const dateWisedriver = groupArrayByDate(DriverCost);
          const dateWisePurchased = groupArrayByDate(Inventory);
          const dateWiseSold = groupArrayByDate(this.orderlist);
          const dateWiseNetProfit = groupArrayByDate([...this.orderlist, ...Payments, ...Inventory]);
          console.log(dateWiseNetProfit)
          const receivableGrowth = calculateGrowth(totalReceivable, prevReceivable);
          const CollectionGrowth = calculateGrowth(totalCollection, prevCollection);
          const expensesGrowth = calculateGrowth(totalExpenses, prevTotalExpenses);
          const grossProfitGrowth = calculateGrowth(grossProfit, prevGrossProfit);
          const netProfitGrowth = calculateGrowth(netProfit, prevNetProfit);

          const purchasedCostGrowth = calculateGrowth(totalInventoryCost, purchasedCostValuePre);
          const purchasedQuantityGrowth = calculateGrowth(purchasedQuantityValue, purchasedQuantityValuePre);
          const soldCostGrowth = calculateGrowth(soldCostValue, soldCostValuePre);
          const soldQuantityGrowth = calculateGrowth(soldQuantityValue, soldQuantityValuePre);
          const driverCostGrowth = calculateGrowth(totalDriverCost, prevDriverCost);

          this.state = {
            totalReceivable: {
              value: totalReceivable,
              growth: receivableGrowth,
              timeline: dateWiseReceivable.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date, second: `$${dateWiseOrder.orders.reduce((total, order) => total + order.receivedAmount, 0)}`,
                  details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`, second: `$${order.receivedAmount}` } })
                }
              }
              )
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
                    const name = order?.product?.name || order?.customer?.fullName || 'N/A';
                    const amount = order.amount ?? order.stockCost ?? 0;

                    return {
                      first: `${name} - at ${moment(order.createdAt).format("hh:mma")} by ${order.creator?.fullName || 'Unknown'}`,
                      second: `$${amount}`
                    };
                  })
                };

              })
            },
            totalPICost: {
              value: purchasedCostValue,
              growth: purchasedCostGrowth,
              timeline: dateWisePurchased.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `$${dateWiseOrder.orders.reduce((sum, order) => sum + (order.stockCost || 0), 0)} (qty: ${dateWiseOrder.orders.reduce((sum, order) => sum + (order.addStock || 0), 0)} kg)`,
                  details: dateWiseOrder.orders.map((order) => {
                    return {
                      first: ` ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")} by ${order.creator.fullName} `, second: `$${order.stockCost || 0
                        } (qty: $${order.addStock || 0} kg)`
                    }
                  })
                }
              })

            },
            totalGrossProfit: {
              value: grossProfit,
              growth: grossProfitGrowth,
              timeline: dateWiseReceivable.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `$${dateWiseOrder.orders.reduce((sum, order) => {
                    const revenue = order.receivedAmount || 0;
                    return sum + revenue;
                  }, 0)}`,
                  details: dateWiseOrder.orders.map((order) => {
                    return {
                      first: ` ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")} by ${order.creator.fullName} `, second: `$${order.receivedAmount || 0
                        }`
                    }
                  })
                }
              })

            },

            totalNetProfit: {
              value: netProfit,
              growth: netProfitGrowth,
              timeline: dateWiseNetProfit.map((dateWiseOrder) => {
                const expenses = dateWiseOrder.orders.reduce((sum, order) => sum + (order.amount ?? order.stockCost ?? 0), 0);
                return {
                  first: dateWiseOrder.date,
                  second: `$${dateWiseOrder.orders.reduce((sum, order) => {
                    const revenue = order.receivedAmount || 0;
                    return sum + revenue;
                  }, 0) - expenses}`,
                  details: dateWiseOrder.orders.map((order) => {
                    let first = "Gross Profit"
                    let second = 0
                    if (order.amount) return { first: "Salary Expense", second: "-" + order.amount || 0 }
                    else if (order.stockCost) return { first: "Inventory Expense", second: "-" + order.stockCost || 0 }
                    else return { first: "Gross Profit", second: order.receivedAmount || 0 }
                  })
                }
              })

            },

            totalPIQuantity: {
              value: purchasedQuantityValue,
              growth: purchasedQuantityGrowth,
              timeline: dateWisePurchased.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `${dateWiseOrder.orders.reduce((sum, order) => sum + (order.addStock || 0), 0)} kg(cost: $${dateWiseOrder.orders.reduce((sum, order) => sum + (order.stockCost || 0), 0).toLocaleString()})`,
                  details: dateWiseOrder.orders.map((order) => {
                    return {
                      first: ` ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")} by ${order.creator.fullName} `, second: `${order.addStock || 0
                        } kg(cost: $${order.stockCost || 0})`
                    }
                  })
                }
              })
            },
            totalInvSoldAmount: {
              value: soldCostValue,
              growth: soldCostGrowth,
              timeline: dateWiseSold.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `$${dateWiseOrder.orders.reduce((total, order) => total + order.receivedAmount, 0)} (qty: ${dateWiseOrder.orders.reduce((total, order) => total + order.orderQuantity, 0)
                    }kg)`,
                  details: dateWiseOrder.orders.map((order) => {
                    return {
                      first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName} `, second: `$${order.receivedAmount} (qty: ${order.orderQuantity
                        }kg)`
                    }
                  })
                }
              }
              )
            },
            totalInvSoldQuantity: {
              value: soldQuantityValue,
              growth: soldQuantityGrowth,

              timeline: dateWiseSold.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date, second: `${dateWiseOrder.orders.reduce((total, order) => total + order.orderQuantity, 0)} kg(cost: $${dateWiseOrder.orders.reduce((total, order) => total + order.receivedAmount, 0)})`,
                  details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName} `, second: `${order.orderQuantity} kg(cost: $${order.receivedAmount})` } })
                }
              }
              )
            },
            totalCollection: {
              value: totalCollection,
              growth: CollectionGrowth,
              timeline: dateWiseCollection.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date,
                  second: `$${dateWiseOrder.orders.reduce((total, order) => total + order.unpaidCollection, 0)} `,
                  details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName} `, second: `$${order.unpaidCollection} ` } })
                }
              })

            },
            totalDriverCost: {
              value: totalDriverCost,
              growth: driverCostGrowth,
              timeline: dateWisedriver.map((dateWiseOrder) => {
                return {
                  first: dateWiseOrder.date, // e.g., "12 Dec 2023"
                  second: `$${dateWiseOrder.orders.reduce((total, order) => total + (order?.amount || 0), 0)} `,
                  details: dateWiseOrder.orders.map((order) => ({
                    first: `${order.customer.fullName} - ${order.customer.totalHours}hrs paid by ${order.creator?.role || 'N/A'} at ${moment(order.createdAt).format("hh:mma")} `,
                    second: `$${order.amount} `
                  }))
                };
              }

              )
            },

          }
          function getDatesBetween(startDate, endDate) {
            const dates = []
            let current = moment(startDate).startOf('day')
            const end = moment(endDate).endOf('day')

            while (current <= end) {
              dates.push(current.format('DD')) // format as needed
              current = current.add(1, 'days')
            }
            return dates
          }
          function getChartSeriesData(dates, dataList, key) {
            const dataMap = []
            dataList.forEach(entry => {
              const dateStr = moment(entry.date, 'DD MMM YYYY').format('DD')
              let totalAmount = 0
              entry.orders.forEach(order => {
                totalAmount += order[key]
              })
              dataMap[dateStr] = (dataMap[dateStr] || 0) + totalAmount
            })
            // Build final chart data array aligned with x-axis dates
            const chartData = dates.map(date => dataMap[date] || 0)
            return chartData
          }
          const categories = getDatesBetween(this.originalStart, this.originalEnd)

          const dateWiseReceivableCahrt = getChartSeriesData(categories, dateWiseReceivable, "receivedAmount")
          const dateWiseGrossProfitCahrt = getChartSeriesData(categories, dateWiseReceivable, "receivedAmount")
          const dateWiseCollectionCahrt = getChartSeriesData(categories, dateWiseCollection, "unpaidCollection")
          const dateWisedriverCahrt = getChartSeriesData(categories, dateWisedriver, "amount")
          const dateWisepurchasedCostCahrt = getChartSeriesData(categories, dateWisePurchased, "stockCost")
          const dateWisePurchasedQuantityCahrt = getChartSeriesData(categories, dateWisePurchased, "addStock")
          const dateWiseSoldCostChart = getChartSeriesData(categories, dateWiseSold, "receivedAmount")
          const dateWisesoldQuantityChart = getChartSeriesData(categories, dateWiseSold, "orderQuantity")

          const dateWiseExpensesCahrt = getChartSeriesData(categories, dateWiseTotalExpenses, "stockCost")


          this.financechart1options.xaxis.categories = categories
          // this.financechart1options.series = [
          //   {
          //     name: 'Total Expenses',
          //     data: dataSeries
          //   }
          // ]
          // console.log("dateWiseExpenses", dateWiseExpenses)
          // this.financechart1options.xaxis.categories = getDatesBetween(this.originalStart, this.originalEnd)
          this.financechart1options.series = [
            {
              name: 'Total Receivable',
              data: dateWiseReceivableCahrt,
            },
            {
              name: 'Total Expenses',
              data: dateWiseExpensesCahrt
            },
            {
              name: 'Gross Profit',
              data: dateWiseGrossProfitCahrt,
            },
            {
              name: 'Net Profit',
              data: dateWiseExpensesCahrt,
            },
            {
              name: 'Purchased Inventory Cost',
              data: dateWisepurchasedCostCahrt,
            },
            {
              name: 'Driver Cost',
              data: dateWisedriverCahrt,
            },
            // {
            //   name: 'Dispatcher Cost',
            //   data: "",
            // },
            // {
            //   name: 'Subscription Cost',
            //   data: "",
            // },
            {
              name: 'Total Collection',
              data: dateWiseCollectionCahrt,
            },
            {
              name: 'Inventory Sold Amount',
              data: dateWiseSoldCostChart,
            },
            {
              name: 'Purchased Inventory Quantity',
              data: dateWisePurchasedQuantityCahrt,
            },
            {
              name: 'Inventory Sold Quantity',
              data: dateWisesoldQuantityChart,
            },

          ]
          // this.financechart1options.series = this.financechart1options.series;
          // this.financechart1options.xaxis.categories = this.financechart1options.xaxis.categories;

          this.financechart1 = new ApexCharts(
            document.querySelector('#financechart1'),
            this.financechart1options
          );
          this.financechart1.render();

        } catch (error) {
          console.error('Failed to fetch finance chart data:', error);
        }
      }
    }
  },
};
</script>