<template>
  <div>
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <datepicker-component />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <add-inventory @update="getData" />
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center mb-2">
            <div class="col-9">
              <p class="card-header-text-1 text-dark mb-0">
                Purchased Inventory Cost
              </p>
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
              <p class="title-1">$500,000,000</p>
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
              <p class="title-1">2,395 kg</p>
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
                Inventory Sold Amount
              </p>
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
              <p class="title-1">$4,000,000,000</p>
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
                Inventory Sold Quantity
              </p>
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
              <p class="title-1">2,095 kg</p>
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
              <p class="card-header-text-1 text-green-1 mb-2 d-block w-100">
                In Stock
              </p>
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
                ><i class="fas fa-triangle-exclamation me-1"></i> Low Stock
                Alert: 30kg</a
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
              <p class="card-header-text-1 text-orange-1 mb-2 d-block w-100">
                Low Stock
              </p>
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
                ><i class="fas fa-triangle-exclamation me-1"></i> Low Stock
                Alert: 30kg</a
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
              <p class="card-header-text-1 text-red-1 mb-2 d-block w-100">
                Out of Stock
              </p>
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
                ><i class="fas fa-triangle-exclamation me-1"></i> Low Stock
                Alert: 30kg</a
              >
              <a
                href="out-stock-products.php"
                class="d-table ms-auto me-0 text-link-1 opacity-75 border-0"
                ><i class="fas fa-eye me-1"></i> View Products</a
              >
            </div>
          </div>
        </div>
      </div>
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
                  >In Stock</a
                >
                <a
                  href="javascript:"
                  class="to-filter-1-btn to-activity-filter-btn"
                  >Low Stock</a
                >
                <a
                  href="javascript:"
                  class="to-filter-1-btn to-activity-filter-btn"
                  >Out of Stock</a
                >
              </div>
            </div>
          </div>
          <div class="cc-body-1 ad-to-table-holder">
            <table
              id="ad-to-table"
              class="display nowrap orders-table ad-to-table"
            >
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Added</th>
                  <th>Added Qty</th>
                  <th>Sold Qty</th>
                  <th>Sold Amount</th>
                  <th>Selling Price</th>
                  <th>Status</th>
                  <th>Available In-Stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in list" :key="item._id">
                  <td>
                    <a
                      href="view-inventory.php"
                      class="text-decoration-none text-black"
                      >{{ item.name }}</a
                    ><br />
                    <span class="opacity-75">0.90gm</span>
                  </td>
                  <td>
                    {{ item.creator.fullName }}<br />
                    {{ new Date(item.createdAt).toDateString("ca") }}
                  </td>
                  <td>{{ item.addedQuantity }}<br />${{ item.totalStock }}</td>
                  <td>{{ item.soldQuantity }}</td>
                  <td>${{ item.soldAmount }}</td>
                  <td>${{ item.sellingPrice }}</td>
                  <td>
                    <!-- <span class="badge badge-green-1">In Stock</span> -->
                    <span v-if="item.status === 'IN_STOCK'" class="badge badge-green-1">In Stock</span>
                    <span v-if="item.status === 'LOW_STOCK'" class="badge badge-orange-1">Low Stock</span>
                    <span v-if="item.status === 'OUT_OF_STOCK'" class="badge badge-red-1">Out of Stock</span>
                    </td>
                  <td>0 kg</td>
                  <td>
                    <div class="list-actions">
                      <a
                        href="view-inventory.php"
                        class="list-action-1"
                        title="View"
                        ><i class="fas fa-eye"></i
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

    
    <div class="charts-slider-1" id="is-charts">
      <div class="charts-header mb-3">
        <p class="charts-title-1">
          <span id="charts-title-1-period">Today</span> In Stock
        </p>
        <a href="javascript:" class="charts-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <div class="charts-holder-1">
        <div class="charts-holder-1-header row">
          <div class="col-5">
            <p class="charts-holder-1-title-1">Statistics</p>
          </div>
          <div class="col-7 d-inline-flex justify-content-between">
            <div
              class="nav nav-pills me-0 ms-auto d-stat-pills"
              role="tablist"
              aria-orientation="vertical"
            >
              <button
                class="nav-link active"
                id="d-stat-today-tab"
                data-bs-toggle="pill"
                data-bs-target="#d-stat-today"
                type="button"
                role="tab"
                aria-controls="d-stat-today"
                aria-selected="true"
              >
                Today
              </button>
              <button
                class="nav-link"
                id="d-stat-tm-tab"
                data-bs-toggle="pill"
                data-bs-target="#d-stat-tm"
                type="button"
                role="tab"
                aria-controls="d-stat-tm"
                aria-selected="false"
              >
                This month
              </button>
              <button
                class="nav-link"
                id="d-stat-lm-tab"
                data-bs-toggle="pill"
                data-bs-target="#d-tat-lm"
                type="button"
                role="tab"
                aria-controls="d-tat-lm"
                aria-selected="false"
              >
                Last month
              </button>
            </div>
          </div>
        </div>
        <div class="charts-holder-1-body">
          <div class="tab-content d-stat-tabs">
            <div
              class="tab-pane active show"
              id="d-stat-today"
              role="tabpanel"
              aria-labelledby="d-stat-today-tab"
              tabindex="0"
            >
              <div id="dcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%)
                more than yesterday
              </p>
            </div>
            <div
              class="tab-pane"
              id="d-stat-tm"
              role="tabpanel"
              aria-labelledby="d-stat-tm-tab"
              tabindex="0"
            >
              <div id="dcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%)
                more than last month
              </p>
            </div>
            <div
              class="tab-pane"
              id="d-tat-lm"
              role="tabpanel"
              aria-labelledby="d-stat-lm-tab"
              tabindex="0"
            >
              <div id="dchartlm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-down me-1 text-red-1"></i> 300
                (-22%) less than November 2024
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="charts-holder-2 mt-4">
        <p class="charts-holder-1-title-1">Top 5 In Stock</p>
        <div id="oade"></div>
        <div class="oade-legend">
          <table class="table table-borderless">
            <thead>
              <tr>
                <th><strong>Product Name</strong></th>
                <th><strong>Date & Time</strong></th>
                <th><strong>Quantity</strong></th>
              </tr>
            </thead>
            <tbody id="legendTable">
              <!-- Dynamic rows will be inserted here -->
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="ls-charts">
      <div class="charts-header mb-3">
        <p class="charts-title-1">
          <span id="charts-title-1-period">Today</span> Low Stock
        </p>
        <a href="javascript:" class="charts-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <div class="charts-holder-1">
        <div class="charts-holder-1-header row">
          <div class="col-5">
            <p class="charts-holder-1-title-1">Statistics</p>
          </div>
          <div class="col-7 d-inline-flex justify-content-between">
            <div
              class="nav nav-pills me-0 ms-auto d-stat-pills"
              role="tablist"
              aria-orientation="vertical"
            >
              <button
                class="nav-link active"
                id="oa-pd-stat-today-tab"
                data-bs-toggle="pill"
                data-bs-target="#oa-pd-stat-today"
                type="button"
                role="tab"
                aria-controls="oa-pd-stat-today"
                aria-selected="true"
              >
                Today
              </button>
              <button
                class="nav-link"
                id="oa-pd-stat-tm-tab"
                data-bs-toggle="pill"
                data-bs-target="#oa-pd-stat-tm"
                type="button"
                role="tab"
                aria-controls="oa-pd-stat-tm"
                aria-selected="false"
              >
                This month
              </button>
              <button
                class="nav-link"
                id="oa-pd-stat-lm-tab"
                data-bs-toggle="pill"
                data-bs-target="#oa-pd-stat-lm"
                type="button"
                role="tab"
                aria-controls="oa-pd-stat-lm"
                aria-selected="false"
              >
                Last month
              </button>
            </div>
          </div>
        </div>
        <div class="charts-holder-1-body">
          <div class="tab-content d-stat-tabs">
            <div
              class="tab-pane active show"
              id="oa-pd-stat-today"
              role="tabpanel"
              aria-labelledby="oa-pd-stat-today-tab"
              tabindex="0"
            >
              <div id="oapdcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%)
                more than yesterday
              </p>
            </div>
            <div
              class="tab-pane"
              id="oa-pd-stat-tm"
              role="tabpanel"
              aria-labelledby="oa-pd-stat-tm-tab"
              tabindex="0"
            >
              <div id="oapdcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%)
                more than last month
              </p>
            </div>
            <div
              class="tab-pane"
              id="oa-pd-stat-lm"
              role="tabpanel"
              aria-labelledby="oa-pd-stat-lm-tab"
              tabindex="0"
            >
              <div id="oapdchartlm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-down me-1 text-red-1"></i> 300
                (-22%) less than November 2024
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="charts-holder-2 mt-4">
        <p class="charts-holder-1-title-1">Top 5 Low Stock</p>
        <div id="oapde"></div>
        <div class="oade-legend">
          <table class="table table-borderless">
            <thead>
              <tr>
                <th><strong>Product Name</strong></th>
                <th><strong>Date & Time</strong></th>
                <th><strong>Quantity</strong></th>
              </tr>
            </thead>
            <tbody id="oapdelegendTable">
              <!-- Dynamic rows will be inserted here -->
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="os-charts">
      <div class="charts-header mb-3">
        <p class="charts-title-1">
          <span id="charts-title-1-period">Today</span> Out of Stock
        </p>
        <a href="javascript:" class="charts-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <div class="charts-holder-1">
        <div class="charts-holder-1-header row">
          <div class="col-5">
            <p class="charts-holder-1-title-1">Statistics</p>
          </div>
          <div class="col-7 d-inline-flex justify-content-between">
            <div
              class="nav nav-pills me-0 ms-auto d-stat-pills"
              role="tablist"
              aria-orientation="vertical"
            >
              <button
                class="nav-link active"
                id="oa-ipd-stat-today-tab"
                data-bs-toggle="pill"
                data-bs-target="#oa-ipd-stat-today"
                type="button"
                role="tab"
                aria-controls="oa-ipd-stat-today"
                aria-selected="true"
              >
                Today
              </button>
              <button
                class="nav-link"
                id="oa-ipd-stat-tm-tab"
                data-bs-toggle="pill"
                data-bs-target="#oa-ipd-stat-tm"
                type="button"
                role="tab"
                aria-controls="oa-ipd-stat-tm"
                aria-selected="false"
              >
                This month
              </button>
              <button
                class="nav-link"
                id="oa-ipd-stat-lm-tab"
                data-bs-toggle="pill"
                data-bs-target="#oa-ipd-stat-lm"
                type="button"
                role="tab"
                aria-controls="oa-ipd-stat-lm"
                aria-selected="false"
              >
                Last month
              </button>
            </div>
          </div>
        </div>
        <div class="charts-holder-1-body">
          <div class="tab-content d-stat-tabs">
            <div
              class="tab-pane active show"
              id="oa-ipd-stat-today"
              role="tabpanel"
              aria-labelledby="oa-ipd-stat-today-tab"
              tabindex="0"
            >
              <div id="oaipdcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%)
                more than yesterday
              </p>
            </div>
            <div
              class="tab-pane"
              id="oa-ipd-stat-tm"
              role="tabpanel"
              aria-labelledby="oa-ipd-stat-tm-tab"
              tabindex="0"
            >
              <div id="oaipdcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%)
                more than last month
              </p>
            </div>
            <div
              class="tab-pane"
              id="oa-ipd-stat-lm"
              role="tabpanel"
              aria-labelledby="oa-ipd-stat-lm-tab"
              tabindex="0"
            >
              <div id="oaipdchartlm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-down me-1 text-red-1"></i> 300
                (-22%) less than November 2024
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="charts-holder-2 mt-4">
        <p class="charts-holder-1-title-1">Top 5 Out of Stock</p>
        <div id="oaipde"></div>
        <div class="oade-legend">
          <table class="table table-borderless">
            <thead>
              <tr>
                <th><strong>Product Name</strong></th>
                <th><strong>Date & Time</strong></th>
                <th><strong>Quantity</strong></th>
              </tr>
            </thead>
            <tbody id="oaipdelegendTable">
              <!-- Dynamic rows will be inserted here -->
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="sa-timeline">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Sold Amount</p>
        <a href="javascript:" class="charts-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sa-acc-1"
            aria-expanded="true"
            aria-controls="sa-acc-1"
          >
            <div class="col-6">
              <p class="pq-title-1">12 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">$50 (qty: 5kg)</p>
            </div>
          </button>
          <div id="sa-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 9:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">$20 (qty: 2kg)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302012 - John Doe - At 10:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">$25 (qty: 2kg)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sa-acc-2"
            aria-expanded="false"
            aria-controls="sa-acc-2"
          >
            <div class="col-6">
              <p class="pq-title-1">11 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">$60 (qty: 5kg)</p>
            </div>
          </button>
          <div id="sa-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302012 - John Doe - At 10:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">$15 (qty: 2kg)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 9:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">$25 (qty: 2kg)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sa-acc-3"
            aria-expanded="false"
            aria-controls="sa-acc-3"
          >
            <div class="col-6">
              <p class="pq-title-1">10 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">$100 (qty: 5kg)</p>
            </div>
          </button>
          <div id="sa-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302012 - John Doe - At 10:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">$40 (qty: 2kg)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 9:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">$60 (qty: 2kg)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sa-acc-4"
            aria-expanded="false"
            aria-controls="sa-acc-4"
          >
            <div class="col-6">
              <p class="pq-title-1">09 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">$70 (qty: 5kg)</p>
            </div>
          </button>
          <div id="sa-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302012 - John Doe - At 10:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">$35 (qty: 2kg)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 9:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">$35 (qty: 2kg)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="pq-timeline">
      <div class="charts-header mb-3">
        <p class="charts-title-1">
          Added Product
          <small class="fw-semibold">(Purchased Inventory Quantity)</small>
        </p>
        <a href="javascript:" class="charts-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#pq-acc-1"
            aria-expanded="true"
            aria-controls="pq-acc-1"
          >
            <div class="col-6">
              <p class="pq-title-1">12 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">35 kg (cost: $700,000)</p>
            </div>
          </button>
          <div id="pq-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product F - at 8:00am by Dispatcher</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">20 kg (cost: $400,000)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product G - at 8:00am By Master</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">5 kg (cost: $50,000)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#pq-acc-2"
            aria-expanded="false"
            aria-controls="pq-acc-2"
          >
            <div class="col-6">
              <p class="pq-title-1">11 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">35 kg (cost: $700,000)</p>
            </div>
          </button>
          <div id="pq-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product G - at 8:00am By Master</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">15 kg (cost: $300,000)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product F - at 8:00am by Dispatcher</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">25 kg (cost: $400,000)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#pq-acc-3"
            aria-expanded="false"
            aria-controls="pq-acc-3"
          >
            <div class="col-6">
              <p class="pq-title-1">10 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">35 kg (cost: $700,000)</p>
            </div>
          </button>
          <div id="pq-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product G - at 8:00am By Master</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">40 kg (cost: $400,000)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product F - at 8:00am by Dispatcher</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">60 kg (cost: $500,000)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#pq-acc-4"
            aria-expanded="false"
            aria-controls="pq-acc-4"
          >
            <div class="col-6">
              <p class="pq-title-1">09 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">35 kg (cost: $700,000)</p>
            </div>
          </button>
          <div id="pq-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product G - at 8:00am By Master</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">35 kg (cost: $400,000)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product F - at 8:00am by Dispatcher</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">35 kg (cost: $400,000)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="sq-timeline">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Sold Quantity</p>
        <a href="javascript:" class="charts-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sq-acc-1"
            aria-expanded="true"
            aria-controls="sq-acc-1"
          >
            <div class="col-6">
              <p class="pq-title-1">12 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">25 kg (Received $500)</p>
            </div>
          </button>
          <div id="sq-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 9:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">20 kg (Received $500)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 6:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">5 kg (Received $500)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sq-acc-2"
            aria-expanded="false"
            aria-controls="sq-acc-2"
          >
            <div class="col-6">
              <p class="pq-title-1">11 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">60 kg (Received $500)</p>
            </div>
          </button>
          <div id="sq-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 6:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">15 kg (Received $500)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 9:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">25 kg (Received $500)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sq-acc-3"
            aria-expanded="false"
            aria-controls="sq-acc-3"
          >
            <div class="col-6">
              <p class="pq-title-1">10 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">100 kg (Received $500)</p>
            </div>
          </button>
          <div id="sq-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 6:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">40 kg (Received $500)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 9:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">60 kg (Received $500)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sq-acc-4"
            aria-expanded="false"
            aria-controls="sq-acc-4"
          >
            <div class="col-6">
              <p class="pq-title-1">09 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">70 kg (Received $500)</p>
            </div>
          </button>
          <div id="sq-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 6:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">35 kg (Received $500)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-8">
                  <a
                    href="order-details.php"
                    class="text-decoration-none pq-title-2"
                    >#302011 - John Doe - At 9:30pm by Driver name</a
                  >
                </div>
                <div class="col-4 text-end">
                  <p class="pq-text-2 pe-3">35 kg (Received $500)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="ic-timeline">
      <div class="charts-header mb-3">
        <p class="charts-title-1">
          Added Product
          <small class="fw-semibold">(Purchased Inventory Cost)</small>
        </p>
        <a href="javascript:" class="charts-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#ic-acc-1"
            aria-expanded="true"
            aria-controls="ic-acc-1"
          >
            <div class="col-6">
              <p class="pq-title-1">12 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">$700,000 (qty: 35 kg)</p>
            </div>
          </button>
          <div id="ic-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product F - at 8:00am by Dispatcher</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">$400,000 (qty: 20 kg)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product G - at 8:00am By Master</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">$100,000 (qty: 5 kg)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#ic-acc-2"
            aria-expanded="false"
            aria-controls="ic-acc-2"
          >
            <div class="col-6">
              <p class="pq-title-1">11 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">$700,000 (qty: 35 kg)</p>
            </div>
          </button>
          <div id="ic-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product F - at 8:00am by Dispatcher</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">$400,000 (qty: 20 kg)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product G - at 8:00am By Master</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">$100,000 (qty: 5 kg)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#ic-acc-3"
            aria-expanded="false"
            aria-controls="ic-acc-3"
          >
            <div class="col-6">
              <p class="pq-title-1">10 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">$700,000 (qty: 35 kg)</p>
            </div>
          </button>
          <div id="ic-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product F - at 8:00am by Dispatcher</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">$400,000 (qty: 20 kg)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product G - at 8:00am By Master</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">$100,000 (qty: 5 kg)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button
            class="accordion-button shadow-none collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#ic-acc-4"
            aria-expanded="false"
            aria-controls="ic-acc-4"
          >
            <div class="col-6">
              <p class="pq-title-1">09 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">$700,000 (qty: 35 kg)</p>
            </div>
          </button>
          <div id="ic-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product F - at 8:00am by Dispatcher</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">$400,000 (qty: 20 kg)</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-7">
                  <a
                    href="view-inventory.php"
                    class="text-decoration-none pq-title-2"
                    >Product G - at 8:00am By Master</a
                  >
                </div>
                <div class="col-5 text-end">
                  <p class="pq-text-2 pe-3">$100,000 (qty: 5 kg)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="modal fade"
      id="proddeletemodal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="modalTitleId"
      aria-hidden="true"
    >
      <div
        class="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-sm"
        role="document"
      >
        <div class="modal-content">
          <div class="modal-header">
            <h5
              class="modal-title fw-semibold d-table mx-auto"
              id="modalTitleId"
            >
              Delete Product
            </h5>
          </div>
          <div class="modal-body text-center">
            <i class="fas fa-exclamation-triangle fa-2x mb-2 text-danger"></i>
            <p class="fw-medium">
              Are you sure,<br />you want to delete this product?
            </p>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <button
                  type="button"
                  class="btn btn-secondary m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  No
                </button>
              </div>
              <div class="col-6">
                <button
                  type="button"
                  class="btn btn-danger m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AddInventory from '~/components/AddInventory.vue';
export default {
  components: { AddInventory },
  layout: 'dashboard',
  beforeCreate() {
    this.$store.commit('page/updateTitle', 'Inventory / Product Summary');
  },
  head() {
    return {
      title: "Drivers",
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
    this.getData();
  },
  methods: {
    getData() {
      this.list = [];
      this.renderTable += 1;
      this.loading = true;
      this.$axios({
        url: `/api/v1/inventory?page=${this.page}&limit=${this.limit}&deleted=false`,
        method: 'get',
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
