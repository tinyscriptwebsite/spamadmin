<template>
  <div>
    <div class="d-flex align-center justify-space-between">
      <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
      <add-inventory @update="getData" />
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
              <template #[`item.soldAmount`]="{ item }">
                ${{ item?.product?.soldAmount }}
              </template>
              <template #[`item.soldQuantity`]="{ item }">
                {{ Number(item?.product?.soldQuantity).toFixed(3) / 1000 }} kg
              </template>
              <template #[`item.addedBy`]="{ item }">
                {{ item?.creator?.fullName }}
              </template>
              <template #[`item.newStockAlert`]="{ item }">
                {{ Number(item?.lowStockAlert).toFixed(3) / 1000 }} kg
              </template>
              <template #[`item.added`]="{ item }">
                {{ Number(item?.addStock).toFixed(4) / 1000 }} kg
              </template>
              <template #[`item.status`]="{ item }">
                <span
                  v-if="item?.product?.status === 'IN_STOCK'"
                  class="badge badge-green-1"
                  >In Stock</span
                >
                <span
                  v-if="item?.product?.status === 'LOW_STOCK'"
                  class="badge badge-orange-1"
                  >Low Stock</span
                >
                <span
                  v-if="item?.product?.status === 'OUT_OF_STOCK'"
                  class="badge badge-red-1"
                  >Out of Stock</span
                >
              </template>
              <template #[`item.createdAt`]="{ item }">
                <div>
                  {{ new Date(item.createdAt).toDateString("ca") }}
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
      limit: 500,
      pageCount: 0,
      headers: [
        {
          text: "Product",
          value: "product.name",
          align: "center",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Added By",
          value: "addedBy",
          align: "center",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Added Date",
          value: "createdAt",
          align: "center",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Added",
          value: "added",
          align: "center",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "New Stock Alert",
          value: "newStockAlert",
          align: "center",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Sold Quantity",
          value: "soldQuantity",
          align: "center",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Sold Amount",
          value: "soldAmount",
          align: "center",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },

        {
          text: "Status",
          value: "status",
          sortable: true,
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
        url: `/api/v1/inventory?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}`,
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
