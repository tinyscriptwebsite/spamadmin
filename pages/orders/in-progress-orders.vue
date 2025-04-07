<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <datepicker-component @update="afterUpdateDate" />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <create-order />
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Order In-progress</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="Order In-progress"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">530</p>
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
                class="text-link-1 opacity-75 border-0 slider-1-opener"
                data-id="#charts-1"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">In-progress Collection</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="In-progress Collection"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">530</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-red-1">- 22%</p>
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
                class="text-link-1 opacity-75 border-0 slider-1-opener"
                data-id="#charts-2"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">In-progress Delay</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="In-progress Delay"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">530</p>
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
                class="text-link-1 opacity-75 border-0 slider-1-opener"
                data-id="#charts-3"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">In-progress Roll-over</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="In-progress Delay"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">30</p>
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
                class="text-link-1 opacity-75 border-0 slider-1-opener"
                data-id="#charts-4"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>

      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-3">
              <v-text-field
                type="text"
                prefix="🔍"
                placeholder="Search..."
                id="to-search"
                outlined
                hide-details
                dense
                class="rounded-lg"
                v-model="search"
              />
            </div>
            <!-- <div class="cc-header-1-col col-3">
              <all-order-status-selector @update="afterSelectOrderStatus" />
            </div> -->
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
                  'badge badge-red-1': item.status.includes('CANCELLED'),
                  'badge badge-yellow-1': item.status.includes('PROGRESS'),
                  'badge badge-green-1': item.status.includes('DELIVERED'),
                  'badge badge-blue-1': item.status.includes('PENDING'),
                }"
              >
                {{ item.status.replaceAll("_", " ") }}
              </span>
            </template>
            <template #[`item.product`]="{ item }">
              <div>
                {{ item.product?.name }}
                <br />
                {{ item.orderQuantity }} gm
              </div>
            </template>
            <template #[`item.createdAt`]="{ item }">
              {{ new Date(item.createdAt).toDateString("ca") }} <br />
              <!-- {{ $timeAgo.format(new Date(item.updatedAt)) }} -->
            </template>
            <template #[`item.orderQuantity`]="{ item }">
              {{ item.orderQuantity }} gm
            </template>
            <template #[`item.orderId`]="{ item }">
              <div class="dt-type-numeric dtr-control">
                <nuxt-link
                  :to="`/orders/details/${item._id}`"
                  class="order-id-text-1 text-decoration-none d-block"
                  >{{ item.orderId }}</nuxt-link
                >
                <div class="d-flex align-center justify-start pa-1">
                  <blocked-history
                    v-if="item.driver && item.driver?.blocked"
                    :items="item.driver.blockHistory"
                  />

                  <complaint
                    v-if="item.hasComplaint"
                    showingStyle="icon"
                    :defaultQuery="`?order=${item._id}`"
                  />
                </div>
              </div>
            </template>
            <template #[`item.orderAmount`]="{ item }">
              ${{ item.orderAmount }}
            </template>
            <template #[`item.ETA`]="{ item }">
              <div>
                <p>Approximate Arrival</p>
                {{ item.ETA }}
              </div>
            </template>

            <template #[`item.customer`]="{ item }">
              <div>
                <a
                  href="javascript:"
                  class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75"
                  >{{ item?.client?.fullName }}</a
                >
                {{ item?.client?.address }}
              </div>
            </template>
            <template #[`item.creator`]="{ item }">
              <div>
                <a
                  href="javascript:"
                  class="text-black fw-medium mb-1 d-table opacity-75"
                  >{{ item?.creator?.role }}</a
                >
                {{ item?.creator?.fullName }}
              </div>
            </template>
            <template #[`item.actions`]="{ item }">
              <div class="d-flex align-center justify-space-between">
                <chat-with-person
                  v-if="item.driver"
                  :orderId="item._id"
                  :name="item.driver.fullName"
                />
                <nuxt-link
                  :to="'/orders/details/' + item._id"
                  class="list-action-1 mx-1"
                  title="View"
                  ><i class="fas fa-eye"></i
                ></nuxt-link>
                <delete-order :id="item._id" :reloadRequired="false" @update="getData" />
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
    this.$store.commit("page/updateTitle", "Orders / In-progress");
  },
  head() {
    return {
      title: "In-progress",
    };
  },
  data() {
    return {
      loading: false,
      list: [],
      page: 1,
      limit: 500,
      pageCount: 0,
      date: undefined,
      orderStatusQuery: "",
      search: "",
      headers: [
        {
          text: "Order No.",
          value: "orderId",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Product",
          value: "product",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Order Date",
          value: "createdAt",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Created By",
          value: "creator",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Customer",
          value: "customer",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Driver",
          value: "driver.fullName",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Price",
          value: "orderAmount",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Received",
          value: "paidCollection",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Collection",
          value: "unpaidCollection",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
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
          class: "text-no-wrap subtitle-1",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "ETA",
          value: "ETA",
          sortable: true,
          align: "start",
          sortable: true,
          class: "text-no-wrap subtitle-1",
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
  methods: {
    afterUpdateDate(e) {
      this.date = e;
      this.getData();
    },
    getData() {
      this.list = [];
      this.renderTable += 1;
      this.loading = true;
      this.$axios({
        url: `/api/v1/order?page=${this.page}&limit=${this.limit}&status[in]=ORDER_IN_PROGRESS,IN_PROGRESS_COLLECTION,IN_PROGRESS_DELAY,IN_PROGRESS_ROLL_OVER`,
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
