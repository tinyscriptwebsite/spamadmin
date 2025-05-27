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
                @click="openTimeline('Received Amount', state.receivedAmount.value, state.receivedAmount.timeline)">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ finance?.currentData?.receiveAmount || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ finance?.growth?.receiveAmount || 0 }}</p>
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
              <p class="title-1">${{ finance?.currentData?.totalExpenses || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ finance?.growth?.totalExpenses || 0 }}</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#gp-timeline">View</a>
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
              <p class="card-header-text-1 text-dark mb-2">Net Profit</p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#np-timeline">View</a>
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
              <p class="card-header-text-1 text-dark mb-2">
                Purchased Inventory Cost
              </p>
            </div>
            <div class="col-3 text-end">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#ic-timeline">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ finance?.currentData?.totalStockCost || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ finance?.growth?.totalStockCost || 0 }}</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#pq-timeline">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">{{ finance?.currentData?.purchasedQuantity || 0 }}kg</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ finance?.growth?.purchasedQuantity || 0 }}</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#sa-timeline">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ finance?.currentData?.soldAmount || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ finance?.growth?.soldAmount || 0 }}</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#sq-timeline">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">{{ finance?.currentData?.soldQuantity || 0 }}kg</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ finance?.growth?.soldQuantity || 0 }}</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#tc-timeline">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">${{ finance?.currentData?.totalCollection || 0 }}</p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ finance?.growth?.totalCollection || 0 }}</p>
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
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#dc-timeline">View</a>
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p class="title-1">
              <p class="title-1">${{ finance?.currentData?.driverCost || 0 }}</p>
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="card-header-text-2 text-green-1">{{ finance?.growth?.driverCost || 0 }}</p>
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
    <!-- <Timeline2 ref="timelineRef" title="Received Amount" :state="`$${state.receivedAmount.value}`"
      :items="state.receivedAmount.timeline" /> -->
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
import { groupArrayByDate } from '~/utils/utils';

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
    // Get current date
    const today = new Date();

    // First day of current month
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    // Last day of current month
    const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    return {
      state: {
        delivered: "",
        pending: "",
        inProgress: "",
        cancle: "",
        receivedAmount: {
          value: 0,
          timeline: [],
        },
        totalExpenses: {
          value: 0,
          timeline: [],
        },

      },
      list: [],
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
              13, 19, 15, 17, 12, 10, 11, 14, 16, 15, 18, 13, 19, 11,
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
      },
      finance: null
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
          this.finance = data?.data || [];
          this.list = data?.data?.currentData?.reciveAmountDetails
          const dateWiseFinance = groupArrayByDate(this.list);

          const totalReceived = this.list.reduce(
            (total, item) => total + (item.receivedAmount || 0),
            0
          );

          const receivedTimeline = dateWiseFinance.map((entry) => {
            return {
              first: entry.date,
              second: `$${entry.orders.reduce((sum, item) => sum + (item.receivedAmount || 0), 0)}`,
              details: entry.orders.map((order) => { return { first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`, second: `$${order.receivedAmount}` } })
            };
          });

          this.state.receivedAmount = {
            value: totalReceived,
            timeline: receivedTimeline
          };

          const expenseTimeline = dateWiseFinance.map(dayEntry => {
            const { date, orders } = dayEntry;

            // Flatten all inventories from all orders for that day
            const allInventories = orders.flatMap(order =>
              (order.inventories || []).map(inventory => ({
                stockCost: inventory.stockCost || 0,
                addedBy: order.creatorName || 'Unknown',   // Use order creator or some suitable property
                role: order.creatorRole || 'Unknown',
                product: inventory.product || '',
                createdAt: inventory.createdAt || ''
              }))
            );

            // Flatten all payments from all orders for that day
            const allPayments = orders.flatMap(order =>
              (order.payments || []).map(payment => ({
                amount: payment.amount || 0,
                tag: payment.tag || '',
                createdAt: payment.createdAt || '',
                role: order.creatorRole,
                description: payment.description || '',
                // You can enrich more from order.driver or payment.creator if needed
                driverName: order.driver?.fullName || 'Unknown',
              }))
            );

            // Format details for inventories
            const inventoryDetails = allInventories.map(inv => ({
              first: `Inventory added by ${inv.role}`,
              second: `$${inv.stockCost}`
            }));

            // Format details for payments
            const paymentDetails = allPayments.map(pay => ({

              first: `${pay.driverName} - Salary paid by ${pay.role}`,
              second: `$${pay.amount}`
            }));

            // Combine both details
            const combinedDetails = [...paymentDetails, ...inventoryDetails];

            // Calculate total expense for the day
            const totalOfDay = combinedDetails.reduce((sum, item) => {
              const amount = parseFloat(item.second.replace('$', '')) || 0;
              return sum + amount;
            }, 0);

            return {
              first: date,
              second: `$${totalOfDay}`,
              details: combinedDetails
            };
          });

          // If you want total across all days:
          const totalExpenses = expenseTimeline.reduce((sum, day) => {
            return sum + parseFloat(day.second.replace('$', '')) || 0;
          }, 0);

          this.state.totalExpenses = {
            value: totalExpenses,
            timeline: expenseTimeline
          };


          // ---------- 📈 Render chart if needed ----------
          this.financechart1options.series = this.financechart1options.series;
          this.financechart1options.xaxis.categories = this.financechart1options.xaxis.categories;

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