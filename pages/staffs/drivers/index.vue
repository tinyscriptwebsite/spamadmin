<template>
  <div>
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
              Driver 2
            </option>
            <option value="1" data-dp="/images/dp-1.webp" data-status="online">
              Driver 1
            </option>
            <option value="3" data-dp="images/dp-3.webp" data-status="online">
              Driver 3
            </option>
            <option value="4" data-dp="images/dp-4.webp" data-status="online">
              Driver 4
            </option>
          </select>
        </div>
      </div>
      <div class="col-2 mb-3">
        <add-driver @update="getData" />
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Salary</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">$0K</p>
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
                ><i class="fas fa-chart-simple me-1"></i>
                <!-- Analytics -->
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Order Delivered</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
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
                ><i class="fas fa-chart-simple me-1"></i>
                Analytics
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Received Amount</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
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
                ><i class="fas fa-chart-simple me-1"></i>
                Analytics
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Product Quantity</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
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
                ><i class="fas fa-chart-simple me-1"></i>
                Analytics
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div
            class="card-body-1 row align-items-center collection-opener cursor-pointer"
          >
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Unpaid Collection
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">$980</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div
            class="card-body-1 row align-items-center collection-opener cursor-pointer"
          >
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Received Collection
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">$980</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center rollover-opener cursor-pointer">
            <div class="col-6">
              <p
                class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
              >
                Rollover
              </p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">50</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row gx-3" :key="renderTable">
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-8">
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
            <div class="cc-header-1-col col-4">
              <div class="to-filters-1 to-activity-filters w-100">
                <a
                  href="javascript:"
                  class="to-filter-1-btn to-activity-filter-btn active"
                  >All</a
                >
                <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn"
                  >Online</a
                >
                <a href="javascript:" class="to-filter-1-btn to-activity-filter-btn"
                  >Offline</a
                >
              </div>
            </div>
          </div>
          <div class="cc-body-1 ad-to-table-holder">
            <table id="ad-to-table" class="display nowrap orders-table ad-to-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Area Code</th>
                  <th>Starting Date</th>
                  <th>Delivered</th>
                  <th>Revenue</th>
                  <th>Collection</th>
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
                    <span class="text-black">{{ item.fullName }}</span
                    ><br />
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
                    <area-code-review
                      :area="item.workingArea"
                      :mapKey="`map${item._id}`"
                    />
                  </td>
                  <td>{{ new Date(item.createdAt).toDateString("ca") }}</td>
                  <td>{{ item.delivered }} gm</td>
                  <td>${{ item.revenue }}</td>
                  <td>${{ item.collections }}</td>
                  <td>
                    <!-- <span class="badge badge-green-1">Online</span> -->
                    <span v-if="item.isOnline" class="badge badge-green-1">{{
                      item.isOnline ? "Online" : "Offline"
                    }}</span>
                    <span v-else class="badge badge-red-1">{{
                      item.isOnline ? "Online" : "Offline"
                    }}</span>
                  </td>
                  <td>
                    <div class="list-actions">
                      <a href="javascript:" class="list-action-1" title="View Docs"
                        ><img
                          src="/images/doc-view-icon-1.png"
                          width="24"
                          height="24"
                          alt="View Docs"
                          class="d-block mw-100 h-auto"
                      /></a>
                      <!-- <a :href="`/staff/drivers/details/${item._id}`" class="list-action-1" title="View"
                        ><i class="fas fa-eye"></i
                      ></a> -->
                      <nuxt-link
                        :to="`/staffs/drivers/details/${item._id}`"
                        class="list-action-1"
                        title="View"
                        ><i class="fas fa-eye"></i
                      ></nuxt-link>
                      <delete-driver :id="item._id" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="col-12">
        <!-- <?php include 'includes/copyright.php' ?> -->
      </div>
    </div>

    <!-- <?php /* collection slider */?> -->
    <div class="collection-slider">
      <div class="di-header mb-3">
        <p class="di-title-1">Unpaid Collection</p>
        <a href="javascript:" class="collection-closer" title="Close"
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
              <p class="pq-text-1 pe-4">$50</p>
            </div>
          </button>
          <div id="pq-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302011 - John Doe - At 9:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">$20</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302012 - John Doe - At 9:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">$30</p>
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
              <p class="pq-text-1 pe-4">$50</p>
            </div>
          </button>
          <div id="pq-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302011 - John Doe - At 9:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">$20</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302012 - John Doe - At 9:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">$30</p>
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
              <p class="pq-text-1 pe-4">$50</p>
            </div>
          </button>
          <div id="pq-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302011 - John Doe - At 9:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">$20</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302012 - John Doe - At 9:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">$30</p>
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
              <p class="pq-text-1 pe-4">$50</p>
            </div>
          </button>
          <div id="pq-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302011 - John Doe - At 9:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">$20</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302012 - John Doe - At 9:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">$30</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- <?php /* rollover slider */?> -->
    <div class="rollover-slider">
      <div class="di-header mb-3">
        <p class="di-title-1">Roll-Over</p>
        <a href="javascript:" class="rollover-closer" title="Close"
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
              <p class="pq-text-1 pe-4">25 kg</p>
            </div>
          </button>
          <div id="sq-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F: Not delivered at 10:30 pm</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product H: Not delivered at 8:30 pm</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302011 - John Doe - At 4:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
              <p class="pq-text-1 pe-4">60 kg</p>
            </div>
          </button>
          <div id="sq-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F: Not delivered at 10:30 pm</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product H: Not delivered at 8:30 pm</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302011 - John Doe - At 4:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
              <p class="pq-text-1 pe-4">100 kg</p>
            </div>
          </button>
          <div id="sq-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F: Not delivered at 10:30 pm</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product H: Not delivered at 8:30 pm</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302011 - John Doe - At 4:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
              <p class="pq-text-1 pe-4">703 kg</p>
            </div>
          </button>
          <div id="sq-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F: Not delivered at 10:30 pm</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product H: Not delivered at 8:30 pm</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">#302011 - John Doe - At 4:30pm by Driver name</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- <?php /* charts slider */?> -->
    <div class="charts-slider-1" id="ts-charts">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Total Salary</p>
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
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                yesterday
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
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                last month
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
                <i class="fas fa-long-arrow-down me-1 text-red-1"></i> 300 (-22%) less
                than November 2024
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="to-charts">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Total Order Delivered</p>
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
                id="to-d-stat-today-tab"
                data-bs-toggle="pill"
                data-bs-target="#to-d-stat-today"
                type="button"
                role="tab"
                aria-controls="to-d-stat-today"
                aria-selected="true"
              >
                Today
              </button>
              <button
                class="nav-link"
                id="to-d-stat-tm-tab"
                data-bs-toggle="pill"
                data-bs-target="#to-d-stat-tm"
                type="button"
                role="tab"
                aria-controls="to-d-stat-tm"
                aria-selected="false"
              >
                This month
              </button>
              <button
                class="nav-link"
                id="to-d-stat-lm-tab"
                data-bs-toggle="pill"
                data-bs-target="#to-d-stat-lm"
                type="button"
                role="tab"
                aria-controls="to-d-stat-lm"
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
              id="to-d-stat-today"
              role="tabpanel"
              aria-labelledby="to-d-stat-today-tab"
              tabindex="0"
            >
              <div id="todcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                yesterday
              </p>
            </div>
            <div
              class="tab-pane"
              id="to-d-stat-tm"
              role="tabpanel"
              aria-labelledby="to-d-stat-tm-tab"
              tabindex="0"
            >
              <div id="todcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                last month
              </p>
            </div>
            <div
              class="tab-pane"
              id="to-d-stat-lm"
              role="tabpanel"
              aria-labelledby="to-d-stat-lm-tab"
              tabindex="0"
            >
              <div id="todchartlm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-down me-1 text-red-1"></i> 300 (-22%) less
                than November 2024
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="tsa-charts">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Total Received Amount</p>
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
                id="tsa-d-stat-today-tab"
                data-bs-toggle="pill"
                data-bs-target="#tsa-d-stat-today"
                type="button"
                role="tab"
                aria-controls="tsa-d-stat-today"
                aria-selected="true"
              >
                Today
              </button>
              <button
                class="nav-link"
                id="tsa-d-stat-tm-tab"
                data-bs-toggle="pill"
                data-bs-target="#tsa-d-stat-tm"
                type="button"
                role="tab"
                aria-controls="tsa-d-stat-tm"
                aria-selected="false"
              >
                This month
              </button>
              <button
                class="nav-link"
                id="tsa-d-stat-lm-tab"
                data-bs-toggle="pill"
                data-bs-target="#tsa-d-stat-lm"
                type="button"
                role="tab"
                aria-controls="tsa-d-stat-lm"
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
              id="tsa-d-stat-today"
              role="tabpanel"
              aria-labelledby="tsa-d-stat-today-tab"
              tabindex="0"
            >
              <div id="tsadcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                yesterday
              </p>
            </div>
            <div
              class="tab-pane"
              id="tsa-d-stat-tm"
              role="tabpanel"
              aria-labelledby="tsa-d-stat-tm-tab"
              tabindex="0"
            >
              <div id="tsadcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                last month
              </p>
            </div>
            <div
              class="tab-pane"
              id="tsa-d-stat-lm"
              role="tabpanel"
              aria-labelledby="tsa-d-stat-lm-tab"
              tabindex="0"
            >
              <div id="tsadchartlm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-down me-1 text-red-1"></i> 300 (-22%) less
                than November 2024
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="psq-charts">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Product Quantity</p>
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
                id="psq-d-stat-today-tab"
                data-bs-toggle="pill"
                data-bs-target="#psq-d-stat-today"
                type="button"
                role="tab"
                aria-controls="psq-d-stat-today"
                aria-selected="true"
              >
                Today
              </button>
              <button
                class="nav-link"
                id="psq-d-stat-tm-tab"
                data-bs-toggle="pill"
                data-bs-target="#psq-d-stat-tm"
                type="button"
                role="tab"
                aria-controls="psq-d-stat-tm"
                aria-selected="false"
              >
                This month
              </button>
              <button
                class="nav-link"
                id="psq-d-stat-lm-tab"
                data-bs-toggle="pill"
                data-bs-target="#psq-d-stat-lm"
                type="button"
                role="tab"
                aria-controls="psq-d-stat-lm"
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
              id="psq-d-stat-today"
              role="tabpanel"
              aria-labelledby="psq-d-stat-today-tab"
              tabindex="0"
            >
              <div id="psqdcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                yesterday
              </p>
            </div>
            <div
              class="tab-pane"
              id="psq-d-stat-tm"
              role="tabpanel"
              aria-labelledby="psq-d-stat-tm-tab"
              tabindex="0"
            >
              <div id="psqdcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                last month
              </p>
            </div>
            <div
              class="tab-pane"
              id="psq-d-stat-lm"
              role="tabpanel"
              aria-labelledby="psq-d-stat-lm-tab"
              tabindex="0"
            >
              <div id="psqdchartlm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-down me-1 text-red-1"></i> 300 (-22%) less
                than November 2024
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- <?php /* timeline slider */?> -->
    <div class="charts-slider-1" id="ts-timeline">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Total Salary</p>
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
              <p class="pq-text-1 pe-4">25 kg</p>
            </div>
          </button>
          <div id="pq-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
              <p class="pq-text-1 pe-4">60 kg</p>
            </div>
          </button>
          <div id="pq-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
              <p class="pq-text-1 pe-4">100 kg</p>
            </div>
          </button>
          <div id="pq-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
              <p class="pq-text-1 pe-4">703 kg</p>
            </div>
          </button>
          <div id="pq-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="to-timeline">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Total Order Delivered</p>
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
            data-bs-target="#to-acc-1"
            aria-expanded="true"
            aria-controls="to-acc-1"
          >
            <div class="col-6">
              <p class="pq-title-1">12 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">25 kg</p>
            </div>
          </button>
          <div id="to-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#to-acc-2"
            aria-expanded="false"
            aria-controls="to-acc-2"
          >
            <div class="col-6">
              <p class="pq-title-1">11 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">60 kg</p>
            </div>
          </button>
          <div id="to-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#to-acc-3"
            aria-expanded="false"
            aria-controls="to-acc-3"
          >
            <div class="col-6">
              <p class="pq-title-1">10 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">100 kg</p>
            </div>
          </button>
          <div id="to-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#to-acc-4"
            aria-expanded="false"
            aria-controls="to-acc-4"
          >
            <div class="col-6">
              <p class="pq-title-1">09 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">703 kg</p>
            </div>
          </button>
          <div id="to-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="tsa-timeline">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Total Received Amount</p>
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
            data-bs-target="#tsa-acc-1"
            aria-expanded="true"
            aria-controls="tsa-acc-1"
          >
            <div class="col-6">
              <p class="pq-title-1">12 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">25 kg</p>
            </div>
          </button>
          <div id="tsa-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#tsa-acc-2"
            aria-expanded="false"
            aria-controls="tsa-acc-2"
          >
            <div class="col-6">
              <p class="pq-title-1">11 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">60 kg</p>
            </div>
          </button>
          <div id="tsa-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#tsa-acc-3"
            aria-expanded="false"
            aria-controls="tsa-acc-3"
          >
            <div class="col-6">
              <p class="pq-title-1">10 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">100 kg</p>
            </div>
          </button>
          <div id="tsa-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#tsa-acc-4"
            aria-expanded="false"
            aria-controls="tsa-acc-4"
          >
            <div class="col-6">
              <p class="pq-title-1">09 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">703 kg</p>
            </div>
          </button>
          <div id="tsa-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="psq-timeline">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Product Quantity</p>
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
            data-bs-target="#psq-acc-1"
            aria-expanded="true"
            aria-controls="psq-acc-1"
          >
            <div class="col-6">
              <p class="pq-title-1">12 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">25 kg</p>
            </div>
          </button>
          <div id="psq-acc-1" class="accordion-collapse collapse show">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#psq-acc-2"
            aria-expanded="false"
            aria-controls="psq-acc-2"
          >
            <div class="col-6">
              <p class="pq-title-1">11 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">60 kg</p>
            </div>
          </button>
          <div id="psq-acc-2" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#psq-acc-3"
            aria-expanded="false"
            aria-controls="psq-acc-3"
          >
            <div class="col-6">
              <p class="pq-title-1">10 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">100 kg</p>
            </div>
          </button>
          <div id="psq-acc-3" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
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
            data-bs-target="#psq-acc-4"
            aria-expanded="false"
            aria-controls="psq-acc-4"
          >
            <div class="col-6">
              <p class="pq-title-1">09 Dec 2023</p>
            </div>
            <div class="col-6 text-end">
              <p class="pq-text-1 pe-4">703 kg</p>
            </div>
          </button>
          <div id="psq-acc-4" class="accordion-collapse collapse">
            <div class="accordion-body">
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product F - at 8:00am by Dispatcher</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">20 kg</p>
                </div>
              </div>
              <div class="row mb-1">
                <div class="col-9">
                  <p class="pq-title-2">Product G - at 8:00am By Master</p>
                </div>
                <div class="col-3 text-end">
                  <p class="pq-text-2 pe-3">5 kg</p>
                </div>
              </div>
            </div>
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
    this.$store.commit("page/updateTitle", "Staff / Drivers");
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
        url: `/api/v1/customer/driver?page=${this.page}&limit=${this.limit}&deleted=false`,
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
