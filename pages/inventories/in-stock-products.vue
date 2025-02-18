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
          class="btn-blue-1 text-decoration-none d-table ms-auto inv-add-opener"
          ><i class="fas fa-plus me-1"></i> Add Inventory</a
        >
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Today In stock</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/inventory-icon-4.webp"
                width="40"
                height="40"
                alt="Today In stock"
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
            <p class="card-header-text-1 text-dark mb-2">This Month In stock</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/inventory-icon-4.webp"
                width="40"
                height="40"
                alt="This Month In stock"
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
            <p class="card-header-text-1 text-dark mb-2">Last Month In Stock</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <img
                src="/images/inventory-icon-4.webp"
                width="40"
                height="40"
                alt="Last Month In Stock"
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
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-12">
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
          </div>
          <div class="cc-body-1 ad-to-table-holder">
            <table
              id="ad-to-table"
              class="display nowrap orders-table ad-to-table"
              style="width: 100%"
            >
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Added</th>
                  <th>Sold Quantity</th>
                  <th>Sold Amount</th>
                  <th>Purchased Amount</th>
                  <th>Selling Price</th>
                  <th>In-Stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in list" :key="item._id">
                  <td>
                    <a href="view-inventory.php" class="text-decoration-none text-black"
                      >Product F</a
                    ><br />
                    <span class="opacity-75">0.90gm</span>
                  </td>
                  <td>
                    {{ item.fullName }}<br />
                    29 Dec 2022
                  </td>
                  <td>10 kg</td>
                  <td>$100</td>
                  <td>$121.00</td>
                  <td>$50.00</td>
                  <td>10 kg</td>
                  <td>
                    <div class="list-actions">
                      <a
                        href="javascript:"
                        class="list-action-1 inv-editor-opener"
                        title="Edit"
                        ><i class="fas fa-pencil"></i
                      ></a>
                      <a
                        href="javascript:"
                        data-bs-toggle="modal"
                        data-bs-target="#proddeletemodal"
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
    this.$store.commit("page/updateTitle", "Inventory / In Stock Products");
  },
  components: {
    DatepickerComponent,
  },
  head() {
    return {
      title: "All Deliveries",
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
          src: "http://localhost:4555/js-code/all-deliveries.js",
          type: "text/javascript",
          defer: true,
        },
        // {
        //   src: "http://localhost:4555/js/custom.js",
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
