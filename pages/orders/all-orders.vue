<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <DatepickerComponent />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <a
          href="javascript:"
          class="btn-blue-1 text-decoration-none d-table ms-auto co-slider-opener"
          ><i class="fas fa-plus me-1"></i> Create Order</a
        >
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
            <div class="cc-header-1-col col-6">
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
            <div class="cc-header-1-col col-6">
              <div class="to-filters-1 to-activity-filters w-100">
                <a
                  href="javascript:"
                  class="to-filter-1-btn to-activity-filter-btn active"
                  >All</a
                >
                <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn"
                  >Pending</a
                >
                <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn"
                  >In-progress</a
                >
                <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn"
                  >Delivered</a
                >
                <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn"
                  >Cancelled</a
                >
              </div>
            </div>
          </div>
          <div class="cc-body-1 ad-to-table-holder">
            <table
              id="ad-to-table"
              class="display nowrap orders-table ad-to-table"
              style="width: 100%"
            >
              <thead>
                <tr>
                  <th>Order No.</th>
                  <th>Product</th>
                  <th>Customer</th>
                  <th>Price</th>
                  <th>Driver</th>
                  <th>ETA</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in list" :key="item._id">
                  <td>
                    <a
                      href="order-details.php"
                      class="order-id-text-1 text-decoration-none"
                      >302012</a
                    >
                  </td>
                  <td>
                    {{ item.device }}<br />
                    <span class="opacity-75">0.90gm</span>
                  </td>
                  <td>
                    <a
                      href="javascript:"
                      class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75"
                      >{{ item.fullName }}</a
                    >
                    +1 654-2122-033
                  </td>
                  <td>$121.00</td>
                  <td>Driver 1</td>
                  <td>15 Jan 2025<br />Today</td>
                  <td>11:30 pm</td>
                  <td><span class="badge badge-green-1">Delivered</span></td>
                  <td>
                    <div class="list-actions">
                      <a href="order-details.php" class="list-action-1" title="Edit"
                        ><i class="fas fa-pencil"></i
                      ></a>
                      <a href="javascript:" class="di-opener list-action-1" title="View"
                        ><i class="fas fa-eye"></i
                      ></a>
                      <a
                        href="javascript:"
                        data-bs-toggle="modal"
                        data-bs-target="#orderdeletemodal"
                        class="list-action-1 text-red-1"
                        title="Delete"
                        ><i class="fas fa-trash-alt"></i
                      ></a>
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
        // {
        //   src: "http://localhost:4555/js/dropzone.min.js",
        //   type: "text/javascript",
        //   defer: true,
        // },
        // {
        //   src: "https://unpkg.com/dropzone@5/dist/min/dropzone.min.js",
        //   type: "text/javascript",
        //   defer: true,
        // },
      ],
    };
  },
  data() {
    return {
      search: "",
      list: [
        {
          _id: "1",
          fullName: "John Henry",
          device: "Samsun galaxy 10",
        },
        {
          _id: "2",
          fullName: "Noah John",
          device: "Google Pixels",
        },
      ],
    };
  },
};
</script>

<style></style>
