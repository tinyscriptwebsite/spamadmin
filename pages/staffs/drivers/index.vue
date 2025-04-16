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
          <user-selector />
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
    <div class="row gx-3">
      <v-card flat rounded="xl" class="pa-4 mb-10">
        <div class="cc-header-1 row align-items-center">
          <div class="cc-header-1-col col-6">
            <div class="form-group position-relative search-input-group h-100">
              <input
                type="text"
                class="form-control shadow-none search-input h-100"
                placeholder="Search..."
                id="to-search"
                v-model="search"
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
            <v-card outlined rounded="lg" class="pa-1">
              <v-tabs
                v-model="querySwitch"
                hide-slider
                fixed-tabs
                :show-arrows="false"
                height="38"
                active-class="blue white--text rounded-lg"
                class="primary--text"
              >
                <v-tab v-for="item in tabs" :key="item">{{ item }}</v-tab>
              </v-tabs>
            </v-card>
          </div>
        </div>

        <v-data-table
          :headers="headers"
          hide-default-footer
          :items="list"
          :items-per-page="20"
          :mobile-breakpoint="0"
          class="elevation-0"
          :search="search"
          :page.sync="page"
          :loading="loading"
          item-key="_id"
          @page-count="pageCount = $event"
        >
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
              <span class="font-weight-bold black--text">{{ item.fullName }}</span
              ><br />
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
              <a
                href="/app-release-asdsdsdsd2133423434(16_04_04).apk"
                class="list-action-1"
                title="View Docs"
                ><img
                  src="/images/doc-view-icon-1.png"
                  width="24"
                  height="24"
                  alt="View Docs"
                  class="d-block mw-100 h-auto"
              /></a>

              <nuxt-link
                :to="`/staffs/drivers/details/${item._id}`"
                class="text-blue-1 mx-1 mt-1"
                title="View"
                ><i class="fas fa-eye"></i
              ></nuxt-link>
              <nuxt-link
                :to="`/staffs/drivers/edit/${item?._id}`"
                class="text-blue-1 mx-1 mt-1"
                title="Edit"
                ><i class="fas fa-pencil"></i
              ></nuxt-link>
              <delete-driver :id="item._id" @update="getData" />
            </div>
          </template>
        </v-data-table>
        <div class="d-flex align-center justify-end">
          <v-pagination
            v-model="page"
            class="elevation-0"
            color="primary"
            circle
            total-visible="5"
            prev-icon="mdi-menu-left"
            next-icon="mdi-menu-right"
            :length="pageCount"
          ></v-pagination>
        </div>
      </v-card>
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
      script: [
        {
          src:
            "https://maps.googleapis.com/maps/api/js?key=AIzaSyBexXVXQ0Y0FKNo8bxql4epvWZ20e4onWQ&libraries=places",
          type: "text/javascript",
          async: true,
          defer: true,
        },
      ],
    };
  },
  data() {
    return {
      tabs: ["All", "Online", "Offline", "suspended"],
      querySwitch: 0,
      query: "",
      loading: false,
      search: "",
      list: [],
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
  created() {
    this.getData();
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
    getData() {
      this.list = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/driver?page=${this.page}&limit=${this.limit}&deleted=false${this.query}`,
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
