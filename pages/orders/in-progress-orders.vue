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
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">In-progress Today</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="In-progress Today"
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
            <p class="card-header-text-1 text-dark mb-2">
              In-progress This Month
            </p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="In-progress This Month"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">9,825</p>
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
            <p class="card-header-text-1 text-dark mb-2">
              In-progress Last Month
            </p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <img
                src="/images/drivers-icon-1.webp"
                width="40"
                height="40"
                alt="In-progress Last Month"
                class="d-block mw-100 h-auto"
              />
              <p class="title-1 ms-3">7,825</p>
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
              <div
                class="form-group position-relative search-input-group h-100"
              >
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
              style="width: 100%;"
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
                      >302011</a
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
                  <td>$100.00</td>
                  <td>Driver 2</td>
                  <td>14 Jan 2025<br />Yesterday</td>
                  <td>2:34 pm</td>
                  <td><span class="badge badge-orange-1">In-progress</span></td>
                  <td>
                    <div class="list-actions">
                      <a
                        href="order-details.php"
                        class="list-action-1"
                        title="Edit"
                        ><i class="fas fa-pencil"></i
                      ></a>
                      <a
                        href="javascript:"
                        class="di-opener list-action-1"
                        title="View"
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
import DatepickerComponent from '~/components/DatepickerComponent.vue';
export default {
  layout: 'dashboard',
  beforeCreate() {
    this.$store.commit('page/updateTitle', 'Orders / In-progress Orders');
  },
  components: {
    DatepickerComponent,
  },
  data() {
    return {
      search: '',
      list: [
        {
          _id: '1',
          fullName: 'John Henry',
          device: 'Samsun galaxy 10',
        },
        {
          _id: '2',
          fullName: 'Noah John',
          device: 'Google Pixels',
        },
      ],
    };
  },
};
</script>

<style></style>
