<template>
  <div>
    <div class="d-flex align-center justify-space-between">
      <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
      <add-inventory @update="getData" />
    </div>
    <ProductSummery :date="date" />
    <div class="row gx-3">
      <div class="mb-3 col-4" v-for="item in productsCardList" :key="item._id">
        <div class="card rounded-4 p-3 pt-1">
          <div class="card-header-1 row align-items-center">
            <div class="row gx-3 align-items-center mb-2">
              <div class="col-6 d-flex align-items-center">
                <p class="card-header-text-1 fs-6 mb-0 text-black">
                  Product Name: {{ item.name }}
                </p>
              </div>
              <div
                class="col-6 d-flex justify-content-end align-items-center p-0"
              >
                <router-link
                  :to="`/inventories/view-inventory/${item._id}`"
                  class="text-link-1 opacity-75 border-0 mb-0 d-flex align-items-center"
                >
                  <i class="fas fa-triangle-exclamation me-1"></i>
                  Low Stock Alert:
                  {{ formatWeight(item.lowStockAlert) }}
                </router-link>
              </div>
            </div>
          </div>
          <div class="card-header-1 row align-items-center mb-1 px-3">
            <div
              class="card-header-img-holder col-12 d-inline-flex align-items-center p-0"
            >
              <img
                :src="`/images/inventory-icon-${
                  getStatusColor(item.status).image
                }.webp`"
                width="40"
                height="40"
                alt="Product F"
                class="d-block mw-100 h-auto"
              />
              <p
                class="title-1 ms-3"
                :style="{ color: getStatusColor(item.status).color }"
              >
                {{ formatWeight(item.totalStock) }}
              </p>
            </div>
          </div>
          <div class="card-body-1 row mt-0">
            <div class="col-6">
              <nuxt-link
                :to="`/inventories/view-inventory/${item._id}`"
                class="list-action-1 mx-3 black--text"
                title="View"
              >
                <i class="fas fa-eye me-1"></i> View
              </nuxt-link>
            </div>
            <div class="col-6 text-end">
              <InStockInventoryAnalytics
                :data="{
                  inventories: item.inventories,
                  products: productslistAll.filter(
                    (product) => product.status === 'IN_STOCK'
                  ),
                }"
                :title="item.name + ' Today in stock'"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row gx-3">
      <div class="row gx-3">
        <v-card flat rounded="xl" class="pa-4 mb-10">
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
          </div>
          <div class="table-responsive">
            <v-data-table
              :headers="headers"
              hide-default-footer
              :items="productsCardList"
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
              <template #[`item.newStockAlert`]="{ item }">
                {{ formatWeight(item.lowStockAlert) }}
              </template>
              <template #[`item.totalStock`]="{ item }">
                {{ formatWeight(item.totalStock) }}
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
  </div>
</template>

<script>
import { formatWeight } from "~/utils/utils";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Inventory / In Stock Products");
  },
  head() {
    return {
      title: "All Deliveries",
      script: [],
    };
  },
  data() {
    return {
      loading: false,
      search: "",
      inventory: {},
      inventoryAnalytics: [],
      productsList: [],
      productslistAll: [],
      productsCardList: [],
      page: 1,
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
          value: "creator.fullName",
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
  methods: {
    formatWeight(weight) {
      if (weight < 1000) {
        return weight.toFixed(2) + "g";
      } else {
        return (weight / 1000).toFixed(4) + "kg";
      }
    },
    afterUpdateDate(selectedDate) {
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
    getStatusColor(status) {
      switch (status) {
        case "IN_STOCK":
          return { color: "#00b159", image: 1 }; // green
        case "LOW_STOCK":
          return { color: "#FF9800", image: 2 }; // orange
        case "OUT_OF_STOCK":
          return { color: "#F44336", image: 3 }; // red
        default:
          return "#000"; // fallback color
      }
    },
    async getData() {
      this.loading = true;
      this.date = this.date;
      const [productRes, productAllRes] = await Promise.all([
        this.$axios.get(
          `/api/v1/product?page=${this.page}&limit=${this.limit}&deleted=false&status=IN_STOCK&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
        ),
        this.$axios.get(
          `/api/v1/product?page=${this.page}&limit=${this.limit}&deleted=false&status=IN_STOCK`
        ),
      ]);
      try {
        this.loading = false;
        this.productslistAll = productRes.data.products;
        this.productsCardList = productAllRes.data.products;
        this.inventoryAnalytics = productRes.data.products.map((product) => {
          return {
            productId: product._id,
            productName: product.name,
            inventories: product.inventories || [],
          };
        });

        // Filter to show only orders within original selected range
        const originalStart = new Date(this.originalStart);
        const originalEnd = new Date(this.originalEnd);
        originalStart.setHours(0, 0, 0, 0);
        originalEnd.setHours(23, 59, 59, 999);
        this.productsList = this.productslistAll.filter((product) => {
          const createdAt = new Date(product.createdAt);
          return createdAt >= originalStart && createdAt <= originalEnd;
        });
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

        const previousPeriodProducts = this.productsAllList.filter(
          (product) => {
            const createdAt = new Date(product.createdAt);
            return createdAt >= previousStart && createdAt <= previousEnd;
          }
        );
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style></style>
