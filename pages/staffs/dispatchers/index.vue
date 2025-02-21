<template>
  <div class="row">
    <div class="row gx-3">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <datepicker-component />
        </div>
      </div>
      <div class="col-2 mb-3 ms-auto">
        <div class="form-group h-100">
          <select id="headdrivers" class="head-dr-dropdown form-select w-100">
            <option value="2" data-dp="/images/dp-2.webp" data-status="offline">
              Dispatcher 2
            </option>
            <option value="1" data-dp="/images/dp-1.webp" data-status="online">
              Dispatcher 1
            </option>
            <option value="3" data-dp="/images/dp-3.webp" data-status="online">
              Dispatcher 3
            </option>
            <option value="4" data-dp="/images/dp-4.webp" data-status="online">
              Dispatcher 4
            </option>
          </select>
        </div>
      </div>
      <div class="col-2 mb-3">
        <add-dispatcher @update="getDispatchers" />
        <!-- <a
          href="javascript:"
          class="btn-blue-1 text-decoration-none dis-add-opener d-table ms-auto w-100 text-center"
          ><i class="fas fa-plus me-1"></i> Add Dispatcher</a
        > -->
      </div>
    </div>
    <div class="row gx-3 row-cols-lg-5">
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Salary</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">$53K</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ts-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ts-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Orders</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">9,825</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-red-1">- 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#to-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#to-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Sold Amount</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">$100</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#tsa-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#tsa-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">
              Product Sold Quantity
            </p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">980 kg</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#psq-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#psq-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
      <div class="col mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Added Product</p>
            <div
              class="card-header-img-holder col-6 d-inline-flex align-items-center"
            >
              <p class="title-1">320</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p class="card-header-text-2 text-green-1">+ 22%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ap-timeline"
                ><i class="fas fa-eye me-1"></i> View</a
              >
            </div>
            <div class="col-6 text-end">
              <a
                href="javascript:"
                class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ap-charts"
                ><i class="fas fa-chart-simple me-1"></i> Analytics</a
              >
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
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
                <a
                  href="javascript:"
                  class="to-filter-1-btn to-activity-filter-btn"
                  >Available</a
                >
                <a
                  href="javascript:"
                  class="to-filter-1-btn to-activity-filter-btn"
                  >Unavailable</a
                >
                <a
                  href="javascript:"
                  class="to-filter-1-btn to-activity-filter-btn"
                  >Suspended</a
                >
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
                  <th>Name</th>
                  <th>Area Code</th>
                  <th>Drivers</th>
                  <th>Last Activity</th>
                  <th>Starting Date</th>
                  <th>Total Hours</th>
                  <th>Salary</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody v-if="loading">
                <tr>
                  <td colspan="10">
                    <v-progress-linear indeterminate height="10" rounded color="blue" />
                  </td>
                </tr>
              </tbody>
                <tbody v-else-if="!loading && list.length > 0">
                <tr v-for="item in list" :key="item._id">
                  <td>
                    <span class="text-black">{{ item.fullName }}</span><br />
                    {{ item.phone }}
                  </td>
                  <td>
                    {{
                      item.workingArea?.length > 0 ? `${item.workingArea?.length}+` : 0
                    }}
                    <!-- <a
                      href="javascript:"
                      class="list-action-1 slider-1-opener"
                      data-id="#area-code-slider"
                      title="View Area Codes"
                      ><i class="fas fa-eye"></i
                    ></a> -->
                    <area-code-review :area="item.workingArea" />
                  </td>
                  <td>
                    10+
                    <a
                      href="javascript:"
                      class="list-action-1 slider-1-opener"
                      data-id="#drivers-slider"
                      title="View Drivers"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </td>
                  <td>
                    15 Jan 2025<br />
                    Today at 11:30 am
                  </td>
                  <td>12 Dec 2023</td>
                  <td>{{ item.totalHours }}</td>
                  <td>{{ item.salary }}</td>
                  <td><span class="badge" :class="item.isLive ? 'badge-green-1' : 'badge-red-1'">{{ item.isLive ? 'Available' : 'Not Available' }}</span></td>
                  <td>
                    <div class="list-actions">
                      <nuxt-link
                        :to="`/staffs/dispatchers/details/${item._id}`"
                        class="list-action-1"
                        title="View"
                        ><i class="fas fa-eye"></i
                      ></nuxt-link>
                      <!-- <a
                        href="dispatcher-details.php"
                        class="list-action-1"
                        title="View"
                        ><i class="fas fa-eye"></i
                      ></a> -->
                      <!-- <a
                        href="javascript:"
                        data-bs-toggle="modal"
                        data-bs-target="#proddeletemodal"
                        class="list-action-1 text-red-1"
                        title="Delete"
                        ><i class="fas fa-trash-alt"></i
                      ></a> -->
                      <!-- <delete-dispatcher :id="item._id" /> -->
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
export default {
  layout: 'dashboard',
  beforeCreate() {
    this.$store.commit('page/updateTitle', 'Staffs / Dispatchers');
  },
  head() {
      return {
        title: "Staffs / Dispatchers",
        link: [
          {
            rel: "stylesheet",
            href: "https://unpkg.com/dropzone@5/dist/min/dropzone.min.css",
          },
        ],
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
          src: "http://localhost:4555/js/dropzone.min.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "https://unpkg.com/dropzone@5/dist/min/dropzone.min.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js-code/drivers.js",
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
      loading: false,
      list: [],
      renderTable: 1,
      page: 1,
      limit: 500,
    };
    
  },
  created() {
    this.getDispatchers();
  },
  methods: {
    getDispatchers() {
      this.list = [];
      this.renderTable += 1;
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/dispatcher?page=${this.page}&limit=${this.limit}&deleted=false`,
        method: "get"
      })
        .then((response) => {
          this.loading = false;
          //console.log(loading)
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
