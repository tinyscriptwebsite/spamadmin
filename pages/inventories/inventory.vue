<template>
  <div>
    <div class="d-flex align-center justify-space-between">
      <datepicker-component @update="afterUpdateDate" />
      <add-inventory @update="getData" />
    </div>
    <div class="row gx-3">
      <!-- <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center mb-2">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-0">Purchased Inventory Cost</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 ao-analytics-opener opacity-75"
                data-id="#ic-timeline"
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-9">
              <p class="title-1">$500</p>
            </div>
            <div class="col-3 text-end">
              <p class="card-header-text-2 text-green-1">+22%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center mb-2">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-0">
                Purchased Inventory Quantity
              </p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 ao-analytics-opener opacity-75"
                data-id="#pq-timeline"
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-9">
              <p class="title-1">2 kg</p>
            </div>
            <div class="col-3 text-end">
              <p class="card-header-text-2 text-green-1">+22%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center mb-2">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-0">Inventory Sold Amount</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 ao-analytics-opener opacity-75"
                data-id="#sa-timeline"
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-9">
              <p class="title-1">$4,000</p>
            </div>
            <div class="col-3 text-end">
              <p class="card-header-text-2 text-green-1">+22%</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center mb-2">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-0">Inventory Sold Quantity</p>
            </div>
            <div class="col-3 text-end">
              <a
                href="javascript:"
                class="text-link-1 ao-analytics-opener opacity-75"
                data-id="#sq-timeline"
                >View</a
              >
            </div>
          </div>
          <div class="card-body-1 row align-items-center">
            <div class="col-9">
              <p class="title-1">2 kg</p>
            </div>
            <div class="col-3 text-end">
              <p class="card-header-text-2 text-green-1">+22%</p>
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
              <p class="card-header-text-1 text-green-1 mb-2 d-block w-100">In Stock</p>
              <img
                src="/images/inventory-icon-1.webp"
                width="40"
                height="40"
                alt="In Stock"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3 text-green-1">245 kg</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <a
                href="javascript:"
                class="d-table ms-auto me-0 text-link-1 opacity-75 ao-analytics-opener border-0 mb-1"
                data-id="#is-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
              <a
                href="view-inventory.php"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1"
                ><i class="fas fa-triangle-exclamation me-1"></i> Low Stock Alert: 30kg</a
              >
              <a
                href="in-stock-products.php"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0"
                ><i class="fas fa-eye me-1"></i> View Products</a
              >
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
              <p class="card-header-text-1 text-orange-1 mb-2 d-block w-100">Low Stock</p>
              <img
                src="/images/inventory-icon-2.webp"
                width="40"
                height="40"
                alt="Low Stock"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3 text-orange-1">40 kg</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <a
                href="javascript:"
                class="d-table ms-auto me-0 text-link-1 opacity-75 ao-analytics-opener border-0 mb-1"
                data-id="#ls-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
              <a
                href="view-inventory.php"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1"
                ><i class="fas fa-triangle-exclamation me-1"></i> Low Stock Alert: 30kg</a
              >
              <a
                href="low-stock-products.php"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0"
                ><i class="fas fa-eye me-1"></i> View Products</a
              >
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
              <p class="card-header-text-1 text-red-1 mb-2 d-block w-100">Out of Stock</p>
              <img
                src="/images/inventory-icon-3.webp"
                width="40"
                height="40"
                alt="Out of Stock"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3 text-red-1">0 kg</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <a
                href="javascript:"
                class="d-table ms-auto me-0 text-link-1 opacity-75 ao-analytics-opener border-0 mb-1"
                data-id="#os-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
              <a
                href="view-inventory.php"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0 mb-1"
                ><i class="fas fa-triangle-exclamation me-1"></i> Low Stock Alert: 30kg</a
              >
              <a
                href="out-stock-products.php"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0"
                ><i class="fas fa-eye me-1"></i> View Products</a
              >
            </div>
          </div>
        </div>
      </div> -->

      <div class="row gx-3">
        <v-card flat rounded="xl" class="pa-4 my-10">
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
              {{ Number(item?.product?.soldQuantity / 1000).toFixed(3) }} kg
            </template>
            <template #[`item.addedBy`]="{ item }">
              {{ item?.creator?.fullName }}
            </template>
            <template #[`item.newStockAlert`]="{ item }">
              {{ Number(item?.lowStockAlert / 1000).toFixed(3) }} kg
            </template>
            <template #[`item.added`]="{ item }">
              {{ Number(item?.totalStock / 1000).toFixed(5) }} kg
            </template>
            <!-- <template #[`item.product`]="{ item }">
              <v-btn
                depressed
                :to="'/inventories/view-inventory/' + item._id"
                class="text-decoration-none text-black transparent"
                >{{ item.product?.name }}</v-btn
              >
            </template> -->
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
            <!-- <template #[`item.actions`]="{ item }">
              <div class="list-actions"> -->
                <!-- <nuxt-link
                  :to="`/inventories/view-inventory/${item._id}`"
                  class="list-action-1"
                  title="View"
                  ><i class="fas fa-eye"></i
                ></nuxt-link> -->
                <!-- <delete-inventory :id="item._id" @update="getData" /> -->
              <!-- </div>
            </template> -->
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
        </v-card>
      </div>
    </div>
  </div>
</template>

<script>
import AddInventory from "~/components/AddInventory.vue";
export default {
  components: { AddInventory },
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
          text: "Added",
          value: "added",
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
        // {
        //   text: "Action",
        //   value: "actions",
        //   sortable: true,
        //   groupable: true,
        //   filterable: true,
        //   class: "text-no-wrap subtitle-1 ",
        //   cellClass: ["text-no-wrap"],
        // },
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
