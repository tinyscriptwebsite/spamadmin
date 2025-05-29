<template>
  <div>
    <div>
      <div class="row">
        <div class="col-4 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row">
              <div class="card-header-img-holder col-6 d-inline-flex align-items-center flex-wrap">
                <p class="card-header-text-1 text-green-1 mb-2 d-block w-100">In Stock</p>
                <img src="/images/inventory-icon-1.webp" width="40" height="40" alt="In Stock"
                  class="d-block mw-100 h-auto" />
                <p class="title-1 ms-3 text-green-1">{{productsList.filter(item => item.status ===
                  'IN_STOCK').reduce((a, b) => a + b.totalStock, 0)}}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <InventoryAnalytics title="In Stock" :data="productsList.filter(item => item.status ===
                  'IN_STOCK')" />
                <router-link v-if="inStockProduct && inStockProduct._id"
                  :to="`/inventories/view-inventory/${inStockProduct._id}`"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                  <i class="fas fa-triangle-exclamation me-1"></i>
                  Low Stock Alert: {{ inStockProduct?.lowStockAlert }}kg
                </router-link>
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
                <p class="title-1 ms-3 text-orange-1">{{productsList.filter(item => item.status ===
                  'LOW_STOCK').reduce((a, b) => a + b.totalStock, 0)}}
                </p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <InventoryAnalytics title="Low Stock" :data="productsList.filter(item => item.status ===
                  'LOW_STOCK')" />
                <router-link v-if="lowStockProduct && lowStockProduct._id"
                  :to="`/inventories/view-inventory/${lowStockProduct._id}`"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                  <i class="fas fa-triangle-exclamation me-1"></i>
                  Low Stock Alert: {{ lowStockProduct.lowStockAlert }}kg
                </router-link>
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
                <img src="/images/inventory-icon-3.webp" width="40" heig ht="40" alt="Out of Stock"
                  class="d-block mw-100 h-auto" />
                <p class="title-1 ms-3 text-red-1">{{productsList.filter(item => item.status ===
                  'OUT_OF_STOCK').reduce((a, b) => a + b.totalStock, 0)}}
                </p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <InventoryAnalytics title="Out of Stock" :data="productsList.filter(item => item.status ===
                  'OUT_OF_STOCK')" />

                <!-- <InventoryAnalytics title="Out of Stock" :analytics="inventoryAnalytics" v-if="inventoryAnalytics"
                  :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" /> -->
                <router-link v-if="outLowStockProduct && outLowStockProduct._id"
                  :to="`/inventories/view-inventory/${outLowStockProduct._id}`"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                  <i class="fas fa-triangle-exclamation me-1"></i>
                  Low Stock Alert: {{ outLowStockProduct.lowStockAlert }}kg
                </router-link>
                <router-link to="/inventories/out-stock-products"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0">
                  <i class="fas fa-eye me-1"></i> View Products
                </router-link>
              </div>
            </div>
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
        <v-data-table :headers="headers" hide-default-footer :items="productsList" :items-per-page="20"
          :mobile-breakpoint="0" class="elevation-0" :search="search" :page.sync="page" :loading="loading"
          item-key="_id" @page-count="pageCount = $event">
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
              <nuxt-link :to="`/inventories/view-inventory/${item._id}`" class="list-action-1" title="View"><i
                  class="fas fa-eye"></i></nuxt-link>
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
</template>

<script>
import AddInventory from "~/components/AddInventory.vue";
import InventoryAnalytics from "~/components/InventoryAnalytics.vue";
import InventoryReport from "~/components/InventoryReport.vue";

export default {
  components: { AddInventory, InventoryReport },
  layout: "Inventories",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Inventory / Product Summary");
  },
  head() {
    return {
      title: "Drivers",
    };
  },
  inject: ['getDate'],
  data() {
    return {
      tabs: ["All", "In Stock", "Low Stock", "Out Of Stock"],
      querySwitch: 0,
      loading: false,
      search: "",
      query: "",
      page: 1,
      list: [],
      date: null,
      inventory: {},
      inventoryAnalytics: {},
      productsList: [],
      productslistAll: [],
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
      date: undefined,
    };
  },
  computed: {
    layoutDate() {
      return this.getDate(); // this returns { start, end }
    },
    outLowStockProduct() {
      if (!this.productsList) return null;
      const copy = [...this.productsList]
      return copy
        .filter(item => item.status === 'OUT_OF_STOCK')
        .sort(
          (a, b) =>
            Math.abs(a.totalStock - a.lowStockAlert) -
            Math.abs(b.totalStock - b.lowStockAlert)
        )[0] || [];
    },
    inStockProduct() {
      if (!this.productsList) return null;
      const copy = [...this.productsList]
      const data = copy
        .filter(item => item.status === 'IN_STOCK')
        .sort(
          (a, b) =>
            Math.abs(a.totalStock - a.lowStockAlert) -
            Math.abs(b.totalStock - b.lowStockAlert)
        )[0] || [];
      return data
    },
    lowStockProduct() {
      if (!this.productsList) return null;
      const copy = [...this.productsList]
      const data = copy
        .filter(item => item.status === 'LOW_STOCK')
        .sort(
          (a, b) =>
            Math.abs(a.totalStock - a.lowStockAlert) -
            Math.abs(b.totalStock - b.lowStockAlert)
        )[0] || [];
      return data
    },
  },
  mounted() {
    console.log('Reactive date: fgfgf', this.getDate()); // Call the function
  },
  watch: {
    layoutDate: {
      deep: true,
      handler(newVal) {
        this.afterUpdateDate(newVal)
      }
    },
    querySwitch(newVal) {
      switch (newVal) {
        case 0:
          this.query = "";
          break;
        case 1:
          this.query = "IN_STOCK";
          break;
        case 2:
          this.query = "LOW_STOCK";
          break;
        case 3:
          this.query = "OUT_OF_STOCK";
          break;
        default:
          this.query = "";
          break;
      }
      this.updateList();
    },
    list(newVal) {
      this.productsList = newVal;
    }
  },
  methods: {
    afterUpdateDate() {
      const { start: originalStart, end } = this.layoutDate;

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
    updateList() {
      this.productsList = this.list.filter((item) => !this.query || item.status === this.query);
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/product?page=${this.page}&limit=${this.limit}&deleted=false&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.productslistAll = response.data.products
            // Filter to show only orders within original selected range
            const originalStart = new Date(this.originalStart);
            const originalEnd = new Date(this.originalEnd);
            originalStart.setHours(0, 0, 0, 0);
            originalEnd.setHours(23, 59, 59, 999);
            this.productsList = this.productslistAll.filter(product => {
              const createdAt = new Date(product.createdAt);
              return createdAt >= originalStart && createdAt <= originalEnd;
            });
            // Filter data for the previous same-sized range
            const previousStart = new Date(originalStart);
            previousStart.setDate(originalStart.getDate() - (originalEnd - originalStart) / (1000 * 60 * 60 * 24));

            const previousEnd = new Date(originalStart);
            previousEnd.setDate(originalStart.getDate() - 1);

            previousStart.setHours(0, 0, 0, 0);
            previousEnd.setHours(23, 59, 59, 999);

            const previousPeriodProducts = this.productsAllList.filter(product => {
              const createdAt = new Date(product.createdAt);
              return createdAt >= previousStart && createdAt <= previousEnd;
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
  }

};
</script>