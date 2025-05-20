<template>
  <div>
    <div class="d-flex align-center justify-space-between">
      <datepicker-component @update="afterUpdateDate" />
      <add-inventory @update="getData" />
    </div>
    <div class="row gx-3">

      <div class="col-3 mb-3">
        <InventoryReport :inventory="inventory" :stockTimeline="stockTimeline" title="Purchased Inventory Cost"
          v-if="date && inventory" :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
      </div>
      <div class="col-3 mb-3">
        <InventoryReport :inventory="inventory" :stockTimeline="stockTimeline" title="Purchased Inventory Quantity"
          v-if="date && inventory" :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
      </div>
      <div class="col-3 mb-3">
        <InventoryReport :inventory="inventory" :soldTimeline="soldTimeline" title="Inventory Sold Amount"
          v-if="date && inventory" :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
      </div>
      <div class="col-3 mb-3">
        <InventoryReport :inventory="inventory" :soldTimeline="soldTimeline" title="Inventory Sold Quantity"
          v-if="date && inventory" :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
      </div>

      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center flex-wrap">
              <p class="card-header-text-1 text-green-1 mb-2 d-block w-100">In Stock</p>
              <img src="/images/inventory-icon-1.webp" width="40" height="40" alt="In Stock"
                class="d-block mw-100 h-auto" />
              <p class="title-1 ms-3 text-green-1">{{ inventory.inStock }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <InventoryAnalytics :analytics="inventoryAnalytics" title="Today In Stock" :items="inventory.todayInStock"
                v-if="date && inventory" :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
              <a class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                <i class="fas fa-triangle-exclamation me-1"></i> Low Stock Alert: 30kg
              </a>

              <router-link to="/inventories/in-stock-products"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0">
                <i class="fas fa-eye me-1"></i> View Products
              </router-link>
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center flex-wrap">
              <p class="card-header-text-1 text-orange-1 mb-2 d-block w-100">Low Stock</p>
              <img src="/images/inventory-icon-2.webp" width="40" height="40" alt="Low Stock"
                class="d-block mw-100 h-auto" />
              <p class="title-1 ms-3 text-orange-1">{{ inventory.lowStock }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <InventoryAnalytics title="Today Low Stock" :analytics="inventoryAnalytics" :items="inventory.lowStock"
                v-if="date && inventory" :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
              <a class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                <i class="fas fa-triangle-exclamation me-1"></i> Low Stock Alert: 30kg
              </a>
              <router-link to="/inventories/low-stock-products"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0">
                <i class="fas fa-eye me-1"></i> View Products
              </router-link>
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center flex-wrap">
              <p class="card-header-text-1 text-red-1 mb-2 d-block w-100">Out of Stock</p>
              <img src="/images/inventory-icon-3.webp" width="40" height="40" alt="Out of Stock"
                class="d-block mw-100 h-auto" />
              <p class="title-1 ms-3 text-red-1">{{ inventory.outOfStock }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <InventoryAnalytics title="Today Out of Stock" :analytics="inventoryAnalytics"
                :items="inventory.outOfStock" v-if="date && inventory"
                :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
              <a class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                <i class="fas fa-triangle-exclamation me-1"></i> Low Stock Alert: 30kg
              </a>
              <router-link to="/inventories/out-stock-products"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0">
                <i class="fas fa-eye me-1"></i> View Products
              </router-link>
            </div>
          </div>
        </div>
      </div>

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
            <template #[`item.soldAmount`]="{ item }"> ${{ item?.soldAmount }} </template>
            <template #[`item.soldQuantity`]="{ item }">
              {{ Number(item?.soldQuantity).toFixed(3) }} kg
            </template>
            <template #[`item.addedBy`]="{ item }">
              {{ item?.creator?.fullName }}
            </template>
            <template #[`item.newStockAlert`]="{ item }">
              {{ Number(item.lowStockAlert).toFixed(3) }} kg
            </template>
            <template #[`item.totalStock`]="{ item }">
              {{ Number(item.totalStock).toFixed(5) }} kg
            </template>
            <!-- <template #[`item.name`]="{ item }">
              <v-btn
                depressed
                :to="'/inventories/view-inventory/' + item._id"
                class="text-decoration-none text-black transparent"
                >{{ item.name }}</v-btn
              >
            </template> -->
            <template #[`item.status`]="{ item }">
              <span v-if="item?.status === 'IN_STOCK'" class="badge badge-green-1">In Stock</span>
              <span v-if="item?.status === 'LOW_STOCK'" class="badge badge-orange-1">Low Stock</span>
              <span v-if="item?.status === 'OUT_OF_STOCK'" class="badge badge-red-1">Out of Stock</span>
            </template>
            <template #[`item.createdAt`]="{ item }">
              <div>
                {{ new Date(item.createdAt).toDateString("ca") }}
              </div>
            </template>
            <template #[`item.actions`]="{ item }">
              <div class="list-actions">
                <!-- <nuxt-link
                  :to="`/inventories/view-inventory/${item._id}`"
                  class="list-action-1"
                  title="View"
                  ><i class="fas fa-eye"></i
                ></nuxt-link> -->
                <delete-inventory :id="item._id" @update="getData" />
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
  </div>
</template>

<script>
import AddInventory from "~/components/AddInventory.vue";
import InventoryReport from "~/components/InventoryReport.vue";

export default {
  components: { AddInventory, InventoryReport },
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Inventory / Product Summary");
  },
  head() {
    return {
      title: "Drivers",
    };
  },
  data() {
    return {
      tabs: ["All", "In Stock", "Low Stock", "Out Of Stock"],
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
          value: "name",
          align: "start",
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
          align: "start",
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
          align: "start",
          sortable: false,
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Total Stock",
          value: "totalStock",
          align: "start",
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
          align: "start",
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
          align: "start",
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
          align: "start",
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
        {
          text: "Action",
          value: "actions",
          sortable: true,
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
          cellClass: ["text-no-wrap"],
        },
      ],
      inventory: {},
      stockTimeline: [],
      soldTimeline: [],
      inventoryAnalytics: {},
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
          this.query = "&status=IN_STOCK";
          break;
        case 2:
          this.query = "&status=LOW_STOCK";
          break;
        case 3:
          this.query = "&status=OUT_OF_STOCK";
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
        url: `/api/v1/product?page=${this.page}&limit=${this.limit}&deleted=false${this.query}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.inventory = response.data.inventory;
            this.stockTimeline = response.data.stockTimeline;
            this.soldTimeline = response.data.soldTimeline;
            this.inventoryAnalytics = response.data.inventoryAnalytics;
            this.list = response.data.data;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        }).catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>