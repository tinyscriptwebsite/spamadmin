<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <datepicker-component @update="afterUpdateDate" />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <add-inventory @update="getData" />
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Today Out of stock</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/inventory-icon-4.webp"
                width="40"
                height="40"
                alt="Today Out of stock"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">530 kg</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75 border-0"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 border-0 charts-slider-1-opener"
                onclick="$('#d-stat-today-tab').trigger('click');"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">This Month Out of stock</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/inventory-icon-4.webp"
                width="40"
                height="40"
                alt="This Month Out of stock"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">9,825 kg</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75 border-0"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 border-0 charts-slider-1-opener"
                onclick="$('#d-stat-tm-tab').trigger('click');"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Last Month Out of Stock</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/inventory-icon-4.webp"
                width="40"
                height="40"
                alt="Last Month Out of Stock"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">7,825 kg</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75 border-0"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 border-0 charts-slider-1-opener"
                onclick="$('#d-stat-lm-tab').trigger('click');"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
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
              ${{ item?.soldAmount }}
            </template>
            <template #[`item.soldQuantity`]="{ item }">
              {{ Number(item?.soldQuantity / 1000).toFixed(3) }} kg
            </template>
            <template #[`item.newStockAlert`]="{ item }">
              {{ Number(item.lowStockAlert / 1000).toFixed(3) }} kg
            </template>
            <template #[`item.totalStock`]="{ item }">
              {{ Number(item.totalStock / 1000).toFixed(5) }} kg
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
              <span v-if="item?.status === 'IN_STOCK'" class="badge badge-green-1"
                >In Stock</span
              >
              <span v-if="item?.status === 'LOW_STOCK'" class="badge badge-orange-1"
                >Low Stock</span
              >
              <span v-if="item?.status === 'OUT_OF_STOCK'" class="badge badge-red-1"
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
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Inventory / Out of Stock Products");
  },
  head() {
    return {
      title: "Out of Stock Products",
      script: [],
    };
  },
  data() {
    return {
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
          value: "creator.fullName",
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
  created() {
    this.getData();
  },
  methods: {
    afterUpdateDate(e) {
      this.date = e;
    },
    getData() {
      this.list = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/product?page=${this.page}&limit=${this.limit}&deleted=false&status=OUT_OF_STOCK`, // &createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}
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
