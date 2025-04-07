<template>
  <div>
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <datepicker-component @update="afterUpdateDate" />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <nuxt-link
          to="add-client"
          class="btn-blue-1 text-decoration-none d-table ms-auto white--text"
          ><i class="fas fa-plus me-1"></i> Add Client</nuxt-link
        >
      </div>
    </div>
    <div class="row gx-3">
      <!-- <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-blue-1 mb-2">New Clients</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/client-icon-1.png"
                width="40"
                height="40"
                alt="New Clients"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">503</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-red-1">-22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 ao-analytics-opener opacity-75"
                data-id="#nc-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#is-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-green-1 mb-2">Active Clients</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/client-icon-2.png"
                width="40"
                height="40"
                alt="Active Clients"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">9,825</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#ac-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#ls-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-orange-1 mb-2">Inactive Clients</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/client-icon-3.png"
                width="40"
                height="40"
                alt="Inactive Clients"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">7,825</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#ic-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#os-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div> -->
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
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
                  active-class="blue white--text rounded-lg"
                  class="primary--text"
                >
                  <v-tab v-for="item in tabs" :key="item">{{ item }}</v-tab>
                </v-tabs>
              </v-card>
            </div>
          </div>
          <v-data-table
            :headers="headers"
            multi-sort
            :page.sync="page"
            hide-default-footer
            :items="list"
            :items-per-page="10"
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
                  'badge badge-blue-1': item.status === 'NEW',
                  'badge badge-yellow-1': item.status === 'INACTIVE',
                  'badge badge-green-1': item.status === 'ACTIVE',
                }"
              >
                {{ item.status.replaceAll("_", " ") }}
              </span>
            </template>

            <template #[`item.createdAt`]="{ item }">
              {{ new Date(item.createdAt).toDateString("ca") }} <br />
            </template>

            <template #[`item.totalSpending`]="{ item }">
              ${{ Number(item.totalSpending).toFixed(2) }}
            </template>
            <template #[`item.totalQuantity`]="{ item }">
              {{ convertWeight(item.totalQuantity) }}
            </template>
            <template #[`item.lastOrderQuantity`]="{ item }">
              {{ convertWeight(item.lastOrderQuantity) }}
            </template>

            <template #[`item.fullName`]="{ item }">
              <nuxt-link
                :to="'/clients/details/' + item._id"
                class="blue--text font-weight-bold"
                >{{ item.fullName }}</nuxt-link
              >
            </template>
            <template #[`item.actions`]="{ item }">
              <div class="list-actions">
                <nuxt-link
                  :to="'/clients/details/' + item._id"
                  class="list-action-1"
                  title="View"
                  ><i class="fas fa-eye"></i
                ></nuxt-link>
                <delete-client :id="item._id" @update="afterDeleteItem" />
              </div>
            </template>
          </v-data-table>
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
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Clients / All");
  },
  data() {
    return {
      tabs: ["All", "New", "Active", "Inactive"],
      querySwitch: 0,
      pageCount: 0,
      query: "",
      loading: false,
      page: 1,
      limit: 500,
      search: "",
      list: [],
      date: undefined,
      headers: [
        {
          text: "Client",
          value: "fullName",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap", "blue--text font-weight-bold"],
        },
        {
          text: "Address",
          value: "address",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "CreatedAt",
          value: "createdAt",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Total Orders",
          value: "totalOrders",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Total Spending",
          value: "totalSpending",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Total Quantity",
          value: "totalQuantity",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Last Order Quantity",
          value: "lastOrderQuantity",
          sortable: true,
          align: "start",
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
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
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
  watch: {
    querySwitch(newVal) {
      switch (newVal) {
        case 0:
          this.query = "";
          break;
        case 1:
          this.query = "&status=NEW";
          break;
        case 2:
          this.query = "&status=ACTIVE";
          break;
        case 3:
          this.query = "&status=INACTIVE";
          break;

        default:
          break;
      }
      this.getData();
    },
  },
  methods: {
    convertWeight(weightInGrams) {
      if (weightInGrams < 1000) {
        return `${weightInGrams} gm`;
      } else {
        const weightInKg = Math.floor(weightInGrams / 1000);
        return `${weightInKg} kg`;
      }
    },

    afterDeleteItem(e) {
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
        url: `/api/v1/customer?page=${this.page}&limit=${this.limit}&role=CLIENT&deleted=false${this.query}&createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}`,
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

<style></style>
