<template>
    <div>
      <div class="row gx-3 align-items-center">
                <div class="col-3 mb-3">
                    <div class="form-group h-100">
                      <DatepickerComponent />
                    </div>
                </div>
                <div class="col-9 mb-3 text-end">
                    <a href="add-client.php" class="btn-blue-1 text-decoration-none d-table ms-auto inv-add-opener"><i class="fas fa-plus me-1"></i> Add Client</a>
                </div>
            </div>
            <div class="row gx-3">
                <div class="col-4 mb-3">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row align-items-center">
                            <p class="card-header-text-1 text-blue-1 mb-2">New Clients</p>
                            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
                                <img src="/images/client-icon-1.png" width="40" height="40" alt="New Clients" class="d-block mw-100 h-auto">
                                <p class="title-1 ms-3">503</p>
                            </div>
                            <div class="card-header-cntnt-holder col-6 text-end">
                                <p class="card-header-text-2 text-red-1">-22%</p>
                            </div>
                        </div>
                        <div class="card-body-1 row">
                            <div class="col-6">
                                <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75" data-id="#nc-timeline"><i class="fas fa-eye me-1"></i> View</a>
                            </div>
                            <div class="col-6 text-end">
                                <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#is-charts"><i class="fas fa-chart-simple me-1"></i> Analytics</a>
                            </div>
                        </div>
                    </div>                    
                </div>
                <div class="col-4 mb-3">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row align-items-center">
                            <p class="card-header-text-1 text-green-1 mb-2">Active Clients</p>
                            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
                                <img src="/images/client-icon-2.png" width="40" height="40" alt="Active Clients" class="d-block mw-100 h-auto">
                                <p class="title-1 ms-3">9,825</p>
                            </div>
                            <div class="card-header-cntnt-holder col-6 text-end">
                                <p class="card-header-text-2 text-green-1">+22%</p>
                            </div>
                        </div>
                        <div class="card-body-1 row">
                            <div class="col-6">
                                <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#ac-timeline"><i class="fas fa-eye me-1"></i> View</a>
                            </div>
                            <div class="col-6 text-end">
                                <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#ls-charts"><i class="fas fa-chart-simple me-1"></i> Analytics</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-4 mb-3">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row align-items-center">
                            <p class="card-header-text-1 text-orange-1 mb-2">Inactive Clients</p>
                            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
                                <img src="/images/client-icon-3.png" width="40" height="40" alt="Inactive Clients" class="d-block mw-100 h-auto">
                                <p class="title-1 ms-3">7,825</p>
                            </div>
                            <div class="card-header-cntnt-holder col-6 text-end">
                                <p class="card-header-text-2 text-green-1">+22%</p>
                            </div>
                        </div>
                        <div class="card-body-1 row">
                            <div class="col-6">
                                <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#ic-timeline"><i class="fas fa-eye me-1"></i> View</a>
                            </div>
                            <div class="col-6 text-end">
                                <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#os-charts"><i class="fas fa-chart-simple me-1"></i> Analytics</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-12">
                    <div class="card rounded-4 p-3 h-100">
                        <div class="cc-header-1 row align-items-center">
                            <div class="cc-header-1-col col-6">
                                <div class="form-group position-relative search-input-group h-100">
                                    <input type="text" class="form-control shadow-none search-input h-100" placeholder="Search..." id="to-search">
                                    <img src="/images/Icon-search.svg" width="15" height="16" alt="🔍" class="search-input-icon"/>
                                </div>
                            </div>
                            <div class="cc-header-1-col col-6">
                                <div class="to-filters-1 to-activity-filters w-100">
                                    <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn active">All</a>
                                    <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn">New</a>
                                    <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn">Active</a>
                                    <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn">Inactive</a>
                                </div>
                            </div>
                        </div>
                        <div class="cc-body-1 ad-to-table-holder">
                            <table id="ad-to-table" class="display nowrap orders-table ad-to-table">
                                <thead>
                                    <tr>
                                        <th>Client</th>
                                        <th>Address</th>
                                        <th>Date</th>
                                        <th>Total Orders</th>
                                        <th>Total Spending</th>
                                        <th>Total Quantity</th>
                                        <th>Last Order Quantity</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                  <tr v-for="item in list" :key="item._id">
                                        <td class="text-blue-1 fw-semibold">{{ item.fullName }}</td>
                                        <td>{{ item.address }}, {{ item.city }}, {{ item.country }}</td>
                                        <td>
                                          {{ new Date(item.createdAt).toLocaleString("en") }}
                                        </td>
                                        <td>{{ item.totalOrders }}</td>
                                        <td>{{ item.totalSpending }}</td>
                                        <td>{{ item.totalQuantity }}</td>
                                        <td>.3 gm</td>
                                        <td><span class="badge" :class="item.isActive ? 'badge-green-1' : 'badge-orange-1'">{{ item.isActive ? 'Active' : 'Inactive' }}</span></td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="client-details.php" class="list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#proddeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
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
      this.$store.commit("page/updateTitle", "Clients / All");
    },
    head() {
      return {
        title: "Clients / All",
        script: [
          // {
          //   src:
          //     "https://maps.googleapis.com/maps/api/js?key=AIzaSyBexXVXQ0Y0FKNo8bxql4epvWZ20e4onWQ",
          //   type: "text/javascript",
          //   defer: true,
          // },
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
    components: {
      DatepickerComponent,
    },
    data() {
      return {
        loading: false,
        page: 1,
        limit: 10,
        search: "",
        list: [],
      };
    },
    created() {
      this.getClients();
    },
    methods: {
      getClients() {
        this.list = [];
        this.loading = true;
        this.$axios({
          url: `/api/v1/customer?page=1&limit=10&role=CLIENT`,
          method: "get"
        })
          .then((response) => {
            this.loading = false;
            if (response.data.status) {
              //console.log(response.data.data);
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
  