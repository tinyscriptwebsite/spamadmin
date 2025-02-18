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
            <option value="2" data-dp="images/dp-2.webp" data-status="offline">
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
        <a
          href="javascript:"
          class="btn-blue-1 text-decoration-none dis-add-opener d-table ms-auto w-100 text-center"
          ><i class="fas fa-plus me-1"></i> Add Driver</a
        >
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
                <!-- Analytics -->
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
                <!-- Analytics -->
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
                <!-- Analytics -->
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-6 mb-3">
        <div class="card rounded-4 p-3">
          <div
            class="card-body-1 row align-items-center collection-opener cursor-pointer"
          >
            <div class="col-6">
              <p class="card-header-text-2 fw-semibold text-dark">Collection</p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">$980</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-6 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center rollover-opener cursor-pointer">
            <div class="col-6">
              <p class="card-header-text-2 fw-semibold text-dark">Rollover</p>
            </div>
            <div class="col-6 text-end">
              <p class="title-1">50</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row gx-3">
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
                    <a
                      href="javascript:"
                      class="list-action-1 slider-1-opener"
                      data-id="#area-code-slider"
                      title="View Area Codes"
                      ><i class="fas fa-eye"></i
                    ></a>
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
      <div class="col-12">
        <!-- <?php include 'includes/copyright.php' ?> -->
      </div>
    </div>

    <!-- <?php /* collection slider */?> -->
    <div class="collection-slider">
      <div class="di-header mb-3">
        <p class="di-title-1">Total Collection</p>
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
    <!-- <?php /* Add Driver slider */?> -->
    <div class="dis-add-slider">
      <div class="co-header mb-3 pb-3 border-bottom">
        <div class="row align-items-center">
          <div class="col-md-6">
            <p class="co-title-1">Add Driver</p>
          </div>
          <div class="col-md-6 text-end">
            <a
              href="javascript:"
              class="dis-add-closer btn-bordered-1 me-2 d-inline-block"
              ><i class="fas fa-times me-1"></i> Close</a
            >
            <a href="javascript:" class="dis-add-closer btn-blue-1 d-inline-block"
              ><i class="fas fa-save me-1"></i> Save</a
            >
          </div>
        </div>
      </div>
      <p class="co-title-1 mb-3">Driver Details</p>
      <div class="row">
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Driver Name</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter full name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Date of Birth</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="DD/MM/YYYY"
              id="dob1"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Phone Number</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your number"
              inputmode="numeric"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Email Address</label>
            <input
              type="email"
              class="form-control shadow-none"
              placeholder="Enter your email address"
              inputmode="email"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Salary</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter Salary"
              inputmode="numeric"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Home Address</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your address"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">City</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your city name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Postal Code</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your zip code"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Country</label>
            <select class="form-select shadow-none head-dr-dropdown" id="discountry">
              <option value="">Select Country</option>
              <option value="AF">Afghanistan</option>
              <option value="AL">Albania</option>
              <option value="DZ">Algeria</option>
              <option value="AS">American Samoa</option>
              <option value="AD">Andorra</option>
              <option value="AO">Angola</option>
              <option value="AI">Anguilla</option>
              <option value="AQ">Antarctica</option>
              <option value="AG">Antigua and Barbuda</option>
              <option value="AR">Argentina</option>
              <option value="AM">Armenia</option>
              <option value="AW">Aruba</option>
              <option value="AU">Australia</option>
              <option value="AT">Austria</option>
              <option value="AZ">Azerbaijan</option>
              <option value="BS">Bahamas</option>
              <option value="BH">Bahrain</option>
              <option value="BD">Bangladesh</option>
              <option value="BB">Barbados</option>
              <option value="BY">Belarus</option>
              <option value="BE">Belgium</option>
              <option value="BZ">Belize</option>
              <option value="BJ">Benin</option>
              <option value="BM">Bermuda</option>
              <option value="BT">Bhutan</option>
              <option value="BO">Bolivia</option>
              <option value="BA">Bosnia and Herzegovina</option>
              <option value="BW">Botswana</option>
              <option value="BR">Brazil</option>
              <option value="BN">Brunei</option>
              <option value="BG">Bulgaria</option>
              <option value="BF">Burkina Faso</option>
              <option value="BI">Burundi</option>
              <option value="CV">Cabo Verde</option>
              <option value="KH">Cambodia</option>
              <option value="CM">Cameroon</option>
              <option value="CA">Canada</option>
              <option value="KY">Cayman Islands</option>
              <option value="CF">Central African Republic</option>
              <option value="TD">Chad</option>
              <option value="CL">Chile</option>
              <option value="CN">China</option>
              <option value="CO">Colombia</option>
              <option value="KM">Comoros</option>
              <option value="CG">Congo</option>
              <option value="CR">Costa Rica</option>
              <option value="HR">Croatia</option>
              <option value="CU">Cuba</option>
              <option value="CY">Cyprus</option>
              <option value="CZ">Czechia</option>
              <option value="DK">Denmark</option>
              <option value="DJ">Djibouti</option>
              <option value="DM">Dominica</option>
              <option value="DO">Dominican Republic</option>
              <option value="EC">Ecuador</option>
              <option value="EG">Egypt</option>
              <option value="SV">El Salvador</option>
              <option value="GQ">Equatorial Guinea</option>
              <option value="ER">Eritrea</option>
              <option value="EE">Estonia</option>
              <option value="SZ">Eswatini</option>
              <option value="ET">Ethiopia</option>
              <option value="FJ">Fiji</option>
              <option value="FI">Finland</option>
              <option value="FR">France</option>
              <option value="GA">Gabon</option>
              <option value="GM">Gambia</option>
              <option value="GE">Georgia</option>
              <option value="DE">Germany</option>
              <option value="GH">Ghana</option>
              <option value="GR">Greece</option>
              <option value="GD">Grenada</option>
              <option value="GT">Guatemala</option>
              <option value="GN">Guinea</option>
              <option value="GW">Guinea-Bissau</option>
              <option value="GY">Guyana</option>
              <option value="HT">Haiti</option>
              <option value="HN">Honduras</option>
              <option value="HU">Hungary</option>
              <option value="IS">Iceland</option>
              <option value="IN">India</option>
              <option value="ID">Indonesia</option>
              <option value="IR">Iran</option>
              <option value="IQ">Iraq</option>
              <option value="IE">Ireland</option>
              <option value="IL">Israel</option>
              <option value="IT">Italy</option>
              <option value="JM">Jamaica</option>
              <option value="JP">Japan</option>
              <option value="JO">Jordan</option>
              <option value="KZ">Kazakhstan</option>
              <option value="KE">Kenya</option>
              <option value="KI">Kiribati</option>
              <option value="KP">Korea (North)</option>
              <option value="KR">Korea (South)</option>
              <option value="KW">Kuwait</option>
              <option value="KG">Kyrgyzstan</option>
              <option value="LA">Laos</option>
              <option value="LV">Latvia</option>
              <option value="LB">Lebanon</option>
              <option value="LS">Lesotho</option>
              <option value="LR">Liberia</option>
              <option value="LY">Libya</option>
              <option value="LI">Liechtenstein</option>
              <option value="LT">Lithuania</option>
              <option value="LU">Luxembourg</option>
              <option value="MG">Madagascar</option>
              <option value="MW">Malawi</option>
              <option value="MY">Malaysia</option>
              <option value="MV">Maldives</option>
              <option value="ML">Mali</option>
              <option value="MT">Malta</option>
              <option value="MH">Marshall Islands</option>
              <option value="MR">Mauritania</option>
              <option value="MU">Mauritius</option>
              <option value="MX">Mexico</option>
              <option value="FM">Micronesia</option>
              <option value="MD">Moldova</option>
              <option value="MC">Monaco</option>
              <option value="MN">Mongolia</option>
              <option value="ME">Montenegro</option>
              <option value="MA">Morocco</option>
              <option value="MZ">Mozambique</option>
              <option value="MM">Myanmar</option>
              <option value="NA">Namibia</option>
              <option value="NR">Nauru</option>
              <option value="NP">Nepal</option>
              <option value="NL">Netherlands</option>
              <option value="NZ">New Zealand</option>
              <option value="NI">Nicaragua</option>
              <option value="NE">Niger</option>
              <option value="NG">Nigeria</option>
              <option value="MK">North Macedonia</option>
              <option value="NO">Norway</option>
              <option value="OM">Oman</option>
              <option value="PK">Pakistan</option>
              <option value="PW">Palau</option>
              <option value="PS">Palestine</option>
              <option value="PA">Panama</option>
              <option value="PG">Papua New Guinea</option>
              <option value="PY">Paraguay</option>
              <option value="PE">Peru</option>
              <option value="PH">Philippines</option>
              <option value="PL">Poland</option>
              <option value="PT">Portugal</option>
              <option value="QA">Qatar</option>
              <option value="RO">Romania</option>
              <option value="RU">Russia</option>
              <option value="RW">Rwanda</option>
              <option value="WS">Samoa</option>
              <option value="SM">San Marino</option>
              <option value="ST">Sao Tome and Principe</option>
              <option value="SA">Saudi Arabia</option>
              <option value="SN">Senegal</option>
              <option value="RS">Serbia</option>
              <option value="SC">Seychelles</option>
              <option value="SL">Sierra Leone</option>
              <option value="SG">Singapore</option>
              <option value="SK">Slovakia</option>
              <option value="SI">Slovenia</option>
              <option value="SB">Solomon Islands</option>
              <option value="SO">Somalia</option>
              <option value="ZA">South Africa</option>
              <option value="ES">Spain</option>
              <option value="LK">Sri Lanka</option>
              <option value="SD">Sudan</option>
              <option value="SR">Suriname</option>
              <option value="SE">Sweden</option>
              <option value="CH">Switzerland</option>
              <option value="SY">Syria</option>
              <option value="TW">Taiwan</option>
              <option value="TJ">Tajikistan</option>
              <option value="TZ">Tanzania</option>
              <option value="TH">Thailand</option>
              <option value="TL">Timor-Leste</option>
              <option value="TG">Togo</option>
              <option value="TO">Tonga</option>
              <option value="TT">Trinidad and Tobago</option>
              <option value="TN">Tunisia</option>
              <option value="TR">Turkey</option>
              <option value="TM">Turkmenistan</option>
              <option value="TV">Tuvalu</option>
              <option value="UG">Uganda</option>
              <option value="UA">Ukraine</option>
              <option value="AE">United Arab Emirates</option>
              <option value="GB">United Kingdom</option>
              <option value="US">United States</option>
              <option value="UY">Uruguay</option>
              <option value="UZ">Uzbekistan</option>
              <option value="VU">Vanuatu</option>
              <option value="VE">Venezuela</option>
              <option value="VN">Vietnam</option>
              <option value="YE">Yemen</option>
              <option value="ZM">Zambia</option>
              <option value="ZW">Zimbabwe</option>
            </select>
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Province</label>
            <select class="form-select shadow-none head-dr-dropdown" id="disprovince">
              <option value="">Select Province</option>
              <option value="AB">Alberta</option>
              <option value="BC">British Columbia</option>
              <option value="MB">Manitoba</option>
              <option value="NB">New Brunswick</option>
              <option value="NL">Newfoundland and Labrador</option>
              <option value="NS">Nova Scotia</option>
              <option value="NT">Northwest Territories</option>
              <option value="NU">Nunavut</option>
              <option value="ON">Ontario</option>
              <option value="PE">Prince Edward Island</option>
              <option value="QC">Quebec</option>
              <option value="SK">Saskatchewan</option>
              <option value="YT">Yukon</option>
            </select>
          </div>
        </div>
      </div>

      <p class="co-title-1 mb-3">Working Area</p>
      <div id="cards-container">
        <div class="card-container">
          <div class="card rounded-4 p-3 shadow-none border map-card">
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for="">Area Code</label>
              <input
                type="text"
                class="form-control shadow-none postal-input"
                placeholder="Enter Postal code"
              />
            </div>
            <div id="map" class="map-container"></div>
          </div>
        </div>
      </div>
      <a
        href="javascript:"
        class="text-link-2 text-blue-1 border-0 my-3 d-table postal-area-adder-1"
        ><i class="fas fa-plus me-1"></i> Add more...</a
      >

      <p class="co-title-2 mt-4 mb-2">Personal Identification</p>
      <label class="fw-medium opacity-50 mb-1" for=""
        >Upload Driver License (Font and back side)</label
      >
      <div class="row mt-4 mb-3">
        <div class="col-md-6">
          <form action="/" class="dropzone dz-clickable h-100" id="dlfront">
            <div class="dz-default dz-message">
              <img
                src="/images/upload.webp"
                alt="Upload"
                width="100"
                height="100"
                class="dl-upload-img-placeholder-1"
              />
              <p class="dlupload-text-1">Select your file or drag and drop it here</p>
              <p class="dlupload-text-2">Front side</p>
            </div>
          </form>
        </div>
        <div class="col-md-6">
          <form action="/" class="dropzone dz-clickable h-100" id="dlback">
            <div class="dz-default dz-message">
              <img
                src="/images/upload.webp"
                alt="Upload"
                width="100"
                height="100"
                class="dl-upload-img-placeholder-1"
              />
              <p class="dlupload-text-1">Select your file or drag and drop it here</p>
              <p class="dlupload-text-2">Back side</p>
            </div>
          </form>
        </div>
      </div>

      <p class="co-title-1 mb-3">Work Schedule</p>
      <div class="row">
        <div class="col-md-12">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Select Working Days</label>
            <div class="row g-3">
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdSunday">
                  <input type="checkbox" name="" id="swdSunday" class="swd-check" />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Sunday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdMonday">
                  <input type="checkbox" name="" id="swdMonday" class="swd-check" />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Monday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdTuesday">
                  <input type="checkbox" name="" id="swdTuesday" class="swd-check" />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Tuesday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdWednesday">
                  <input type="checkbox" name="" id="swdWednesday" class="swd-check" />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Wednesday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdThursday">
                  <input type="checkbox" name="" id="swdThursday" class="swd-check" />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Thursday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdFriday">
                  <input type="checkbox" name="" id="swdFriday" class="swd-check" />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Friday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdSaturday">
                  <input type="checkbox" name="" id="swdSaturday" class="swd-check" />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Saturday</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Tuesday - Sunday)</label
            >
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="12 PM - 7 AM"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Working Hours (Monday)</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="2 PM - 2 AM"
            />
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
    <!-- <?php /* area code slider */?> -->
    <div class="slider-1" id="area-code-slider">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Area Codes</p>
        <a href="javascript:" class="slider-1-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
        width="600"
        height="300"
        style="border: 0"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        class="w-100 rounded-2 mb-3"
      ></iframe>
      <p class="opacity-50 fw-semibold mb-2">Area Codes</p>
      <p class="fw-medium mb-1">M2N 3X1</p>
      <p class="fw-medium mb-1">M2N 3X1</p>
      <p class="fw-medium mb-1">N3O 4Y2</p>
      <p class="fw-medium mb-1">O4P 5Z3</p>
      <p class="fw-medium mb-1">P5Q 6A4</p>
      <p class="fw-medium mb-1">Q6R 7B5</p>
      <p class="fw-medium mb-1">R7S 8C6</p>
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
        class="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-md"
        role="document"
      >
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-semibold d-table mx-auto" id="modalTitleId">
              Delete Driver
            </h5>
          </div>
          <div class="modal-body text-center">
            <i class="fas fa-exclamation-triangle fa-2x mb-2 text-danger"></i>
            <p class="fw-medium">Are you sure,<br />you want to delete this driver?</p>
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
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Staff / Drivers");
  },
  head() {
    return {
      title: "Drivers",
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
