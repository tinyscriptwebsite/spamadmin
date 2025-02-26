<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <DatepickerComponent />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <create-order />
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <p class="card-header-text-1 text-green-1 mb-2">Delivered</p>
            <div class="card-header-img-holder col-3">
              <img
                src="/images/delivered-icon-1.webp"
                width="40"
                height="40"
                alt="Delivered"
                class="d-block mw-100 h-auto"
              />
            </div>
            <div class="card-header-cntnt-holder col-9 text-end">
              <p class="title-1">17,825</p>
              <p class="card-header-text-2 text-green-1">+22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75">View Products</a>
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#ao-delivered"
                >Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <p class="card-header-text-1 text-blue-1 mb-2">Pending Delivery</p>
            <div class="card-header-img-holder col-3">
              <img
                src="/images/pending-deliveries-icon-1.webp"
                width="40"
                height="40"
                alt="Pending Delivery"
                class="d-block mw-100 h-auto"
              />
            </div>
            <div class="card-header-cntnt-holder col-9 text-end">
              <p class="title-1">17,825</p>
              <p class="card-header-text-2 text-red-1">-25%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75">View Products</a>
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#ao-pd"
                >Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <p class="card-header-text-1 text-orange-1 mb-2">In-progress Delivery</p>
            <div class="card-header-img-holder col-3">
              <img
                src="/images/in-progress-deliveries-icon-1.webp"
                width="40"
                height="40"
                alt="In-progress Delivery "
                class="d-block mw-100 h-auto"
              />
            </div>
            <div class="card-header-cntnt-holder col-9 text-end">
              <p class="title-1">17,825</p>
              <p class="card-header-text-2 text-green-1">+49%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75">View Products</a>
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#ao-ipd"
                >Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row">
            <p class="card-header-text-1 text-red-1 mb-2">Cancelled Delivery</p>
            <div class="card-header-img-holder col-3">
              <img
                src="/images/cancelled-icon-1.webp"
                width="41"
                height="40"
                alt="Cancelled Delivery"
                class="d-block mw-100 h-auto"
              />
            </div>
            <div class="card-header-cntnt-holder col-9 text-end">
              <p class="title-1">17,825</p>
              <p class="card-header-text-2 text-green-1">+1.9%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75">View Products</a>
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener"
                data-id="#ao-cd"
                >Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Order Quantity
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">1,000 gm</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Order Amount
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">$825</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Received Amount
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">$55</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Collection Amount
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">$20</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Roll Over
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">$20</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-2 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center">
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Complaints
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">10</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-9">
              <div class="form-group position-relative search-input-group h-100">
                <input
                  type="text"
                  class="form-control shadow-none search-input h-100"
                  placeholder="Search..."
                  id="to-search"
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
            <div class="cc-header-1-col col-3">
              <select
                name=""
                id="ordersactivityfilter"
                class="head-dr-dropdown form-select w-100"
              >
                <option value="">Order In-progress</option>
                <option value="">In-progress Collection</option>
                <option value="">In-progress Delay</option>
                <option value="">Pending Order</option>
                <option value="">Pending Delay</option>
                <option value="">Pending Collection</option>
                <option value="">Pending Rollover</option>
                <option value="">Delivered On-time</option>
                <option value="">Delivered Delayed</option>
                <option value="">Delivered Rollover</option>
                <option value="">Cancelled</option>
              </select>
            </div>
          </div>
          <div class="cc-body-1 ad-to-table-holder">
            <v-progress-linear
              v-if="loading"
              indeterminate
              height="10"
              rounded
              color="blue"
            />
            <table
              id="ad-to-table"
              class="display nowrap orders-table ad-to-table"
              style="width: 100%"
            >
              <thead>
                <tr>
                  <th>Order No.</th>
                  <th>Product</th>
                  <th>Order Date</th>
                  <th>Created By</th>
                  <th>Customer</th>
                  <th>Driver</th>
                  <th>Price</th>
                  <th>Received</th>
                  <th>Collection</th>
                  <th>Order Status</th>
                  <th>ETA</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in list" :key="item._id">
                  <td>
                    <a
                      href="order-details.php"
                      class="order-id-text-1 text-decoration-none"
                      >{{ item.orderId }}</a
                    >
                  </td>
                  <td>
                    <!-- {{ item?.product?.name }}<br /> -->
                    Product F <br />
                    <span class="opacity-75">0.90gm</span>
                  </td>
                  <td>
                    {{ new Date(item?.createdAt).toDateString() }}
                  </td>
                  <td>
                    {{ item?.creator?.role || "-" }}
                    <a
                      href="javascript:"
                      class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75"
                      >{{ item?.creator?.fullName || "-" }}</a
                    >
                  </td>
                  <td>
                    <a
                      href="javascript:"
                      class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75"
                      >{{ item?.client?.fullName || "-" }}</a
                    >
                    {{ item?.client?.phone || "-" }}
                  </td>
                  <td>{{ item?.driver?.fullName || "-" }}</td>
                  <td>$0</td>
                  <td>$0</td>
                  <td>$0</td>
                  <td>
                    <!-- <span
                      v-if="item.status === 'DELIVERED'"
                      class="badge badge-green-1"
                      >{{ item.status }}</span
                    >
                    <span
                      v-else-if="item.status === 'PENDING'"
                      class="badge badge-yellow-1"
                      >{{ item.status }}</span
                    >
                    <span
                      v-else-if="item.status === 'QUEUE'"
                      class="badge badge-blue-1"
                      >{{ item.status }}</span
                    > -->

                    <span class="badge badge-blue-1">{{ item.status }}</span>
                  </td>
                  <td>
                    <p v-if="item.ETA">
                      Approximate Arrival <br />
                      {{ item.ETA || "-" }}
                    </p>
                    <p v-else>Calculating</p>
                  </td>
                  <td>
                    <div class="list-actions">
                      <a class="di-opener list-action-1" title="View"
                        ><i class="fas fa-eye"></i
                      ></a>
                      <delete-order :id="item._id" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DatepickerComponent from "~/components/DatepickerComponent.vue";
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Orders / All Orders");
  },
  components: {
    DatepickerComponent,
  },
  head() {
    return {
      title: "All Orders",
      script: [
        {
          src: "http://localhost:4555/js/dataTables.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js/dataTables.responsive.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js/responsive.dataTables.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js/moment.min.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js/daterangepicker.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js-code/all-order.js",
          type: "text/javascript",
          defer: true,
        },
      ],
    };
  },
  data() {
    return {
      loading: false,
      list: [],
      page: 1,
      limit: 500,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    getData() {
      this.list = [];
      this.renderTable += 1;
      this.loading = true;
      this.$axios({
        url: `/api/v1/order?page=${this.page}&limit=${this.limit}&deleted=false`,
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
