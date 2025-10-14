<template>
  <div>
    <div class="d-flex align-center justify-space-between">
      <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
      <add-expenses @update="getData" />
    </div>
    <div class="row gx-3">
      <div class="row gx-3">
        <v-card flat rounded="xl" class="pa-4 my-10">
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
              <template #[`item.amount`]="{ item }">
                ${{ Number(item?.amount).toFixed(3) }}
              </template>

              <template #[`item.createdAt`]="{ item }">
                <div>
                  {{ $timeAgo.format(new Date(item.createdAt)) }}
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
    </div>
  </div>
</template>

<script>
export default {
  components: {
    AddInventory: () => import("~/components/AddInventory.vue"),
  },
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Inventory / History");
  },
  head() {
    return {
      title: "Drivers",
    };
  },
  data() {
    return {
      tabs: ["All", "Newest", "Oldest"],
      querySwitch: 0,
      query: "",
      loading: false,
      search: "",
      list: [],
      page: 1,
      limit: 100,
      pageCount: 0,
      headers: [
        {
          text: "Amount",
          value: "amount",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },

        {
          text: "Tag",
          align: "center",
          value: "tag",
          sortable: true,
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Description",
          value: "description",
          align: "center",
          sortable: true,
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
          cellClass: ["text-no-wrap"],
        },
        {
          text: "User",
          value: "customer.fullName",
          sortable: true,
          align: "center",
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Creator",
          value: "creator.fullName",
          align: "center",
          sortable: true,
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
          cellClass: ["text-no-wrap"],
        },
        {
          text: "",
          value: "createdAt",
          sortable: true,
          align: "center",
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
          cellClass: ["text-no-wrap"],
        },
      ],
      date: undefined,
    };
  },
  watch: {
    querySwitch(newVal) {
      switch (newVal) {
        case 0:
          this.query = "";
          break;
        case 1:
          this.query = "&sort=-createdAt";
          break;
        case 2:
          this.query = "&sort=createdAt";
          break;

        default:
          break;
      }
      this.getData();
    },
  },
  methods: {
    afterUpdateDate(e) {
      this.date = e;
      this.getData();
    },
    getData() {
      this.list = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/payment?page=${this.page}&limit=${this.limit}${this.query}&createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}`,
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
