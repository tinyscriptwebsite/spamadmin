<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-3">
      <datepicker-component @update="afterUpdateDate" />
      <div class="d-flex align-center justify-space-between">
        <user-selector />
        <v-divider vertical class="px-1" />
        <!-- <add-driver @update="getData" /> -->
        <nuxt-link to="/staffs/drivers/adddriver"
          class="btn-blue-1 text-decoration-none d-table ms-auto white--text">Add Driver</nuxt-link>
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-md-3 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-header-1 row align-items-center">
            <p class="card-header-text-1 text-dark mb-2">Total Salary</p>
            <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
              <p class="title-1">${{ state?.totalSalary?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state?.totalSalary?.growth)}`">
                {{ state?.totalSalary?.growth }}%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#ts-timeline"><i class="fas fa-eye me-1"></i> View</a>
            </div>
            <div class="col-6 text-end">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener border-0" data-id="#ts-charts"><i
                  class="fas fa-chart-simple me-1"></i>
                Analytics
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
              <p class="title-1">${{ state.totalOrderDeliverd?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state?.totalOrderDeliverd?.growth)}`">
                {{ state.totalOrderDeliverd?.growth }}%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#to-timeline"><i class="fas fa-eye me-1"></i> View</a>
            </div>
            <div class="col-6 text-end">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener border-0" data-id="#to-charts"><i
                  class="fas fa-chart-simple me-1"></i>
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
              <p class="title-1">${{ state.totalReceivable?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state.totalReceivable?.growth)}`">
                {{ state.totalReceivable?.growth }}%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#tsa-timeline"><i class="fas fa-eye me-1"></i> View</a>
            </div>
            <div class="col-6 text-end">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener border-0" data-id="#tsa-charts"><i
                  class="fas fa-chart-simple me-1"></i>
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
              <p class="title-1">${{ state.totalProductQuantity?.value || 0 }}</p>
            </div>
            <div class="card-header-cntnt-holder col-6 text-end">
              <p :class="`card-header-text-2 ${getGrowthColor(state.totalProductQuantity?.growth)}`">
                {{ state.totalProductQuantity?.growth }}%</p>
            </div>
          </div>
          <div class="card-body-1 row">
            <div class="col-6">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener border-0"
                data-id="#psq-timeline"><i class="fas fa-eye me-1"></i> View</a>
            </div>
            <div class="col-6 text-end">
              <a href="javascript:" class="text-link-1 opacity-75 ao-analytics-opener border-0" data-id="#psq-charts"><i
                  class="fas fa-chart-simple me-1"></i>
                Analytics
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="col-4 mb-3">
        <div class="card rounded-4 p-3">
          <div class="card-body-1 row align-items-center collection-opener cursor-pointer">
            <div class="col-6">
              <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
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
          <div class="card-body-1 row align-items-center collection-opener cursor-pointer">
            <div class="col-6">
              <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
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
              <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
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
    <div class="row gx-3">
      <v-card flat rounded="xl" class="pa-4 mb-10">
        <div class="cc-header-1 row align-items-center">
          <div class="cc-header-1-col col-6">
            <div class="form-group position-relative search-input-group h-100">
              <input type="text" class="form-control shadow-none search-input h-100" placeholder="Search..."
                id="to-search" v-model="search" />
              <img src="/images/Icon-search.svg" width="15" height="16" alt="🔍" class="search-input-icon" />
            </div>
          </div>
          <div class="cc-header-1-col col-6">
            <v-card outlined rounded="lg" class="pa-1">
              <v-tabs v-model="querySwitch" hide-slider fixed-tabs :show-arrows="false" height="38"
                active-class="blue white--text rounded-lg" class="primary--text">
                <v-tab v-for="item in tabs" :key="item">{{ item }}</v-tab>
              </v-tabs>
            </v-card>
          </div>
        </div>

        <v-data-table :headers="headers" hide-default-footer :items="customerList" :items-per-page="20"
          :mobile-breakpoint="0" class="elevation-0" :search="search" :page.sync="page" :loading="loading"
          item-key="_id" @page-count="pageCount = $event">
          <template #[`item.delivered`]="{ item }"> {{ item.delivered }} gm </template>
          <template #[`item.revenue`]="{ item }"> ${{ item.revenue }} </template>
          <template #[`item.paidCollection`]="{ item }">
            ${{ item.paidCollection }}
          </template>
          <template #[`item.unpaidCollection`]="{ item }">
            ${{ item.unpaidCollection }}
          </template>
          <template #[`item.workingArea`]="{ item }">
            <div>
              <span class="font-weight-bold grey--text">{{
                item.workingArea?.length > 0 ? `${item.workingArea?.length}+` : 0
              }}</span>
              <area-code-review :area="item.workingArea" :mapKey="`map${item._id}`" />
            </div>
          </template>
          <template #[`item.fullName`]="{ item }">
            <div>
              <span class="font-weight-bold black--text">{{ item.fullName }}</span><br />
              {{ item.phone }}
            </div>
          </template>
          <template #[`item.status`]="{ item }">
            <div>
              <span v-if="item.isOnline" class="badge badge-green-1">Online</span>
              <span v-else class="badge badge-red-1">Offline</span>
            </div>
          </template>
          <template #[`item.createdAt`]="{ item }">
            <div>
              {{ new Date(item.createdAt).toDateString("ca") }}
            </div>
          </template>
          <template #[`item.actions`]="{ item }">
            <div class="list-actions">
              <a href="/app-release-asdsdsdsd2133423434(16_04_04).apk" class="list-action-1" title="View Docs"><img
                  src="/images/doc-view-icon-1.png" width="24" height="24" alt="View Docs"
                  class="d-block mw-100 h-auto" /></a>

              <nuxt-link :to="`/staffs/drivers/details/${item._id}`" class="text-blue-1 mx-1 mt-1" title="View"><i
                  class="fas fa-eye"></i></nuxt-link>
              <nuxt-link :to="`/staffs/drivers/edit/${item?._id}`" class="text-blue-1 mx-1 mt-1" title="Edit"><i
                  class="fas fa-pencil"></i></nuxt-link>
              <delete-driver :id="item._id" @update="getData" />
            </div>
          </template>
        </v-data-table>
        <div class="d-flex align-center justify-end">
          <v-pagination v-model="page" class="elevation-0" color="primary" circle total-visible="5"
            prev-icon="mdi-menu-left" next-icon="mdi-menu-right" :length="pageCount"></v-pagination>
        </div>
      </v-card>
    </div>

    <!-- <?php /* collection slider */?> -->
    <div class="collection-slider">
      <div class="di-header mb-3">
        <p class="di-title-1">Unpaid Collection</p>
        <a href="javascript:" class="collection-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button class="accordion-button shadow-none" type="button" data-bs-toggle="collapse"
            data-bs-target="#pq-acc-1" aria-expanded="true" aria-controls="pq-acc-1">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#pq-acc-2" aria-expanded="false" aria-controls="pq-acc-2">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#pq-acc-3" aria-expanded="false" aria-controls="pq-acc-3">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#pq-acc-4" aria-expanded="false" aria-controls="pq-acc-4">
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
        <a href="javascript:" class="rollover-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button class="accordion-button shadow-none" type="button" data-bs-toggle="collapse"
            data-bs-target="#sq-acc-1" aria-expanded="true" aria-controls="sq-acc-1">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#sq-acc-2" aria-expanded="false" aria-controls="sq-acc-2">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#sq-acc-3" aria-expanded="false" aria-controls="sq-acc-3">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#sq-acc-4" aria-expanded="false" aria-controls="sq-acc-4">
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
        <a href="javascript:" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="charts-holder-1">
        <div class="charts-holder-1-header row">
          <div class="col-5">
            <p class="charts-holder-1-title-1">Statistics</p>
          </div>
          <div class="col-7 d-inline-flex justify-content-between">
            <div class="nav nav-pills me-0 ms-auto d-stat-pills" role="tablist" aria-orientation="vertical">
              <button class="nav-link active" id="d-stat-today-tab" data-bs-toggle="pill" data-bs-target="#d-stat-today"
                type="button" role="tab" aria-controls="d-stat-today" aria-selected="true">
                Today
              </button>
              <button class="nav-link" id="d-stat-tm-tab" data-bs-toggle="pill" data-bs-target="#d-stat-tm"
                type="button" role="tab" aria-controls="d-stat-tm" aria-selected="false">
                This month
              </button>
              <button class="nav-link" id="d-stat-lm-tab" data-bs-toggle="pill" data-bs-target="#d-tat-lm" type="button"
                role="tab" aria-controls="d-tat-lm" aria-selected="false">
                Last month
              </button>
            </div>
          </div>
        </div>
        <div class="charts-holder-1-body">
          <div class="tab-content d-stat-tabs">
            <div class="tab-pane active show" id="d-stat-today" role="tabpanel" aria-labelledby="d-stat-today-tab"
              tabindex="0">
              <div id="dcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                yesterday
              </p>
            </div>
            <div class="tab-pane" id="d-stat-tm" role="tabpanel" aria-labelledby="d-stat-tm-tab" tabindex="0">
              <div id="dcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                last month
              </p>
            </div>
            <div class="tab-pane" id="d-tat-lm" role="tabpanel" aria-labelledby="d-stat-lm-tab" tabindex="0">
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
        <a href="javascript:" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="charts-holder-1">
        <div class="charts-holder-1-header row">
          <div class="col-5">
            <p class="charts-holder-1-title-1">Statistics</p>
          </div>
          <div class="col-7 d-inline-flex justify-content-between">
            <div class="nav nav-pills me-0 ms-auto d-stat-pills" role="tablist" aria-orientation="vertical">
              <button class="nav-link active" id="to-d-stat-today-tab" data-bs-toggle="pill"
                data-bs-target="#to-d-stat-today" type="button" role="tab" aria-controls="to-d-stat-today"
                aria-selected="true">
                Today
              </button>
              <button class="nav-link" id="to-d-stat-tm-tab" data-bs-toggle="pill" data-bs-target="#to-d-stat-tm"
                type="button" role="tab" aria-controls="to-d-stat-tm" aria-selected="false">
                This month
              </button>
              <button class="nav-link" id="to-d-stat-lm-tab" data-bs-toggle="pill" data-bs-target="#to-d-stat-lm"
                type="button" role="tab" aria-controls="to-d-stat-lm" aria-selected="false">
                Last month
              </button>
            </div>
          </div>
        </div>
        <div class="charts-holder-1-body">
          <div class="tab-content d-stat-tabs">
            <div class="tab-pane active show" id="to-d-stat-today" role="tabpanel" aria-labelledby="to-d-stat-today-tab"
              tabindex="0">
              <div id="todcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                yesterday
              </p>
            </div>
            <div class="tab-pane" id="to-d-stat-tm" role="tabpanel" aria-labelledby="to-d-stat-tm-tab" tabindex="0">
              <div id="todcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                last month
              </p>
            </div>
            <div class="tab-pane" id="to-d-stat-lm" role="tabpanel" aria-labelledby="to-d-stat-lm-tab" tabindex="0">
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
        <a href="javascript:" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="charts-holder-1">
        <div class="charts-holder-1-header row">
          <div class="col-5">
            <p class="charts-holder-1-title-1">Statistics</p>
          </div>
          <div class="col-7 d-inline-flex justify-content-between">
            <div class="nav nav-pills me-0 ms-auto d-stat-pills" role="tablist" aria-orientation="vertical">
              <button class="nav-link active" id="tsa-d-stat-today-tab" data-bs-toggle="pill"
                data-bs-target="#tsa-d-stat-today" type="button" role="tab" aria-controls="tsa-d-stat-today"
                aria-selected="true">
                Today
              </button>
              <button class="nav-link" id="tsa-d-stat-tm-tab" data-bs-toggle="pill" data-bs-target="#tsa-d-stat-tm"
                type="button" role="tab" aria-controls="tsa-d-stat-tm" aria-selected="false">
                This month
              </button>
              <button class="nav-link" id="tsa-d-stat-lm-tab" data-bs-toggle="pill" data-bs-target="#tsa-d-stat-lm"
                type="button" role="tab" aria-controls="tsa-d-stat-lm" aria-selected="false">
                Last month
              </button>
            </div>
          </div>
        </div>
        <div class="charts-holder-1-body">
          <div class="tab-content d-stat-tabs">
            <div class="tab-pane active show" id="tsa-d-stat-today" role="tabpanel"
              aria-labelledby="tsa-d-stat-today-tab" tabindex="0">
              <div id="tsadcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                yesterday
              </p>
            </div>
            <div class="tab-pane" id="tsa-d-stat-tm" role="tabpanel" aria-labelledby="tsa-d-stat-tm-tab" tabindex="0">
              <div id="tsadcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                last month
              </p>
            </div>
            <div class="tab-pane" id="tsa-d-stat-lm" role="tabpanel" aria-labelledby="tsa-d-stat-lm-tab" tabindex="0">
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
        <a href="javascript:" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="charts-holder-1">
        <div class="charts-holder-1-header row">
          <div class="col-5">
            <p class="charts-holder-1-title-1">Statistics</p>
          </div>
          <div class="col-7 d-inline-flex justify-content-between">
            <div class="nav nav-pills me-0 ms-auto d-stat-pills" role="tablist" aria-orientation="vertical">
              <button class="nav-link active" id="psq-d-stat-today-tab" data-bs-toggle="pill"
                data-bs-target="#psq-d-stat-today" type="button" role="tab" aria-controls="psq-d-stat-today"
                aria-selected="true">
                Today
              </button>
              <button class="nav-link" id="psq-d-stat-tm-tab" data-bs-toggle="pill" data-bs-target="#psq-d-stat-tm"
                type="button" role="tab" aria-controls="psq-d-stat-tm" aria-selected="false">
                This month
              </button>
              <button class="nav-link" id="psq-d-stat-lm-tab" data-bs-toggle="pill" data-bs-target="#psq-d-stat-lm"
                type="button" role="tab" aria-controls="psq-d-stat-lm" aria-selected="false">
                Last month
              </button>
            </div>
          </div>
        </div>
        <div class="charts-holder-1-body">
          <div class="tab-content d-stat-tabs">
            <div class="tab-pane active show" id="psq-d-stat-today" role="tabpanel"
              aria-labelledby="psq-d-stat-today-tab" tabindex="0">
              <div id="psqdcharttoday"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                yesterday
              </p>
            </div>
            <div class="tab-pane" id="psq-d-stat-tm" role="tabpanel" aria-labelledby="psq-d-stat-tm-tab" tabindex="0">
              <div id="psqdcharttm"></div>
              <p class="d-stat-text-1">
                <i class="fas fa-long-arrow-up me-1 text-green-1"></i> 300 (22%) more than
                last month
              </p>
            </div>
            <div class="tab-pane" id="psq-d-stat-lm" role="tabpanel" aria-labelledby="psq-d-stat-lm-tab" tabindex="0">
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
        <a href="javascript:" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button class="accordion-button shadow-none" type="button" data-bs-toggle="collapse"
            data-bs-target="#pq-acc-1" aria-expanded="true" aria-controls="pq-acc-1">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#pq-acc-2" aria-expanded="false" aria-controls="pq-acc-2">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#pq-acc-3" aria-expanded="false" aria-controls="pq-acc-3">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#pq-acc-4" aria-expanded="false" aria-controls="pq-acc-4">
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
        <a href="javascript:" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button class="accordion-button shadow-none" type="button" data-bs-toggle="collapse"
            data-bs-target="#to-acc-1" aria-expanded="true" aria-controls="to-acc-1">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#to-acc-2" aria-expanded="false" aria-controls="to-acc-2">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#to-acc-3" aria-expanded="false" aria-controls="to-acc-3">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#to-acc-4" aria-expanded="false" aria-controls="to-acc-4">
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
        <a href="javascript:" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button class="accordion-button shadow-none" type="button" data-bs-toggle="collapse"
            data-bs-target="#tsa-acc-1" aria-expanded="true" aria-controls="tsa-acc-1">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#tsa-acc-2" aria-expanded="false" aria-controls="tsa-acc-2">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#tsa-acc-3" aria-expanded="false" aria-controls="tsa-acc-3">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#tsa-acc-4" aria-expanded="false" aria-controls="tsa-acc-4">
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
        <a href="javascript:" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="accordion cust-acc-1">
        <div class="accordion-item">
          <button class="accordion-button shadow-none" type="button" data-bs-toggle="collapse"
            data-bs-target="#psq-acc-1" aria-expanded="true" aria-controls="psq-acc-1">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#psq-acc-2" aria-expanded="false" aria-controls="psq-acc-2">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#psq-acc-3" aria-expanded="false" aria-controls="psq-acc-3">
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
          <button class="accordion-button shadow-none collapsed" type="button" data-bs-toggle="collapse"
            data-bs-target="#psq-acc-4" aria-expanded="false" aria-controls="psq-acc-4">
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
import { calculateGrowth, deliveredStatuses, filterByStatuse, growthColor } from '~/utils/utils';

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Staff / Drivers");
  },
  head() {
    return {
      title: "Drivers",
    };
  },
  data() {
    return {
      tabs: ["All", "Online", "Offline", "suspended"],
      querySwitch: 0,
      state: {
        totalSalary: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalOrderDeliverd: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalReceivable: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalProductQuantity: {
          value: 0,
          growth: "",
          timeline: []
        },
      },
      query: "",
      loading: false,
      search: "",
      list: [],
      orderlist: [],
      orderAllList: [],
      customerList: [],
      customerAllList: [],
      page: 1,
      limit: 500,
      pageCount: 0,
      headers: [
        {
          text: "Name",
          align: "start",
          sortable: false,
          value: "fullName",

          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Area Code",
          value: "workingArea",
          sortable: false,
          class: "text-no-wrap subtitle-1 ",
          groupable: false,
          filterable: false,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Starting Date",
          value: "createdAt",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Delivered",
          value: "delivered",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Revenue",
          value: "revenue",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Unpaid Collection",
          value: "unpaidCollection",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Paid Collection",
          value: "paidCollection",
          sortable: true,
          class: "text-no-wrap subtitle-1 ",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap"],
        },
        {
          text: "Status",
          value: "status",
          sortable: true,
          groupable: true,
          filterable: true,
          class: "text-no-wrap subtitle-1 ",
        },
        { text: "Action", value: "actions", class: "text-no-wrap subtitle-1 " },
      ],
    };
  },
  watch: {
    querySwitch(newVal) {
      switch (newVal) {
        case 0:
          this.query = "";
          break;
        case 1:
          this.query = "&isOnline=true";
          break;
        case 2:
          this.query = "&isOnline=false";
          break;
        case 3:
          this.query = "&hasAccess=false";
          break;

        default:
          break;
      }
      this.getData();
    },
  },
  methods: {
    getGrowthColor(value) {
      return growthColor(value);
    },
    afterUpdateDate(selectedDate) {
      const end = new Date(selectedDate.end);
      const originalStart = new Date(selectedDate.start);

      // Save original range for later filtering
      this.originalStart = new Date(originalStart);
      this.originalEnd = new Date(end);
      // Calculate duration (in days)
      const durationInMs = end - originalStart;
      const durationInDays = Math.ceil(durationInMs / (1000 * 60 * 60 * 24));

      // Set 3x range
      const newStart = new Date(end);
      newStart.setDate(end.getDate() - durationInDays * 3);

      newStart.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);

      this.start = newStart;
      this.end = end;
      this.getData();
    },


    getData: async function () {
      if (process.client) {
        try {
          const { data } = await this.$axios.get(
            `/api/v1/customer/driver?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`
          );
          this.orderAllList = data?.data.orderDocs || []
          this.customerAllList = data?.data.customerDocs || []
          this.list = data.data?.customerDocs;
          // Filter to show only orders within original selected range
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          originalStart.setHours(0, 0, 0, 0);
          originalEnd.setHours(23, 59, 59, 999);

          this.orderlist = this.orderAllList.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          });
          this.customerList = this.customerAllList.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          })
          // Filter data for the previous same-sized range
          const previousStart = new Date(originalStart);
          previousStart.setDate(originalStart.getDate() - (originalEnd - originalStart) / (1000 * 60 * 60 * 24));

          const previousEnd = new Date(originalStart);
          previousEnd.setDate(originalStart.getDate() - 1);
          previousStart.setHours(0, 0, 0, 0);
          previousEnd.setHours(23, 59, 59, 999);
          const previousPeriodOrders = this.orderAllList.filter(order => {
            const createdAt = new Date(order.createdAt);

            return createdAt >= previousStart && createdAt <= previousEnd;
          });
          const previousPeriodCustomers = this.customerAllList.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= previousStart && createdAt <= previousEnd;
          });
          const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);
          const customers = this.customerList;
          const orders = this.orderlist
          const Receivable = filterByStatuse(deliveredStatuses, orders);
          const orderDeliverd = filterByStatuse(deliveredStatuses, orders);

          const Salary = sumByKey('salary', customers);
          const OrderDeliverd = sumByKey('order', orderDeliverd);
          const ReceivableAmount = sumByKey('receivedAmount', Receivable);
          const ProductQuantity = sumByKey('orderQuantity', orders);

          const prevReceivableList = filterByStatuse(deliveredStatuses, previousPeriodOrders);
          const prevOrderDeliverdList = filterByStatuse(deliveredStatuses, previousPeriodOrders);

          const prevTotalSalary = sumByKey('salary', previousPeriodCustomers);
          const prevtotalOrderDeliverd = sumByKey('order', prevOrderDeliverdList);
          const prevReceivable = sumByKey('receivedAmount', prevReceivableList);
          const prevtotalProductQuantity = sumByKey('orderQuantity', previousPeriodOrders);

          const SalaryGrowth = calculateGrowth(Salary, prevTotalSalary);
          const OrderDeliverdGrowth = calculateGrowth(OrderDeliverd, prevtotalOrderDeliverd);
          const receivableGrowth = calculateGrowth(ReceivableAmount, prevReceivable);
          const ProductQuantityGrowth = calculateGrowth(ProductQuantity, prevtotalProductQuantity);

          this.state = {
            totalSalary: {
              value: Salary,
              growth: SalaryGrowth,
            },
            totalOrderDeliverd: {
              value: OrderDeliverd,
              growth: OrderDeliverdGrowth,
            },
            totalProductQuantity: {
              value: ProductQuantity,
              growth: ProductQuantityGrowth,
            },
            totalReceivable: {
              value: ReceivableAmount,
              growth: receivableGrowth,
              // timeline: dateWiseReceivable.map((dateWiseOrder) => {
              //   return {
              //     first: dateWiseOrder.date, second: `$${dateWiseOrder.orders.reduce((total, order) => total + order.receivedAmount, 0)}`,
              //     details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`, second: `$${order.receivedAmount}` } })
              //   }
              // }
              // )
            },

          }





        } catch (error) {
          console.error('Failed to fetch finance chart data:', error);
        }
      }
    }

    // getData() {
    //   this.list = [];
    //   this.loading = true;
    //   this.$axios({
    //     url: `/api/v1/customer/driver?page=${this.page}&limit=${this.limit}&deleted=false${this.query}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
    //     method: "get",
    //   })
    //     .then((response) => {
    //       this.loading = false;
    //       if (response.data.status) {
    //         const orders = response.data?.orderDocs || [];
    //         const customers = response.data?.customerDocs || [];

    //         // Store original lists
    //         this.orderAllList = orders;
    //         this.customerAllList = customers;
    //         console.log("orders", orders, customers)
    //         // Filter to show only orders within original selected range
    //         const originalStart = new Date(this.originalStart);
    //         const originalEnd = new Date(this.originalEnd);
    //         originalStart.setHours(0, 0, 0, 0);
    //         originalEnd.setHours(23, 59, 59, 999);

    //         this.orderlist = this.orderAllList.filter(order => {
    //           const createdAt = new Date(order.createdAt);
    //           return createdAt >= originalStart && createdAt <= originalEnd;
    //         });
    //         this.customerList = this.customerAllList.filter(order => {
    //           const createdAt = new Date(order.createdAt);
    //           return createdAt >= originalStart && createdAt <= originalEnd;
    //         });
    //         // Filter data for the previous same-sized range
    //         const previousStart = new Date(originalStart);
    //         previousStart.setDate(originalStart.getDate() - (originalEnd - originalStart) / (1000 * 60 * 60 * 24));

    //         const previousEnd = new Date(originalStart);
    //         previousEnd.setDate(originalStart.getDate() - 1);
    //         previousStart.setHours(0, 0, 0, 0);
    //         previousEnd.setHours(23, 59, 59, 999);
    //         const previousPeriodOrders = this.orderAllList.filter(order => {
    //           const createdAt = new Date(order.createdAt);

    //           return createdAt >= previousStart && createdAt <= previousEnd;
    //         });
    //         const previousPeriodCustomers = this.customerAllList.filter(order => {
    //           const createdAt = new Date(order.createdAt);
    //           return createdAt >= previousStart && createdAt <= previousEnd;
    //         });



    //         this.list = response.data.data?.customerDocs;

    //         const totalSalary = this.list.reduce(
    //           (acc, doc) => acc + doc.salary,
    //           0
    //         );
    //         this.state = {
    //           totalSalary
    //         }
    //       } else if (response.data.message)
    //         this.$root.Notification.error(response.data.message);
    //     })
    //     .catch((e) => {
    //       this.loading = false;
    //       if (e?.response?.data?.message)
    //         this.$root.Notification.error(e.response.data.message);
    //     });
    // },
  },
  // methods: {
  //   getData() {
  //     this.list = [];
  //     this.loading = true;
  //     this.$axios({
  //       url: `/api/v1/customer/driver?page=${this.page}&limit=${this.limit}&deleted=false${this.query}`,
  //       method: "get",
  //     })
  //       .then((response) => {
  //         this.loading = false;
  //         if (response.data.status) {
  //           this.list = response.data.data;

  //           const totalSalary = this.list.reduce(
  //             (acc, doc) => acc + doc.salary,
  //             0
  //           );
  //           this.state = {
  //             totalSalary
  //           }
  //         } else if (response.data.message)
  //           this.$root.Notification.error(response.data.message);
  //       })
  //       .catch((e) => {
  //         this.loading = false;
  //         if (e?.response?.data?.message)
  //           this.$root.Notification.error(e.response.data.message);
  //       });
  //   },
  // },
};
</script>
