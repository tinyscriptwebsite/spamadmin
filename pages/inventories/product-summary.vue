<template>
  <div>
    <div v-if="loading" class="loading-overlay">
      <v-progress-circular
        indeterminate
        color="primary"
        size="64"
      ></v-progress-circular>
      <p class="mt-3">Loading product data...</p>
    </div>
    <div class="d-flex align-center justify-space-between">
      <DatePickerMap
        :defaultItem="2"
        :default-item="3"
        @update="afterUpdateDate"
      />
      <add-inventory @update="getData" />
    </div>
    <div>
      <ProductSummery :date="date" />
      <div class="row">
        <div class="col-4 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row">
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center flex-wrap"
              >
                <p class="card-header-text-1 text-green-1 mb-2 d-block w-100">
                  In Stock
                </p>
                <img
                  src="/images/inventory-icon-1.webp"
                  width="40"
                  height="40"
                  alt="In Stock"
                  class="d-block mw-100 h-auto"
                />
                <p class="title-1 ms-3 text-green-1">
                  {{
                    productsCardList.filter(
                      (item) => item.status === "IN_STOCK"
                    ).length
                  }}
                </p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <InventoryAnalytics
                  title="In Stock"
                  :data="
                    productslistAll.filter((item) => item.status === 'IN_STOCK')
                  "
                />
                <!-- <router-link v-if="inStockProduct && inStockProduct._id"
                  :to="`/inventories/view-inventory/${inStockProduct._id}`"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                  <i class="fas fa-triangle-exclamation me-1"></i>
                  Low Stock Alert: {{ (inStockProduct?.lowStockAlert / 1000).toFixed(2) }}kg
                </router-link> -->
                <router-link
                  to="/inventories/in-stock-products"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0"
                >
                  <i class="fas fa-eye me-1"></i> View Products
                </router-link>
              </div>
            </div>
          </div>
        </div>
        <div class="col-4 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row">
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center flex-wrap"
              >
                <p class="card-header-text-1 text-orange-1 mb-2 d-block w-100">
                  Low Stock
                </p>
                <img
                  src="/images/inventory-icon-2.webp"
                  width="40"
                  height="40"
                  alt="Low Stock"
                  class="d-block mw-100 h-auto"
                />
                <p class="title-1 ms-3 text-orange-1">
                  {{
                    productsCardList.filter(
                      (item) => item.status === "LOW_STOCK"
                    ).length
                  }}
                </p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <InventoryAnalytics
                  title="Low Stock"
                  :data="
                    productslistAll.filter(
                      (item) => item.status === 'LOW_STOCK'
                    )
                  "
                />
                <!-- <router-link v-if="lowStockProduct && lowStockProduct._id"
                  :to="`/inventories/view-inventory/${lowStockProduct._id}`"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                  <i class="fas fa-triangle-exclamation me-1"></i>
                  Low Stock Alert: {{ (lowStockProduct.lowStockAlert / 1000).toFixed(2) }}kg
                </router-link> -->
                <router-link
                  to="/inventories/low-stock-products"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0"
                >
                  <i class="fas fa-eye me-1"></i> View Products
                </router-link>
              </div>
            </div>
          </div>
        </div>
        <div class="col-4 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row">
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center flex-wrap"
              >
                <p class="card-header-text-1 text-red-1 mb-2 d-block w-100">
                  Out of Stock
                </p>
                <img
                  src="/images/inventory-icon-3.webp"
                  width="40"
                  heig
                  ht="40"
                  alt="Out of Stock"
                  class="d-block mw-100 h-auto"
                />
                <p class="title-1 ms-3 text-red-1">
                  {{
                    productsCardList.filter(
                      (item) => item.status === "OUT_OF_STOCK"
                    ).length
                  }}
                </p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <InventoryAnalytics
                  title="Out of Stock"
                  :data="
                    productslistAll.filter(
                      (item) => item.status === 'OUT_OF_STOCK'
                    )
                  "
                />
                <!-- <router-link v-if="outLowStockProduct && outLowStockProduct._id"
                  :to="`/inventories/view-inventory/${outLowStockProduct._id}`"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1">
                  <i class="fas fa-triangle-exclamation me-1"></i>
                  Low Stock Alert: {{ (outLowStockProduct.lowStockAlert / 1000).toFixed(2) }}kg
                </router-link> -->
                <router-link
                  to="/inventories/out-stock-products"
                  class="d-table ms-auto me-0 text-link-1 opacity-75 border-0"
                >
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
              ${{ item?.soldAmount }}
            </template>
            <template #[`item.soldQuantity`]="{ item }">
              {{ formatWeight(item?.soldQuantity) }}
            </template>
            <template #[`item.addedBy`]="{ item }">
              {{ item?.creator?.fullName }}
            </template>
            <template #[`item.newStockAlert`]="{ item }">
              {{ formatWeight(item.lowStockAlert) }}
            </template>
            <template #[`item.totalStock`]="{ item }">
              {{ formatWeight(item.totalStock) }}
            </template>
            <template #[`item.status`]="{ item }">
              <span
                v-if="item?.status === 'IN_STOCK'"
                class="badge badge-green-1"
                >In Stock</span
              >
              <span
                v-if="item?.status === 'LOW_STOCK'"
                class="badge badge-orange-1"
                >Low Stock</span
              >
              <span
                v-if="item?.status === 'OUT_OF_STOCK'"
                class="badge badge-red-1"
                >Out of Stock</span
              >
            </template>
            <template #[`item.createdAt`]="{ item }">
              <div>
                {{ new Date(item.createdAt).toDateString("ca") }}
              </div>
            </template>
            <template #[`item.actions`]="{ item }">
              <div class="list-actions">
                <nuxt-link
                  :to="`/inventories/view-inventory/${item._id}`"
                  class="list-action-1"
                  title="View"
                  ><i class="fas fa-eye"></i
                ></nuxt-link>
                <delete-inventory :id="item._id" @update="getData" />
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
</template>

<script>
export default {
  components: {
    AddInventory: () => import("~/components/AddInventory.vue"),
    InventoryReport: () => import("~/components/InventoryReport.vue"),
    ProductSummery: () => import("~/components/ProductSummery.vue"),
  },
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Inventory / Product Summary");
  },
  mounted() {
    // Initialize with default date range (Last 30 Days)
    const defaultDate = {
      start: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toISOString(),
      end: new Date().toISOString(),
    };
    this.date = defaultDate;

    // Set the start and end dates for API calls
    const end = new Date(defaultDate.end);
    const originalStart = new Date(defaultDate.start);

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
  head() {
    return {
      title: "Drivers",
    };
  },
  data() {
    return {
      tabs: ["All", "In Stock", "Low Stock", "Out Of Stock"],
      querySwitch: 0,
      loading: false,
      search: "",
      query: "",
      page: 1,
      date: {
        start: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toISOString(),
        end: new Date().toISOString(),
      },
      start: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000),
      end: new Date(),
      originalStart: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000),
      originalEnd: new Date(),
      inventory: {},
      inventoryAnalytics: {},
      productsList: [],
      productslistAll: [],
      productsCardList: [],
      limit: 500,
      pageCount: 0,
      headers: [
        {
          text: "Product",
          value: "name",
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
          text: "Total Stock",
          value: "totalStock",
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
          align: "center",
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
          align: "center",
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
          cellClass: ["text-no-wrap"],
        },
      ],
      list: [],
    };
  },
  computed: {
    outLowStockProduct() {
      if (!this.productsList) return null;
      const copy = [...this.productsList];
      return (
        copy
          .filter((item) => item.status === "OUT_OF_STOCK")
          .sort(
            (a, b) =>
              Math.abs(a.totalStock - a.lowStockAlert) -
              Math.abs(b.totalStock - b.lowStockAlert)
          )[0] || []
      );
    },
    inStockProduct() {
      if (!this.productsList) return null;
      const copy = [...this.productsList];
      const data =
        copy
          .filter((item) => item.status === "IN_STOCK")
          .sort(
            (a, b) =>
              Math.abs(a.totalStock - a.lowStockAlert) -
              Math.abs(b.totalStock - b.lowStockAlert)
          )[0] || [];
      return data;
    },
    lowStockProduct() {
      if (!this.productsList) return null;
      const copy = [...this.productsList];
      const data =
        copy
          .filter((item) => item.status === "LOW_STOCK")
          .sort(
            (a, b) =>
              Math.abs(a.totalStock - a.lowStockAlert) -
              Math.abs(b.totalStock - b.lowStockAlert)
          )[0] || [];
      return data;
    },
  },
  watch: {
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
  },
  methods: {
    formatWeight(weight) {
      if (weight < 1000) {
        return weight.toFixed(2) + "g";
      } else {
        return (weight / 1000).toFixed(4) + "kg";
      }
    },
    afterUpdateDate(selectedDate) {
      if (!selectedDate || !selectedDate.start || !selectedDate.end) {
        console.warn("Invalid date range provided to product summary page");
        return;
      }

      this.date = selectedDate;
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
    updateList() {
      this.list = this.productsCardList.filter(
        (item) => !this.query || item.status === this.query
      );
    },
    async getData() {
      this.loading = true;
      this.date = this.date;

      try {
        const [productRes, productAllRes] = await Promise.all([
          this.$axios.get(
            `/api/v1/product?page=${this.page}&limit=${this.limit}&deleted=false&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
          ),
          this.$axios.get(
            `/api/v1/product?page=${this.page}&limit=${this.limit}&deleted=false`
          ),
        ]);

        this.loading = false;
        this.productslistAll = productRes.data.products || [];
        this.productsCardList = productAllRes.data.products || [];

        // Filter to show only orders within original selected range
        const originalStart = new Date(this.originalStart);
        const originalEnd = new Date(this.originalEnd);
        originalStart.setHours(0, 0, 0, 0);
        originalEnd.setHours(23, 59, 59, 999);

        this.productsList = this.productslistAll.filter((product) => {
          const createdAt = new Date(product.updatedAt);
          return createdAt >= originalStart && createdAt <= originalEnd;
        });

        this.list = this.productslistAll;
        // Filter data for the previous same-sized range
        const previousStart = new Date(originalStart);
        previousStart.setDate(
          originalStart.getDate() -
            (originalEnd - originalStart) / (1000 * 60 * 60 * 24)
        );

        const previousEnd = new Date(originalStart);
        previousEnd.setDate(originalStart.getDate() - 1);

        previousStart.setHours(0, 0, 0, 0);
        previousEnd.setHours(23, 59, 59, 999);
      } catch (e) {
        this.loading = false;
        console.error("Error fetching product data:", e);
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        } else {
          this.$root.Notification.error(
            "Failed to load product data. Please try again."
          );
        }
        // Set empty arrays to prevent template errors
        this.productslistAll = [];
        this.productsCardList = [];
        this.productsList = [];
        this.list = [];
      }
    },
  },
};
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}
</style>
