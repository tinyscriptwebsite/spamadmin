<template>
  <div class="row">
    <div class="d-flex align-center justify-space-between mb-3">
      <datepicker-component @update="afterUpdateDate" />
      <add-dispatcher @update="afterAddNewOne" />
    </div>
    <!-- <div class="row gx-3 row-cols-lg-5">
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Salary</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">$53K</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ts-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ts-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Orders</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">9,825</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-red-1">- 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#to-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#to-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Sold Amount</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">$100</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#tsa-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#tsa-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Product Sold Quantity</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">980 kg</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#psq-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#psq-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Added Product</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">320</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ap-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ap-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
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
            <div>
              {{
                item.lastActivity ? new Date(item.lastActivity).toDateString("ca") : "-"
              }}
            </div>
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
    getData() {
      this.list = [];
      this.renderTable += 1;
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/dispatcher?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.list = response.data.data;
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
