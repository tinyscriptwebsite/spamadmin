 <template>
    <div>
        <div class="row gx-3 align-items-center">
                <div class="col-3 mb-3">
                    <div class="form-group h-100">
                        <DatepickerComponent />
                    </div>
                </div>
                <div class="col-9 mb-3 text-end">
                    <a href="javascript:" class="btn-blue-1 text-decoration-none d-table ms-auto inv-add-opener"><i class="fas fa-plus me-1"></i> Add Inventory</a>
                </div>
            </div>
            <div class="row gx-3">
                <div class="col-4 mb-3">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row">
                            <p class="card-header-text-1 text-green-1 mb-2">In Stock</p>
                            <div class="card-header-img-holder col-3">
                                <img src="images/inventory-icon-1.webp" width="40" height="40" alt="In Stock" class="d-block mw-100 h-auto">
                            </div>
                            <div class="card-header-cntnt-holder col-9 text-end">
                                <p class="title-1">245 kg</p>
                                <p class="card-header-text-2 text-red-1">-22%</p>
                            </div>
                        </div>
                        <div class="card-body-1 row">
                            <div class="col-6">
                                <a href="javascript:" class="text-link-1 opacity-75">View Products</a>
                            </div>
                            <div class="col-6 text-end">
                                <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#is-charts">Analytics</a>
                            </div>
                        </div>
                    </div>                    
                </div>
                <div class="col-4 mb-3">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row">
                            <p class="card-header-text-1 text-orange-1 mb-2">Low Stock</p>
                            <div class="card-header-img-holder col-3">
                                <img src="images/inventory-icon-2.webp" width="40" height="40" alt="Low Stock" class="d-block mw-100 h-auto">
                            </div>
                            <div class="card-header-cntnt-holder col-9 text-end">
                                <p class="title-1">40 kg</p>
                                <p class="card-header-text-2 text-green-1">+22%</p>
                            </div>
                        </div>
                        <div class="card-body-1 row">
                            <div class="col-6">
                                <a href="javascript:" class="text-link-1 opacity-75">View Products</a>
                            </div>
                            <div class="col-6 text-end">
                                <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#ls-charts">Analytics</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-4 mb-3">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row">
                            <p class="card-header-text-1 text-red-1 mb-2">Out of Stock</p>
                            <div class="card-header-img-holder col-3">
                                <img src="/images/inventory-icon-3.webp" width="40" height="40" alt="Out of Stock" class="d-block mw-100 h-auto">
                            </div>
                            <div class="card-header-cntnt-holder col-9 text-end">
                                <p class="title-1">50 kg</p>
                                <p class="card-header-text-2 text-green-1">+22%</p>
                            </div>
                        </div>
                        <div class="card-body-1 row">
                            <div class="col-6">
                                <a href="javascript:" class="text-link-1 opacity-75">View Products</a>
                            </div>
                            <div class="col-6 text-end">
                                <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener" data-id="#os-charts">Analytics</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-6 mb-3">
                    <div class="card rounded-4 p-3">
                        <div class="card-body-1 row align-items-center pq-opener cursor-pointer">
                            <div class="col-6">
                                <p class="card-header-text-2 fw-semibold text-dark">Purchase Product</p>
                            </div>
                            <div class="col-6 text-end">
                                <p class="title-1">240kg</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-6 mb-3">
                    <div class="card rounded-4 p-3">
                        <div class="card-body-1 row align-items-center sq-opener cursor-pointer">
                            <div class="col-6">
                                <p class="card-header-text-2 fw-semibold text-dark">Sold Quantity</p>
                            </div>
                            <div class="col-6 text-end">
                                <p class="title-1">50kg</p>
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
                                    <img src="images/Icon-search.svg" width="15" height="16" alt="🔍" class="search-input-icon"/>
                                </div>
                            </div>
                            <div class="cc-header-1-col col-6">
                                <div class="to-filters-1 to-activity-filters w-100">
                                    <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn active">All</a>
                                    <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn">In Stock</a>
                                    <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn">Low Stock</a>
                                    <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn">Out of Stock</a>
                                </div>
                            </div>
                        </div>
                        <div class="cc-body-1 ad-to-table-holder">
                            <table id="ad-to-table" class="display nowrap orders-table ad-to-table" style="width: 100%;">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Added</th>
                                        <th>Sold Quantity</th>
                                        <th>Sold Amount</th>
                                        <th>Purchased Amount</th>
                                        <th>Selling Price</th>
                                        <th>Status</th>
                                        <th>In-Stock</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="item in list" :key="item._id">
                                        <td>
                                            {{ item.fullName }}<br>
                                            <span class="opacity-75">0.90gm</span>
                                        </td>
                                        <td>
                                            Dispatcher 1<br>
                                            29 Dec 2022
                                        </td>
                                        <td>10 kg</td>
                                        <td>$100</td>
                                        <td>$121.00</td>
                                        <td>$50.00</td>
                                        <td><span class="badge badge-green-1">In Stock</span></td>
                                        <td>10 kg</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="list-action-1 inv-editor-opener" title="Edit"><i class="fas fa-pencil"></i></a>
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
  import DatepickerComponent from '~/components/DatepickerComponent.vue';
  export default {
    layout: "dashboard",
    beforeCreate() {
      this.$store.commit("page/updateTitle", "Inventory / Product Summary");
    },
    components: {
        DatepickerComponent
    },
    data() {
      return {
        search: "",
        list: [
          {
            _id: "1",
            fullName: "Driver",
            device: "Samsun galaxy 10",
          },
          {
            _id: "2",
            fullName: "Moh",
            device: "Samsun galaxy 12",
          },
        ],
      };
    },
  };
  </script>
  
  <style></style>
  