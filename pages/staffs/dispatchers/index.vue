<template>
  <div class="row">
    <div class="d-flex align-center justify-space-between mb-3">
      <datepicker-component @update="afterUpdateDate" />
      <add-dispatcher @update="afterAddNewOne" />
    </div>
    <!-- <div class="row gx-3">
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Salary</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">${{ state?.totalSalary?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state?.totalSalary?.growth)}`">
                {{ state?.totalSalary?.growth }}%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTabsTimeline('Total Salary', state.totalSalary?.value, state.totalSalary?.timeline)">View</a>


            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics title="Total Salary" :data="customerList" calcKey="salary" />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Order Delivered</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">{{ state.totalOrderDeliverd?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state?.totalOrderDeliverd?.growth)}`">
                {{ state.totalOrderDeliverd?.growth }}%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Total Order Delivered', state.totalOrderDeliverd?.value, state.totalOrderDeliverd?.timeline)">View</a>
            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics title="Total Order Delivered" :data="analytics" calcKey="order" />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Received Amount</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">${{ state.totalReceivable?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state.totalReceivable?.growth)}`">
                {{ state.totalReceivable?.growth }}%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Total Received Amount', state.totalReceivable?.value, state.totalReceivable?.timeline)">View</a>
            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics title="Total Received Amount" :data="analytics" calcKey="receivedAmount" />
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Product Quantity</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">{{ formatWeight(state.totalProductQuantity?.value || 0) }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state.totalProductQuantity?.growth)}`">
                {{ state.totalProductQuantity?.growth }}%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                @click="openTimeline('Product Quantity', state.totalProductQuantity?.value, state.totalProductQuantity?.timeline)">View</a>
            </div>
            <div class="col-6 text-end">
              <ReusableAnalytics title="Product Quantity" :data="analytics" calcKey="orderQuantity" />
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <Timeline title="Unpaid Collection" :items="state.TotalUnpaidCollection?.timeline">
          <template #trigger="{ openDrawer }">
            <div @click="openDrawer" class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline">
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
                    Unpaid Collection
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">${{ state.TotalUnpaidCollection?.value }}</p>
                </div>
              </div>
            </div>
          </template>
</Timeline>
</div>
<div class="col-4 mb-3">
  <Timeline title="Received Collection" :items="state.TotalReceivedCollection?.timeline">
    <template #trigger="{ openDrawer }">
            <div @click="openDrawer" class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline">
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
                    Received Collection
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">${{ state.TotalReceivedCollection?.value }}</p>
                </div>
              </div>
            </div>
          </template>
  </Timeline>
</div>
<div class="col-4 mb-3">
  <Timeline title="Roll-Over" :items="state.TotalRollOver?.timeline">
    <template #trigger="{ openDrawer }">
            <div @click="openDrawer" class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline">
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
                    Rollover
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">${{ state.TotalRollOver?.value }}</p>
                </div>
              </div>
            </div>
          </template>
  </Timeline>
</div>
</div> -->
    <div class="row gx-3">
      <v-card flat rounded="xl" class="pa-4 mb-10">
        <div class="cc-header-1 row align-items-center">
          <div class="cc-header-1-col col-6">
            <div class="form-group position-relative search-input-group h-100">
              <input type="text" class="form-control shadow-none search-input h-100" placeholder="Search..."
                id="to-search" v-model="search" />
              <img src="/images/Icon-search.svg" width="15" height="16" alt="🔍" class="search-input-icon" />
            </div>
          </div>
          <div class="cc-header-1-col col-6">
            <v-card outlined rounded="lg" class="pa-1">
              <v-tabs v-model="querySwitch" hide-slider fixed-tabs :show-arrows="false" height="38"
                active-class="blue white--text rounded-lg" class="primary--text">
                <v-tab v-for="item in tabs" :key="item">{{ item }}</v-tab>
              </v-tabs>
            </v-card>
          </div>
        </div>

        <v-data-table :headers="headers" hide-default-footer :items="list" :items-per-page="20" :mobile-breakpoint="0"
          class="elevation-0" :search="search" :page.sync="page" :loading="loading" item-key="_id"
          @page-count="pageCount = $event">
          <template #[`item.workingArea`]="{ item }">
            <div>
              <span class="font-weight-bold grey--text">{{
                item.workingArea?.length > 0 ? `${item.workingArea?.length}+` : 0
              }}</span>
              <area-code-review :area="item.workingArea" :mapKey="`map${item._id}`" />
            </div>
          </template>
          <template #[`item.fullName`]="{ item }">
            <div>
              <span class="font-weight-bold black--text">{{ item.fullName }}</span><br />
              {{ item.phone }}
            </div>
          </template>
          <template #[`item.status`]="{ item }">
            <div>
              <span v-if="!item.hasAccess" :class="{
                badge: true,
                'badge-red-1': !item.hasAccess,
              }">Suspended</span>
              <span v-else :class="{
                badge: true,
                'badge-green-1': item.isLive,
                'badge-red-1': !item.isLive,
              }">{{ item.isLive ? "Available" : "Unavailable" }}</span>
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
              <nuxt-link :to="`/staffs/drivers/details/${item._id}`" class="list-action-1" title="View"><i
                  class="fas fa-eye"></i></nuxt-link>
              <delete-dispatcher :id="item._id" @update="getData" />
            </div>
          </template>
        </v-data-table>
        <div class="d-flex align-center justify-end">
          <v-pagination v-model="page" class="elevation-0" color="primary" circle total-visible="5"
            prev-icon="mdi-menu-left" next-icon="mdi-menu-right" :length="pageCount"></v-pagination>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script>
import DeleteClient from "~/components/DeleteClient.vue";
import DeleteDispatcher from "~/components/DeleteDispatcher.vue";
import { growthColor } from "~/utils/utils";
export default {
  components: { DeleteClient, DeleteDispatcher },
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Staffs / Dispatchers");
  },
  head() {
    return {
      title: "Staffs / Dispatchers",
    };
  },

  data() {
    return {
      tabs: ["All", "Available", "unavailable", "suspended"],
      querySwitch: 0,
      query: "",
      search: "",
      loading: false,
      state: {
        totalSalary: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalOrders: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalSoldAmount: {
          value: 0,
          growth: "",
          timeline: []
        },
        productSoldQty: {
          value: 0,
          growth: "",
          timeline: []
        },
        TotalUnpaidCollection: {
          value: 0,
          timeline: []
        },
        AddedProduct: {
          value: 0,
          timeline: []
        },
      },
      list: [],
      allList: [],
      orderList: [],
      orderAllList: [],
      inventoryList: [],
      inventoryAllList: [],
      renderTable: 1,
      page: 1,
      limit: 500,
      pageCount: 0,
      headers: [
        {
          text: "Name",
          align: "start",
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
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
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
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Starting Date",
          value: "createdAt",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Total Hours",
          value: "totalHours",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Salary",
          value: "salary",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },

        {
          text: "Paid Salary",
          value: "paidSalary",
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
          filterable: true,
          cellClass: ["text-no-wrap"],
        },

        {
          text: "Status",
          value: "status",
          sortable: true,
          groupable: true,
          filterable: true,
        },
        { text: "Action", value: "actions" },
      ],
    };
  },
  // created() {
  //   this.getData();
  // },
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
    formatFullDateTime(dateStr) {
      if (!dateStr) return "-";

      const date = new Date(dateStr);
      const now = new Date();

      const isSameDay = (d1, d2) => d1.toDateString() === d2.toDateString();

      const yesterday = new Date();
      yesterday.setDate(now.getDate() - 1);

      const fullDate = date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      const time = date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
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
        const [dispatcherRes, orderRes, inventoryRes] = await Promise.all([
          this.$axios.get(`/api/v1/customer/dispatcher?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`),
          this.$axios.get(`/api/v1/order?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`),
          this.$axios.get(
            `/api/v1/inventory?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
          ),
        ]);
        this.allList = dispatcherRes.data.data || []
        this.orderAllList = orderRes.data.data || [];
        this.inventoryAllList = inventoryRes.data.data || [];

        const originalStart = new Date(this.originalStart);
        const originalEnd = new Date(this.originalEnd);
        originalStart.setHours(0, 0, 0, 0);
        originalEnd.setHours(23, 59, 59, 999);

        this.orderList = this.orderAllList.filter(order => {
          const createdAt = new Date(order.createdAt);
          return createdAt >= originalStart && createdAt <= originalEnd;
        });
        this.list = this.allList.filter(order => {
          const createdAt = new Date(order.createdAt);
          return createdAt >= originalStart && createdAt <= originalEnd;
        })
        this.inventoryList = this.inventoryAllList.filter(order => {
          const createdAt = new Date(order.createdAt);
          return createdAt >= originalStart && createdAt <= originalEnd;
        })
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
        const previousPeriodDispatchers = this.allList.filter(order => {
          const createdAt = new Date(order.createdAt);
          return createdAt >= previousStart && createdAt <= previousEnd;
        });
        const previousPeriodInventory = this.inventoryAllList.filter(order => {
          const createdAt = new Date(order.createdAt);
          return createdAt >= previousStart && createdAt <= previousEnd;
        });

        const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);





      } catch (e) {
        this.$root.Notification.error(
          e?.response?.data?.message || "Failed to load data."
        );
      } finally {
        this.loading = false;
      }
    },
    // async getData() {
    //   this.list = [];
    //   this.renderTable += 1;
    //   this.loading = true;

    //   const dispatcherURL = `/api/v1/customer/dispatcher?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`;
    //   const orderURL = `/api/v1/order?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`;
    //   const inventoryURL = `/api/v1/inventory?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`;

    //   try {
    //     const [dispatcherRes, orderRes, inventoryRes] = await Promise.all([
    //       this.$axios.get(dispatcherURL),
    //       this.$axios.get(orderURL),
    //       this.$axios.get(inventoryURL),
    //     ]);

    //     const dispatcherData = dispatcherRes.data.status ? dispatcherRes.data.data : [];
    //     const orderData = orderRes.data.status ? orderRes.data.data : [];
    //     const inventoryData = inventoryRes.data.status ? inventoryRes.data.data : [];

    //     this.list = dispatcherData;
    //     this.orderList = orderData;
    //     this.inventoryList = inventoryData;

    //     // Optional: emit or use these elsewhere
    //     // this.$emit("orderList", orderData);
    //     // this.$emit("inventoryList", inventoryData);

    //   } catch (e) {
    //     const errMsg = e?.response?.data?.message || "Something went wrong";
    //     this.$root.Notification.error(errMsg);
    //   } finally {
    //     this.loading = false;
    //   }
    // }

    // getData() {
    //   this.list = [];
    //   this.renderTable += 1;
    //   this.loading = true;
    //   this.$axios({
    //     url: `/api/v1/customer/dispatcher?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
    //     method: "get",
    //   })
    //     .then((response) => {
    //       this.loading = false;
    //       if (response.data.status) {
    //         this.list = response.data.data;

    //       } else if (response.data.message)
    //         this.$root.Notification.error(response.data.message);
    //     })
    //     .catch((e) => {
    //       this.loading = false;
    //       if (e?.response?.data?.message)
    //         this.$root.Notification.error(e.response.data.message);
    //     });
    // },
  },
};
</script>
