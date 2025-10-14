<template>
  <div>
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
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
      <div class="col-4 mb-3">
        <client-report
          title="New Clients"
          v-if="start && end"
          :originalStart="originalStart"
          :originalEnd="originalEnd"
          :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}&role=CLIENT&deleted=false&status=NEW`"
        />
      </div>
      <div class="col-4 mb-3">
        <client-report
          title="Active Clients"
          v-if="start && end"
          :originalStart="originalStart"
          :originalEnd="originalEnd"
          :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}&role=CLIENT&deleted=false&status=ACTIVE`"
        />
      </div>
      <div class="col-4 mb-3">
        <client-report
          title="Inactive Clients"
          v-if="start && end"
          :originalStart="originalStart"
          :originalEnd="originalEnd"
          :defaultQuery="`?createdAt[gte]=${start}&createdAt[lte]=${end}&role=CLIENT&deleted=false&status=INACTIVE`"
        />
      </div>
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-6">
              <div
                class="form-group position-relative search-input-group h-100"
              >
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
          <div class="table-responsive">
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
                {{ formatWeight(item.totalQuantity) }}
              </template>
              <template #[`item.lastOrderQuantity`]="{ item }">
                {{ formatWeight(item.lastOrderQuantity) }}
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
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { formatWeight } from "~/utils/utils";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Clients / All");
  },
  data() {
    return {
      formatWeight,
      tabs: ["All", "New", "Active", "Inactive"],
      querySwitch: 0,
      pageCount: 0,
      query: "",
      loading: false,
      page: 1,
      limit: 500,
      search: "",
      list: [],
      listAll: [],
      start: undefined,
      end: undefined,
      originalStart: undefined,
      originalEnd: undefined,
      headers: [
        {
          text: "Client",
          value: "fullName",
          sortable: true,
          align: "center",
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
          align: "center",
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
          align: "center",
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
          align: "center",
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
          align: "center",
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
          align: "center",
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
          align: "center",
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
          align: "center",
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
    afterDeleteItem(e) {
      this.getData();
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
    getData() {
      this.list = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer?page=${this.page}&limit=${this.limit}&role=CLIENT&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.listAll = response.data.data || [];

            // Filter to show only orders within original selected range
            const originalStart = new Date(this.originalStart);
            const originalEnd = new Date(this.originalEnd);
            originalStart.setHours(0, 0, 0, 0);
            originalEnd.setHours(23, 59, 59, 999);

            this.list = this.listAll.filter((client) => {
              const createdAt = new Date(client.createdAt);
              return createdAt >= originalStart && createdAt <= originalEnd;
            });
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
