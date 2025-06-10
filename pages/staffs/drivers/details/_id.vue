<template>
  <div>
    <loading-card v-if="loading" />
    <div v-else>
      <div class="row gx-3 align-items-center">
        <div class="col-7 mb-2 d-inline-flex align-items-center">
          <v-btn icon @click="$router.go(-1)" class="text-decoration-none me-3 text-dark opacity-75 title-1"><i
              class="fas fa-long-arrow-left"></i></v-btn>
          <div class="od-driver-card flex-grow-1">
            <span class="od-driver-status bg-green-1"></span>

            <div class="od-driver-card-dp-holder">
              <img v-if="driver?.avatar" :src="`http://api.spamadmin.cloud/files/${driver?.avatar}`"
                :alt="driver?.fullName" width="54" height="54" class="object-fit-cover w-100 h-100" />
              <img v-else src="/images/user-placeholder.webp" :alt="driver?.fullname" width="54" height="54"
                class="object-fit-cover w-100 h-100" />
            </div>
            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-name d-flex align-center">
                {{ driver?.fullName }} (<span class="px-2 text-uppercase">{{
                  driver?.workingArea?.join(", ")
                }}</span>)

                <chat-with-person v-if="driver && driver.activeOrder" :orderId="driver.activeOrder"
                  :name="driver.fullName" />
              </p>
              <div class="d-flex flex-wrap">
                <contact-info v-if="driver" :driver="driver" />
                <a href="/app-release-asdsdsdsd2133423434(16_04_04).apk"
                  class="text-link-2 text-blue-1 border-blue-1 me-4 d-table"><i class="fas fa-download me-1"></i>
                  Download APK</a>
                <generate-password v-if="driver" :id="driver._id" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-5 d-flex justify-end align-center">
          <complaint v-if="driver" :defaultQuery="`?people=${driver._id}`" />
          <pay-salary v-if="driver" :id="driver._id" />

          <suspension v-if="driver" :id="driver._id" />
          <datepicker-component @update="afterUpdateDate" />
        </div>
      </div>
      <div class="row gx-3 mt-2">
        <!-- <div class="col-md-2 mb-3">
          <driver-total-deliveries v-if="driver" :id="$route.params.id"
            :defaultQuery="`&createdAt[gte]=${start}&createdAt[lte]=${end}`" :start="start" :end="end"
            :originalStart="originalStart" :originalEnd="originalEnd" />
        </div> -->
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Total Deliveries</p>
              <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
                <p class="title-1">${{ state.totalDeliveries?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.totalDeliveries?.growth)}`">
                  {{ state.totalDeliveries?.growth }}%</p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                  @click="openTimeline('Total Deliveries', state.totalDeliveries?.value, state.totalDeliveries?.timeline)">View</a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics title="Total Deliveries" :data="orderlist" calcKey="totalDeliveries" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Total Receivable</p>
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
                <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                  @click="openTimeline('Total Received Amount', state.totalReceivable?.value, state.totalReceivable?.timeline)">View</a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics title="Total Received Amount" :data="orderlist" calcKey="receivedAmount" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Unpaid Collection</p>
              <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
                <p class="title-1">${{ state.unpaidCollection?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.unpaidCollection?.growth)}`">
                  {{ state.unpaidCollection?.growth }}%</p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                  @click="openTimeline('Unpaid Collection', state.unpaidCollection?.value, state.unpaidCollection?.timeline)">View</a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics title="Unpaid Collection" :data="orderlist" calcKey="unpaidCollection" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Received Collection</p>
              <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
                <p class="title-1">${{ state.receivedCollection?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.receivedCollection?.growth)}`">
                  {{ state.receivedCollection?.growth }}%</p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                  @click="openTimeline('Received Collection', state.receivedCollection?.value, state.receivedCollection?.timeline)">View</a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics title="Received Collection" :data="orderlist" calcKey="RecieveCollection" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Average Deliveries/Day</p>
              <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
                <p class="title-1">${{ state.averageDeliveriesDay?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.averageDeliveriesDay?.growth)}`">
                  {{ state.averageDeliveriesDay?.growth }}%</p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                  @click="openTimeline('Average Deliveries/Day', state.averageDeliveriesDay?.value, state.averageDeliveriesDay?.timeline)">View</a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics title="Average Deliveries/Day" :data="orderlist" calcKey="AvgDeliveries" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Product Sold</p>
              <div class="card-header-img-holder col-6 d-inline-flex  flex-wrap align-items-center">
                <p class="title-1">{{ state.productSold?.value || 0 }}gm</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.productSold?.growth)}`">
                  {{ state.productSold?.growth }}%</p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a href="javascript:" class="text-link-1 ao-analytics-opener opacity-75"
                  @click="openTimeline('Product Sold', state.productSold?.value, state.productSold?.timeline)">View</a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics title="Product Sold" :data="orderlist" calcKey="orderQuantity" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- code -->
      <!-- <driver-orders-status :id="$route.params.id" :defaultQuery="`&createdAt[gte]=${start}&createdAt[lte]=${end}`"
        :start="start" :end="end" :originalStart="originalStart" :originalEnd="originalEnd" /> -->
      <div class="row gx-3 mt-2 row-cols-lg-5">
        <div class="col mb-3">
          <Timeline title="Delivery Pending" :items="state.deliverPending?.timeline">
            <template #trigger="{ openDrawer }">
              <div @click="openDrawer" class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline">
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
                      Delivery Pending
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">{{ state.deliverPending?.value }}</p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>

        <div class="col mb-3">
          <Timeline title="Delivery In-progress" :items="state.deliverInProgress?.timeline">
            <template #trigger="{ openDrawer }">
              <div @click="openDrawer" class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline">
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
                      Delivery In-progress
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">{{ state.deliverInProgress?.value }}</p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
        <div class="col mb-3">
          <Timeline title="Delivered" :items="state.delivered.timeline">
            <template #trigger="{ openDrawer }">
              <div @click="openDrawer" class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline">
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
                      Delivered
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">{{ state.delivered?.value }}</p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
        <div class="col mb-3">
          <Timeline title="Delivery Cancelled" :items="state.deliverCancle.timeline">
            <template #trigger="{ openDrawer }">
              <div @click="openDrawer" class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline">
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
                      Delivery Cancelled
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">{{ state.deliverCancle?.value }}</p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
        <div class="col mb-3">
          <Timeline title=" Roll-Over" :items="state.rollOver?.timeline">
            <template #trigger="{ openDrawer }">
              <div @click="openDrawer" class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline">
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
                      Roll-Over
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">${{ state.rollOver?.value }}</p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
      </div>




      <!-- <driver-orders-status :id=" $route.params.id" /> -->
      <div class="card rounded-4 px-3 pt-3 mb-3">
        <div class="row">
          <div class="col-md-3">
            <p class="cc-header-title-1 mt-2">Track Deliveries</p>
          </div>
          <div class="col-md-9">
            <div class="disd-tabs-btns-holder">
              <ul class="nav nav-pills">
                <li class="nav-item" role="presentation">
                  <button class="nav-link active" id="disd-tab-2" data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-2" type="button" role="tab" aria-controls="disd-tab-item-2"
                    aria-selected="true">
                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                      class="me-1">
                      <path
                        d="M12.999 11.5C12.336 11.5 11.7001 11.2366 11.2313 10.7678C10.7624 10.2989 10.499 9.66304 10.499 9C10.499 8.33696 10.7624 7.70107 11.2313 7.23223C11.7001 6.76339 12.336 6.5 12.999 6.5C13.6621 6.5 14.2979 6.76339 14.7668 7.23223C15.2356 7.70107 15.499 8.33696 15.499 9C15.499 9.3283 15.4344 9.65339 15.3087 9.95671C15.1831 10.26 14.9989 10.5356 14.7668 10.7678C14.5346 10.9999 14.259 11.1841 13.9557 11.3097C13.6524 11.4353 13.3273 11.5 12.999 11.5ZM12.999 2C11.1425 2 9.36203 2.7375 8.04928 4.05025C6.73652 5.36301 5.99902 7.14348 5.99902 9C5.99902 14.25 12.999 22 12.999 22C12.999 22 19.999 14.25 19.999 9C19.999 7.14348 19.2615 5.36301 17.9488 4.05025C16.636 2.7375 14.8555 2 12.999 2Z"
                        fill="#1E1E1E" />
                    </svg>Live Status
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button class="nav-link" id="disd-tab-3" data-bs-toggle="pill" data-bs-target="#disd-tab-item-3"
                    type="button" role="tab" aria-controls="disd-tab-item-3" aria-selected="false">
                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                      class="me-1">
                      <path
                        d="M12.7207 21C10.4207 21 8.4167 20.2377 6.7087 18.713C5.0007 17.1883 4.02137 15.284 3.7707 13H5.8207C6.05404 14.7333 6.82504 16.1667 8.1337 17.3C9.44237 18.4333 10.9714 19 12.7207 19C14.6707 19 16.325 18.321 17.6837 16.963C19.0424 15.605 19.7214 13.9507 19.7207 12C19.72 10.0493 19.041 8.39533 17.6837 7.038C16.3264 5.68067 14.672 5.00133 12.7207 5C11.5707 5 10.4957 5.26667 9.4957 5.8C8.4957 6.33333 7.65404 7.06667 6.9707 8H9.7207V10H3.7207V4H5.7207V6.35C6.5707 5.28333 7.60837 4.45833 8.8337 3.875C10.059 3.29167 11.3547 3 12.7207 3C13.9707 3 15.1417 3.23767 16.2337 3.713C17.3257 4.18833 18.2757 4.82967 19.0837 5.637C19.8917 6.44433 20.5334 7.39433 21.0087 8.487C21.484 9.57967 21.7214 10.7507 21.7207 12C21.72 13.2493 21.4827 14.4203 21.0087 15.513C20.5347 16.6057 19.893 17.5557 19.0837 18.363C18.2744 19.1703 17.3244 19.812 16.2337 20.288C15.143 20.764 13.972 21.0013 12.7207 21ZM15.5207 16.2L11.7207 12.4V7H13.7207V11.6L16.9207 14.8L15.5207 16.2Z"
                        fill="#1E1E1E" />
                    </svg>Order History
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button class="nav-link" id="disd-tab-4" data-bs-toggle="pill" data-bs-target="#disd-tab-item-4"
                    type="button" role="tab" aria-controls="disd-tab-item-4" aria-selected="false">
                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                      class="me-1">
                      <path
                        d="M18.7207 3C19.5164 3 20.2794 3.31607 20.842 3.87868C21.4046 4.44129 21.7207 5.20435 21.7207 6V8.143C21.7207 8.477 21.7207 8.644 21.6437 8.766C21.6038 8.82944 21.5501 8.88309 21.4867 8.923C21.3647 9 21.1977 9 20.8637 9H15.7207M18.7207 3C17.9251 3 17.162 3.31607 16.5994 3.87868C16.0368 4.44129 15.7207 5.20435 15.7207 6V9M18.7207 3H7.7207C5.8347 3 4.8927 3 4.3067 3.586C3.7207 4.172 3.7207 5.114 3.7207 7V21L6.7207 20L9.7207 21L12.7207 20L15.7207 21V9"
                        stroke="#1E1E1E" stroke-width="2" />
                      <path d="M7.7207 7H11.7207M8.7207 11H7.7207M7.7207 15H10.7207" stroke="#1E1E1E" stroke-width="2"
                        stroke-linecap="round" />
                    </svg>Log Activity
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button class="nav-link" id="disd-tab-5" data-bs-toggle="pill" data-bs-target="#disd-tab-item-5"
                    type="button" role="tab" aria-controls="disd-tab-item-5" aria-selected="false">
                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                      class="me-1">
                      <path
                        d="M2.7207 4.5H9.4777C9.87181 4.49995 10.2621 4.57756 10.6262 4.72838C10.9903 4.8792 11.3211 5.10029 11.5997 5.379L14.7207 8.5M5.7207 13.5H2.7207M9.2207 7.5L11.2207 9.5C11.352 9.63132 11.4562 9.78722 11.5273 9.9588C11.5983 10.1304 11.6349 10.3143 11.6349 10.5C11.6349 10.6857 11.5983 10.8696 11.5273 11.0412C11.4562 11.2128 11.352 11.3687 11.2207 11.5C11.0894 11.6313 10.9335 11.7355 10.7619 11.8066C10.5903 11.8776 10.4064 11.9142 10.2207 11.9142C10.035 11.9142 9.85109 11.8776 9.67951 11.8066C9.50793 11.7355 9.35203 11.6313 9.2207 11.5L7.7207 10C6.8607 10.86 5.4977 10.957 4.5237 10.227L4.2207 10"
                        stroke="#1E1E1E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      <path
                        d="M5.7207 11V15.5C5.7207 17.386 5.7207 18.328 6.3067 18.914C6.8927 19.5 7.8347 19.5 9.7207 19.5H18.7207C20.6067 19.5 21.5487 19.5 22.1347 18.914C22.7207 18.328 22.7207 17.386 22.7207 15.5V12.5C22.7207 10.614 22.7207 9.672 22.1347 9.086C21.5487 8.5 20.6067 8.5 18.7207 8.5H10.2207"
                        stroke="#1E1E1E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      <path
                        d="M15.9707 14C15.9707 14.4641 15.7863 14.9092 15.4581 15.2374C15.13 15.5656 14.6848 15.75 14.2207 15.75C13.7566 15.75 13.3115 15.5656 12.9833 15.2374C12.6551 14.9092 12.4707 14.4641 12.4707 14C12.4707 13.5359 12.6551 13.0908 12.9833 12.7626C13.3115 12.4344 13.7566 12.25 14.2207 12.25C14.6848 12.25 15.13 12.4344 15.4581 12.7626C15.7863 13.0908 15.9707 13.5359 15.9707 14Z"
                        stroke="#1E1E1E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>Payroll History
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button class="nav-link" id="disd-tab-6" data-bs-toggle="pill" data-bs-target="#disd-tab-item-6"
                    type="button" role="tab" aria-controls="disd-tab-item-6" aria-selected="false">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                      class="me-1">
                      <path d="M3 22V8H7V22H3ZM10 22V2H14V22H10ZM17 22V14H21V22H17Z" fill="#1E1E1E" />
                    </svg>Performance
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="disd-tabs-holder">
          <div class="tab-content">
            <div class="tab-pane fade show active py-3" id="disd-tab-item-2" role="tabpanel"
              aria-labelledby="disd-tab-2" tabindex="0">
              <!-- driver live status -->
              <orders-list @order-lists="getOrdersList" @order-history="handleOrderHistory" :showFilter="false"
                v-if="driver && this.start && this.end"
                :defaultQuery="`&driver=${$route.params.id}&createdAt[gte]=${start}&createdAt[lte]=${end}`"
                :start="start" :end="end" :originalStart="originalStart" :originalEnd="originalEnd"
                :driverId=$route.params.id />
            </div>
            <div class="tab-pane fade py-3" id="disd-tab-item-3" role="tabpanel" aria-labelledby="disd-tab-3"
              tabindex="0">
              <orders-list @order-lists="getOrdersList" @order-history="handleOrderHistory"
                v-if="driver && this.start && this.end"
                :defaultQuery="`&driver=${$route.params.id}&createdAt[gte]=${start}&createdAt[lte]=${end}`"
                :start="start" :end="end" :originalStart="originalStart" :originalEnd="originalEnd"
                :driverId=$route.params.id />

            </div>
            <div class="tab-pane fade py-3" id="disd-tab-item-4" role="tabpanel" aria-labelledby="disd-tab-4"
              tabindex="0">
              <div class="row">
                <div class="col-md-6">
                  <div class="badge badge-green-1 d-block rounded-2 p-3">
                    <p class="text-1 fw-semibold text-green-1 mb-2">Online Time</p>
                    <p class="text-2 fw-bold text-green-1">{{ logActivitylist?.online }}</p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="badge badge-orange-1 d-block rounded-2 p-3">
                    <p class="text-1 fw-semibold text-orange-1 mb-2">Offline Time</p>
                    <p class="text-2 fw-bold text-orange-1">{{ logActivitylist?.offline }}</p>
                  </div>
                </div>
              </div>
              <div class="accordion cust-acc-1" id="activityAccordion">
                <div class="accordion-item" v-for="(item, index) in logActivitylist?.history" :key="index">
                  <button class="accordion-button shadow-none" :class="{ collapsed: index !== 0 }" type="button"
                    data-bs-toggle="collapse" :data-bs-target="'#pq-acc-' + index"
                    :aria-expanded="index === 0 ? 'true' : 'false'" :aria-controls="'pq-acc-' + index">
                    <div class="col-6">
                      <p class="pq-title-1">{{ moment(item.date).format("DD MMM YYYY") }}</p>
                    </div>
                    <div class="col-6 text-end">
                      <p class="pq-text-1 pe-4">{{ item.offline }}</p>
                    </div>
                  </button>

                  <div :id="'pq-acc-' + index" class="accordion-collapse collapse" :class="{ show: index === 0 }">
                    <div class="accordion-body">
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Online</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">{{ item.online }}</p>
                        </div>
                      </div>
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Offline</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">{{ item.offline }}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- <div class="accordion cust-acc-1">
                <div class="accordion-item">
                  <button class="accordion-button shadow-none" type="button" data-bs-toggle="collapse"
                    data-bs-target="#pq-acc-1" aria-expanded="true" aria-controls="pq-acc-1">
                    <div class="col-6">
                      <p class="pq-title-1">12 Dec 2023</p>
                    </div>
                    <div class="col-6 text-end">
                      <p class="pq-text-1 pe-4">5 hrs</p>
                    </div>
                  </button>
                  <div id="pq-acc-1" class="accordion-collapse collapse show">
                    <div class="accordion-body">
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Online 2:00 pm</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">2 hrs</p>
                        </div>
                      </div>
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Offline 4:00 pm</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">.5 hrs</p>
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
                      <p class="pq-text-1 pe-4">6 hrs</p>
                    </div>
                  </button>
                  <div id="pq-acc-2" class="accordion-collapse collapse">
                    <div class="accordion-body">
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Online 2:00 pm</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">2 hrs</p>
                        </div>
                      </div>
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Offline 4:00 pm</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">.5 hrs</p>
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
                      <p class="pq-text-1 pe-4">7 hrs</p>
                    </div>
                  </button>
                  <div id="pq-acc-3" class="accordion-collapse collapse">
                    <div class="accordion-body">
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Online 2:00 pm</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">2 hrs</p>
                        </div>
                      </div>
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Offline 4:00 pm</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">.5 hrs</p>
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
                      <p class="pq-text-1 pe-4">10 hrs</p>
                    </div>
                  </button>
                  <div id="pq-acc-4" class="accordion-collapse collapse">
                    <div class="accordion-body">
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Online 2:00 pm</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">2 hrs</p>
                        </div>
                      </div>
                      <div class="row mb-1">
                        <div class="col-9">
                          <p class="pq-title-2">Offline 4:00 pm</p>
                        </div>
                        <div class="col-3 text-end">
                          <p class="pq-text-2 pe-3">.5 hrs</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div> -->
            </div>
            <!-- <div class="tab-pane fade py-3" id="disd-tab-item-5" role="tabpanel" aria-labelledby="disd-tab-5"
              tabindex="0" v-if="driver && driver.length">
              <div v-for="(item, index) in driver" :key="item._id || index">
                <div class="row">
                  <div class="col-md-10">
                    <p class="text-1 fw-medium">
                      {{ item.totalHours || 0 }} hrs Payment - Paid by {{ item?.creator?.fullName || 'Unknown' }} -
                      {{ moment(item.createdAt).format("DD-MMM-YYYY") }} at
                      {{ moment(item.createdAt).format("hh:mma") }}
                    </p>
                  </div>
                  <div class="col-md-2 text-end">
                    <p class="text-1 fw-bold">${{ item.amount || 0 }}</p>
                  </div>
                </div>
                <hr v-if="index < driver.length - 1" />
              </div>
            </div> -->


            <div class="tab-pane fade py-3" id="disd-tab-item-5" role="tabpanel" aria-labelledby="disd-tab-5"
              tabindex="0">
              <div v-for="(payment, index) in paymentAllList" :key="index">
                <div class="row">
                  <div class="col-md-10">
                    <p class="text-1 fw-medium">
                      {{ payment.customer?.totalHours }} hrs Payment - Paid by {{ payment?.creator?.fullName ||
                        'Unknown'
                      }} -
                      {{ moment(payment?.createdAt).format("DD-MMM-YYYY") }} at
                      {{ moment(payment?.createdAt).format("hh:mma") }}
                    </p>
                  </div>
                  <div class="col-md-2 text-end">
                    <p class="text-1 fw-bold">${{ payment.amount }}</p>
                  </div>
                </div>
                <hr />
              </div>
              <hr />
            </div>
            <div class="tab-pane fade py-3" id="disd-tab-item-6" role="tabpanel" aria-labelledby="disd-tab-6"
              tabindex="0">
              <div id="ddperformance1" class="mt-3">
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- <?php /* delivery info slider */?> -->
      <div class="di-slider">
        <div class="di-header mb-3">
          <a href="javascript:" class="di-title-1">#302012</a>
          <a href="javascript:" class="di-closer" title="Close"><i class="fas fa-times"></i></a>
        </div>
        <div class="di-card-1 mb-3">
          <div class="di-card-1-left d-inline-flex flex-wrap align-items-center">
            <div class="di-dr-dp-holder">
              <img src="/images/dp-1.webp" alt="Driver Name" width="40" height="40"
                class="d-block object-fit-cover w-100 h-100" id="oi-dr-dp" />
            </div>
            <div class="di-dr-cntnt-holder">
              <select id="drivers-select" class="oi-di-dropdown w-auto">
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
              <div class="di-cr-cntnt-holder-2 d-flex align-items-center mt-1">
                <span class="badge badge-green-1" id="oi-dr-status">Online</span>
                <a href="javascript:" class="text-link-1 ms-3 pt-0">
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg"
                    class="me-1">
                    <path
                      d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                      stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path
                      d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                      stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>View Profile
                </a>
              </div>
            </div>
          </div>
          <div class="di-card-1-right d-inline-flex flex-wrap align-items-center justify-content-end">
            <a href="javascript:" class="text-link-2 inorderchatopener border-0" title="Chat with Driver">
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M6.8306 8.00022C6.8306 7.80131 6.90961 7.61054 7.05027 7.46989C7.19092 7.32924 7.38168 7.25022 7.5806 7.25022H12.0806C12.2795 7.25022 12.4703 7.32924 12.6109 7.46989C12.7516 7.61054 12.8306 7.80131 12.8306 8.00022C12.8306 8.19913 12.7516 8.3899 12.6109 8.53055C12.4703 8.6712 12.2795 8.75022 12.0806 8.75022H7.5806C7.38168 8.75022 7.19092 8.6712 7.05027 8.53055C6.90961 8.3899 6.8306 8.19913 6.8306 8.00022ZM7.5806 10.2502C7.38168 10.2502 7.19092 10.3292 7.05027 10.4699C6.90961 10.6105 6.8306 10.8013 6.8306 11.0002C6.8306 11.1991 6.90961 11.3899 7.05027 11.5305C7.19092 11.6712 7.38168 11.7502 7.5806 11.7502H10.5806C10.7795 11.7502 10.9703 11.6712 11.1109 11.5305C11.2516 11.3899 11.3306 11.1991 11.3306 11.0002C11.3306 10.8013 11.2516 10.6105 11.1109 10.4699C10.9703 10.3292 10.7795 10.2502 10.5806 10.2502H7.5806ZM0.830596 9.50022C0.830979 7.51879 1.48523 5.59286 2.69187 4.02121C3.8985 2.44956 5.59007 1.32002 7.50416 0.807839C9.41824 0.295652 11.4479 0.429442 13.2782 1.18845C15.1084 1.94746 16.6371 3.28926 17.627 5.00571C18.6169 6.72216 19.0127 8.7173 18.7529 10.6816C18.4932 12.646 17.5925 14.4697 16.1906 15.8699C14.7886 17.2701 12.9638 18.1685 10.9991 18.4258C9.03445 18.683 7.0398 18.2848 5.3246 17.2927L1.8176 18.4627C1.68803 18.506 1.54911 18.513 1.41583 18.4831C1.28255 18.4532 1.15997 18.3875 1.06131 18.293C0.962664 18.1985 0.89169 18.0789 0.856053 17.947C0.820415 17.8151 0.821467 17.676 0.859096 17.5447L1.9271 13.8082C1.20713 12.4865 0.830127 11.0053 0.830596 9.50022ZM9.8306 2.00022C8.50637 2.00013 7.20573 2.35066 6.06088 3.01618C4.91603 3.68169 3.9678 4.63845 3.31257 5.78922C2.65734 6.93998 2.31848 8.24371 2.33043 9.56789C2.34238 10.8921 2.70471 12.1895 3.3806 13.3282C3.4326 13.4162 3.46607 13.5139 3.47897 13.6152C3.49187 13.7166 3.48391 13.8195 3.4556 13.9177L2.6921 16.5877L5.1791 15.7597C5.28472 15.7245 5.39686 15.7132 5.50739 15.7267C5.61792 15.7402 5.72405 15.7781 5.8181 15.8377C6.801 16.4598 7.91512 16.8447 9.07239 16.962C10.2297 17.0793 11.3984 16.9258 12.4861 16.5137C13.5738 16.1016 14.5508 15.4421 15.3398 14.5874C16.1288 13.7327 16.7082 12.7062 17.0321 11.589C17.3561 10.4718 17.4157 9.29457 17.2064 8.15037C16.997 7.00616 16.5244 5.92633 15.8259 4.99623C15.1273 4.06614 14.222 3.31127 13.1815 2.79129C12.141 2.27132 10.9938 2.00049 9.8306 2.00022Z"
                  fill="black" />
              </svg>
            </a>
            <button class="btn-red-1 ms-2 sus-dr-btn">
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"
                class="me-1">
                <path
                  d="M8.22324 0.539354C7.24526 0.696232 6.30065 1.29704 5.72988 2.12816C5.45284 2.53203 5.2192 3.12617 5.13575 3.64353C4.98889 4.55142 5.21586 5.57613 5.72988 6.32714C6.31066 7.17161 7.24859 7.76574 8.25662 7.91594C9.07104 8.04278 9.82206 7.91261 10.5664 7.52542C12.3154 6.61086 13.0531 4.44461 12.2153 2.67222C11.8214 1.84111 11.2807 1.28703 10.4763 0.889826C9.74862 0.529341 9.01096 0.415855 8.22324 0.539354Z"
                  fill="white" />
                <path
                  d="M12.0952 7.98331C10.1326 8.23364 8.62055 9.70228 8.33683 11.6349C8.14658 12.9466 8.59718 14.3118 9.53178 15.2297C9.94567 15.6369 10.2127 15.8305 10.6533 16.0542C12.3022 16.8853 14.3182 16.5415 15.6066 15.213C16.2608 14.5388 16.6514 13.7577 16.7815 12.8665C16.9818 11.5047 16.5479 10.203 15.5699 9.22831C14.9524 8.61082 14.3015 8.25033 13.4637 8.06008C13.1867 7.99666 12.3589 7.94993 12.0952 7.98331ZM11.2508 10.233C11.3008 10.253 11.6179 10.5434 11.9517 10.8772L12.5625 11.4847L13.1867 10.8605C13.8609 10.1896 13.9077 10.1629 14.188 10.2163C14.3516 10.2464 14.5519 10.4466 14.5819 10.6102C14.6353 10.8906 14.6086 10.9373 13.9377 11.6115L13.3135 12.2357L13.921 12.8465C14.2515 13.1803 14.5418 13.4874 14.5619 13.5274C14.5819 13.5675 14.5986 13.671 14.5986 13.7611C14.5986 14.0615 14.3883 14.2718 14.0879 14.2718C13.9978 14.2718 13.8943 14.2551 13.8543 14.235C13.8142 14.215 13.5071 13.9246 13.1733 13.5942L12.5625 12.9867L11.9383 13.6109C11.2641 14.2818 11.2174 14.3085 10.937 14.2551C10.7734 14.225 10.5732 14.0248 10.5431 13.8612C10.4897 13.5808 10.5164 13.5341 11.1873 12.8599L11.8082 12.2357L11.1873 11.6082C10.6633 11.0808 10.5632 10.964 10.5431 10.8572C10.463 10.4266 10.8502 10.0861 11.2508 10.233Z"
                  fill="white" />
                <path
                  d="M3.13487 8.52236C2.50736 8.60914 1.83312 8.99633 1.41923 9.50701C1.21896 9.75067 0.978638 10.2246 0.891855 10.5351C0.801733 10.8655 0.811747 11.8301 0.911882 12.3008C1.02203 12.8181 1.16222 13.222 1.37918 13.6526C2.17024 15.2147 3.7023 16.2795 5.43797 16.4764C5.60486 16.4931 6.53945 16.5098 7.55749 16.5098L9.3766 16.5064L9.27647 16.4363C9.03948 16.2694 8.3619 15.5451 8.16163 15.2414C7.08018 13.6192 6.92998 11.6532 7.75776 9.91756C7.92799 9.56376 8.3085 8.99299 8.54548 8.73598C8.64562 8.62917 8.72573 8.53237 8.72573 8.51902C8.72573 8.49565 3.29843 8.49899 3.13487 8.52236Z"
                  fill="white" />
              </svg>Suspend Driver
            </button>
          </div>
          <div class="oi-dr-sus-rsnsholder w-100 my-2 d-none">
            <input type="text" class="oi-dr-sus-input form-control mb-2" placeholder="Please enter reason to suspend" />
            <div class="row gx-2">
              <div class="col-md-6">
                <button class="btn-green-1 w-100 submit-sus-dr-btn">
                  <i class="fas fa-check me-1"></i> Submit
                </button>
              </div>
              <div class="col-md-6">
                <button class="btn-red-1 w-100 cancel-sus-dr-btn">
                  <i class="fas fa-times me-1"></i> Cancel
                </button>
              </div>
            </div>
          </div>
          <div role="alert" class="alert alert-danger w-100 p-2 my-2 bg-red-2 border-0 d-none" id="oi-dr-sus-alert">
            <p class="text-red-1 fw-medium" style="font-size: 13px">
              This driver is currently suspended due to policy violation.
            </p>
          </div>
          <p class="oi-dr-device">
            <i class="fas fa-mobile-alt me-1 text-black"></i> Samsung Galaxy 10
          </p>
        </div>
        <div class="di-card-2 mb-3">
          <div class="di-card-2-header d-flex flex-wrap w-100 mb-1">
            <div class="di-card-2-header-left">
              <a href="javascript:" class="di-text-1 text-decoration-none border-bottom border-black d-table"><svg
                  width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg"
                  class="me-1">
                  <path
                    d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                    stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  <path
                    d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                    stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                Client Name</a>
            </div>
            <div class="di-card-2-header-right text-end">
              <a href="javascript:" class="di-text-2 text-decoration-none"><i class="fas fa-phone me-1"></i> +1
                654-3233-455</a>
            </div>
          </div>
          <p class="di-text-2 mt-1 d-flex align-items-start w-100 oi-cl-loc">
            1725 Pure Springs Blvd., Pickering, ON L1X 0C4, Canada<a href="javascript:"
              class="ms-auto me-0 d-inline oi-cl-loc-editor"><i class="fas fa-pencil"></i></a>
          </p>
          <div class="d-none w-100" id="oi-cl-loc-edit">
            <input type="text" class="form-control shadow-none border-dark" value="" style="font-size: 14px" />
            <button class="btn-green-1 submit-oi-cl-loc-btn d-inline ms-2">
              <i class="fas fa-check"></i>
            </button>
          </div>
          <div class="di-quick-stats mt-2 row gx-2">
            <div class="col-3">
              <div class="di-quick-stat-col position-relative">
                <p class="di-qs-title-1">Order Quantity</p>
                <p class="di-qs-text-1 oi-oq-quantity">
                  2.36<span class="oi-oq-measure">gm</span>
                </p>
                <div class="oi-oq-changer d-none">
                  <div class="input-group">
                    <input type="text" class="form-control shadow-none px-1" aria-label="Quantity" />
                    <select class="form-select shadow-none py-1 ps-1 pe-2 oi-oq-measure-dropdown" aria-label="Measure">
                      <option value="gm" selected>gm</option>
                      <option value="kg">kg</option>
                    </select>
                  </div>
                </div>
                <a href="javascript:" class="oi-oq-editor"><i class="fas fa-pencil"></i></a>
              </div>
            </div>
            <div class="col-3">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Order Amount</p>
                <p class="di-qs-text-1">$1325.26</p>
              </div>
            </div>
            <div class="col-3">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Received Amount</p>
                <p class="di-qs-text-1">Pending</p>
              </div>
            </div>
            <div class="col-3">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Collection Amount</p>
                <p class="di-qs-text-1">Pending</p>
              </div>
            </div>
          </div>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
          width="600" height="265" style="border: 0" allowfullscreen="" loading="lazy"
          referrerpolicy="no-referrer-when-downgrade" class="w-100 rounded-2 mb-3"></iframe>
        <div class="di-card-2 mb-3 p-3">
          <div class="timeline-holder-1 w-100">
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="20" fill="#FF9800" />
                  <path
                    d="M27.9904 15L19.3302 10L10.6699 15V25L19.3302 30M27.9904 15L19.3302 20.625M27.9904 15V20M19.3302 30V20.625M19.3302 30L21.2046 28.9178M19.3302 20.625L11.2052 15.625M23.0802 17.5L14.9552 12.5M24.3302 26.25L25.5802 27.5L29.3302 23.75"
                    stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">Delivery In-progress</p>
                <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
              </div>
            </div>
            <div class="timeline-item-1 align-items-center">
              <div class="timeline-item-1-thumb">
                <span class="timeline-item-1-ETA-dot"></span>
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">ETA 8 Min</p>
              </div>
            </div>
            <div class="timeline-item-1 align-items-center">
              <div class="timeline-item-1-thumb">
                <span class="timeline-item-1-ETA-dot"></span>
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">ETA 5 Min</p>
              </div>
            </div>
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="20" fill="#14A92F" />
                  <path
                    d="M30 20C30 25.5228 25.5228 30 20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C21.5689 10 23.0535 10.3613 24.375 11.0053M28.125 13.75L19.375 22.5L16.875 20"
                    stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">Delivered</p>
                <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
              </div>
            </div>
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="20" fill="#F30E00" />
                  <path
                    d="M28.5022 15L19.8419 10L11.1816 15V25L19.8419 30M28.5022 15L19.8419 20.625M28.5022 15V20M19.8419 30V20.625M19.8419 30L21.7163 28.9178M19.8419 20.625L11.7169 15.625M23.5919 17.5L15.4669 12.5M24.8408 23.522L26.8299 25.511M26.8299 25.511L28.8183 27.4995M26.8299 25.511L28.8186 23.5223M26.8299 25.511L24.8411 27.4998"
                    stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">Cancelled</p>
                <p class="timeline-text-2">12/14/2024, 09:51 PM</p>
              </div>
            </div>
          </div>
          <button class="btn-red-1 w-100 mt-3 co-actions-nav">Cancel Order</button>
          <div class="co-actions position-relative bg-light rounded-3 p-2 w-100 mt-3">
            <div class="cd-by-selections mb-2">
              <div class="md-checkbox md-checkbox-green position-relative">
                <input id="co-by-1" type="radio" value="1" name="radio-group" />
                <label for="co-by-1">By Dispatcher</label>
              </div>
              <div class="md-checkbox md-checkbox-green position-relative">
                <input id="co-by-2" type="radio" value="2" name="radio-group" />
                <label for="co-by-2">By Driver</label>
              </div>
              <div class="md-checkbox md-checkbox-green position-relative">
                <input id="co-by-3" type="radio" value="3" name="radio-group" selected />
                <label for="co-by-3">By Master</label>
              </div>
            </div>
            <textarea name="" id="" class="form-control" placeholder="Please describe reason to cancel order"
              rows="5"></textarea>
            <div class="row gx-2 mt-3">
              <div class="col-md-6">
                <button class="btn-green-1 w-100">
                  <i class="fas fa-check me-1"></i> Submit
                </button>
              </div>
              <div class="col-md-6">
                <button class="btn-red-1 w-100 co-actions-closer">
                  <i class="fas fa-times me-1"></i> Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="di-card-2 mb-3 p-3">
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
        </div>
      </div>
      <!-- <?php /* delivery info slider 2 */?> -->
      <div class="di-slider2">
        <div class="di-header mb-3">
          <a href="javascript:" class="di-title-1">#302012-2</a>
          <a href="javascript:" class="di-closer2" title="Close"><i class="fas fa-times"></i></a>
        </div>
        <span class="badge badge-green-1 text-center mb-3 rounded-2 w-100 py-2">Delivered</span>
        <div class="di-card-1 mb-3">
          <div class="di-card-1-left d-inline-flex flex-wrap align-items-center">
            <div class="di-dr-dp-holder">
              <img src="/images/dp-1.webp" alt="Driver Name" width="40" height="40"
                class="d-block object-fit-cover w-100 h-100" />
            </div>
            <div class="di-dr-cntnt-holder">
              <p class="di-text-1">Driver 2</p>
              <div class="di-cr-cntnt-holder-2 d-flex align-items-center mt-1">
                <span class="badge badge-green-1" id="oi-dr-status">Online</span>
                <a href="javascript:" class="text-link-1 ms-3 pt-0">
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg"
                    class="me-1">
                    <path
                      d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                      stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path
                      d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                      stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>View Profile
                </a>
              </div>
            </div>
          </div>
          <div class="di-card-1-right d-inline-flex flex-wrap align-items-center justify-content-end">
            <a href="javascript:" class="text-link-2 inorderchatopener border-0" title="Chat with Driver">
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M6.8306 8.00022C6.8306 7.80131 6.90961 7.61054 7.05027 7.46989C7.19092 7.32924 7.38168 7.25022 7.5806 7.25022H12.0806C12.2795 7.25022 12.4703 7.32924 12.6109 7.46989C12.7516 7.61054 12.8306 7.80131 12.8306 8.00022C12.8306 8.19913 12.7516 8.3899 12.6109 8.53055C12.4703 8.6712 12.2795 8.75022 12.0806 8.75022H7.5806C7.38168 8.75022 7.19092 8.6712 7.05027 8.53055C6.90961 8.3899 6.8306 8.19913 6.8306 8.00022ZM7.5806 10.2502C7.38168 10.2502 7.19092 10.3292 7.05027 10.4699C6.90961 10.6105 6.8306 10.8013 6.8306 11.0002C6.8306 11.1991 6.90961 11.3899 7.05027 11.5305C7.19092 11.6712 7.38168 11.7502 7.5806 11.7502H10.5806C10.7795 11.7502 10.9703 11.6712 11.1109 11.5305C11.2516 11.3899 11.3306 11.1991 11.3306 11.0002C11.3306 10.8013 11.2516 10.6105 11.1109 10.4699C10.9703 10.3292 10.7795 10.2502 10.5806 10.2502H7.5806ZM0.830596 9.50022C0.830979 7.51879 1.48523 5.59286 2.69187 4.02121C3.8985 2.44956 5.59007 1.32002 7.50416 0.807839C9.41824 0.295652 11.4479 0.429442 13.2782 1.18845C15.1084 1.94746 16.6371 3.28926 17.627 5.00571C18.6169 6.72216 19.0127 8.7173 18.7529 10.6816C18.4932 12.646 17.5925 14.4697 16.1906 15.8699C14.7886 17.2701 12.9638 18.1685 10.9991 18.4258C9.03445 18.683 7.0398 18.2848 5.3246 17.2927L1.8176 18.4627C1.68803 18.506 1.54911 18.513 1.41583 18.4831C1.28255 18.4532 1.15997 18.3875 1.06131 18.293C0.962664 18.1985 0.89169 18.0789 0.856053 17.947C0.820415 17.8151 0.821467 17.676 0.859096 17.5447L1.9271 13.8082C1.20713 12.4865 0.830127 11.0053 0.830596 9.50022ZM9.8306 2.00022C8.50637 2.00013 7.20573 2.35066 6.06088 3.01618C4.91603 3.68169 3.9678 4.63845 3.31257 5.78922C2.65734 6.93998 2.31848 8.24371 2.33043 9.56789C2.34238 10.8921 2.70471 12.1895 3.3806 13.3282C3.4326 13.4162 3.46607 13.5139 3.47897 13.6152C3.49187 13.7166 3.48391 13.8195 3.4556 13.9177L2.6921 16.5877L5.1791 15.7597C5.28472 15.7245 5.39686 15.7132 5.50739 15.7267C5.61792 15.7402 5.72405 15.7781 5.8181 15.8377C6.801 16.4598 7.91512 16.8447 9.07239 16.962C10.2297 17.0793 11.3984 16.9258 12.4861 16.5137C13.5738 16.1016 14.5508 15.4421 15.3398 14.5874C16.1288 13.7327 16.7082 12.7062 17.0321 11.589C17.3561 10.4718 17.4157 9.29457 17.2064 8.15037C16.997 7.00616 16.5244 5.92633 15.8259 4.99623C15.1273 4.06614 14.222 3.31127 13.1815 2.79129C12.141 2.27132 10.9938 2.00049 9.8306 2.00022Z"
                  fill="black" />
              </svg>
            </a>
            <button class="btn-red-1 ms-2 sus-dr-btn">
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"
                class="me-1">
                <path
                  d="M8.22324 0.539354C7.24526 0.696232 6.30065 1.29704 5.72988 2.12816C5.45284 2.53203 5.2192 3.12617 5.13575 3.64353C4.98889 4.55142 5.21586 5.57613 5.72988 6.32714C6.31066 7.17161 7.24859 7.76574 8.25662 7.91594C9.07104 8.04278 9.82206 7.91261 10.5664 7.52542C12.3154 6.61086 13.0531 4.44461 12.2153 2.67222C11.8214 1.84111 11.2807 1.28703 10.4763 0.889826C9.74862 0.529341 9.01096 0.415855 8.22324 0.539354Z"
                  fill="white" />
                <path
                  d="M12.0952 7.98331C10.1326 8.23364 8.62055 9.70228 8.33683 11.6349C8.14658 12.9466 8.59718 14.3118 9.53178 15.2297C9.94567 15.6369 10.2127 15.8305 10.6533 16.0542C12.3022 16.8853 14.3182 16.5415 15.6066 15.213C16.2608 14.5388 16.6514 13.7577 16.7815 12.8665C16.9818 11.5047 16.5479 10.203 15.5699 9.22831C14.9524 8.61082 14.3015 8.25033 13.4637 8.06008C13.1867 7.99666 12.3589 7.94993 12.0952 7.98331ZM11.2508 10.233C11.3008 10.253 11.6179 10.5434 11.9517 10.8772L12.5625 11.4847L13.1867 10.8605C13.8609 10.1896 13.9077 10.1629 14.188 10.2163C14.3516 10.2464 14.5519 10.4466 14.5819 10.6102C14.6353 10.8906 14.6086 10.9373 13.9377 11.6115L13.3135 12.2357L13.921 12.8465C14.2515 13.1803 14.5418 13.4874 14.5619 13.5274C14.5819 13.5675 14.5986 13.671 14.5986 13.7611C14.5986 14.0615 14.3883 14.2718 14.0879 14.2718C13.9978 14.2718 13.8943 14.2551 13.8543 14.235C13.8142 14.215 13.5071 13.9246 13.1733 13.5942L12.5625 12.9867L11.9383 13.6109C11.2641 14.2818 11.2174 14.3085 10.937 14.2551C10.7734 14.225 10.5732 14.0248 10.5431 13.8612C10.4897 13.5808 10.5164 13.5341 11.1873 12.8599L11.8082 12.2357L11.1873 11.6082C10.6633 11.0808 10.5632 10.964 10.5431 10.8572C10.463 10.4266 10.8502 10.0861 11.2508 10.233Z"
                  fill="white" />
                <path
                  d="M3.13487 8.52236C2.50736 8.60914 1.83312 8.99633 1.41923 9.50701C1.21896 9.75067 0.978638 10.2246 0.891855 10.5351C0.801733 10.8655 0.811747 11.8301 0.911882 12.3008C1.02203 12.8181 1.16222 13.222 1.37918 13.6526C2.17024 15.2147 3.7023 16.2795 5.43797 16.4764C5.60486 16.4931 6.53945 16.5098 7.55749 16.5098L9.3766 16.5064L9.27647 16.4363C9.03948 16.2694 8.3619 15.5451 8.16163 15.2414C7.08018 13.6192 6.92998 11.6532 7.75776 9.91756C7.92799 9.56376 8.3085 8.99299 8.54548 8.73598C8.64562 8.62917 8.72573 8.53237 8.72573 8.51902C8.72573 8.49565 3.29843 8.49899 3.13487 8.52236Z"
                  fill="white" />
              </svg>Suspend Driver
            </button>
          </div>
          <div class="oi-dr-sus-rsnsholder w-100 my-2 d-none">
            <input type="text" class="oi-dr-sus-input form-control mb-2" placeholder="Please enter reason to suspend" />
            <div class="row gx-2">
              <div class="col-md-6">
                <button class="btn-green-1 w-100 submit-sus-dr-btn">
                  <i class="fas fa-check me-1"></i> Submit
                </button>
              </div>
              <div class="col-md-6">
                <button class="btn-red-1 w-100 cancel-sus-dr-btn">
                  <i class="fas fa-times me-1"></i> Cancel
                </button>
              </div>
            </div>
          </div>
          <div role="alert" class="alert alert-danger w-100 p-2 my-2 bg-red-2 border-0 d-none" id="oi-dr-sus-alert">
            <p class="text-red-1 fw-medium" style="font-size: 13px">
              This driver is currently suspended due to policy violation.
            </p>
          </div>
          <p class="oi-dr-device">
            <i class="fas fa-mobile-alt me-1 text-black"></i> Samsung Galaxy 10
          </p>
        </div>
        <div class="di-card-2 mb-3">
          <div class="di-card-2-header d-flex flex-wrap w-100 mb-1">
            <div class="di-card-2-header-left">
              <a href="javascript:" class="di-text-1 text-decoration-none border-bottom border-black d-table"><svg
                  width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg"
                  class="me-1">
                  <path
                    d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                    stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  <path
                    d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                    stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                Client Name</a>
            </div>
            <div class="di-card-2-header-right text-end">
              <a href="javascript:" class="di-text-2 text-decoration-none"><i class="fas fa-phone me-1"></i> +1
                654-3233-455</a>
            </div>
          </div>
          <p class="di-text-2 mt-1 d-flex align-items-start w-100 oi-cl-loc">
            1725 Pure Springs Blvd., Pickering, ON L1X 0C4, Canada
          </p>
          <div class="di-quick-stats mt-2 row gx-2">
            <div class="col-3">
              <div class="di-quick-stat-col position-relative">
                <p class="di-qs-title-1">Order Quantity</p>
                <p class="di-qs-text-1 oi-oq-quantity">
                  2.36<span class="oi-oq-measure">gm</span>
                </p>
                <div class="oi-oq-changer d-none">
                  <div class="input-group">
                    <input type="text" class="form-control shadow-none px-1" aria-label="Quantity" />
                    <select class="form-select shadow-none py-1 ps-1 pe-2 oi-oq-measure-dropdown" aria-label="Measure">
                      <option value="gm" selected>gm</option>
                      <option value="kg">kg</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-3">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Order Amount</p>
                <p class="di-qs-text-1">$1325.26</p>
              </div>
            </div>
            <div class="col-3">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Received Amount</p>
                <p class="di-qs-text-1">Pending</p>
              </div>
            </div>
            <div class="col-3">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Collection Amount</p>
                <p class="di-qs-text-1">Pending</p>
              </div>
            </div>
          </div>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
          width="600" height="265" style="border: 0" allowfullscreen="" loading="lazy"
          referrerpolicy="no-referrer-when-downgrade" class="w-100 rounded-2 mb-3"></iframe>
        <div class="di-card-2 mb-3 p-3">
          <div class="timeline-holder-1 w-100">
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="20" fill="#14A92F" />
                  <path
                    d="M30 20C30 25.5228 25.5228 30 20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C21.5689 10 23.0535 10.3613 24.375 11.0053M28.125 13.75L19.375 22.5L16.875 20"
                    stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">Delivered</p>
                <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
              </div>
            </div>
          </div>
        </div>
        <div class="di-card-2 mb-3 p-3">
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
          <div class="pd-item-1">
            <a href="javascript:" class="pd-item-opener" title="Click for More Info">
              <div class="pd-item-icon-holder">
                <img src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
              </div>
              <div class="pd-item-cntnt-holder">
                <p class="pd-title-1">Delivery Pending</p>
                <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
                <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
              </div>
            </a>
            <a href="javascript:" class="pd-item-chat-opener inorderchatopener" title="Chat With Driver">
              <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
            </a>
          </div>
        </div>
      </div>
      <!-- <?php /* chat slider */?> -->
      <!-- <div class="chat-slider">
        <div class="chat-slider-header">
          <div class="chat-p-holder">
            <div class="chat-p-dp-holder">
              <img src="/images/dp-1.webp" alt="Driver Name" width="40" height="40" />
            </div>
            <div class="chat-p-cntnt-holder">
              <p class="chat-p-text-1">Driver Name</p>
              <p class="chat-p-text-2">Online</p>
            </div>
          </div>
          <a href="javascript:" class="chat-closer" title="Close"
            ><i class="fas fa-long-arrow-right"></i
          ></a>
        </div>
        <div class="chat-slider-body">
          <div class="chat-order-infos pb-3 mb-3 border-bottom">
            <div class="order-status-bar d-flex justify-content-between">
              <p class="order-status-text-1">ETA: 20 Jan 2025 at 11:00pm</p>
              <p class="order-status-text-2 text-orange-1">In-progress</p>
            </div>
            <div
              class="progress rounded-4 mt-1"
              role="progressbar"
              aria-label="Driver Name 1"
              aria-valuenow="25"
              aria-valuemin="0"
              aria-valuemax="100"
              style="height: 8px"
            >
              <div class="progress-bar rounded-4 bg-orange-1" style="width: 70%"></div>
            </div>
            <p class="order-status-text-1 opacity-50 mt-1">
              123 Main Street, Toronto, ON M5J 2N8
            </p>
            <div class="di-quick-stats row g-2 mt-1">
              <div class="col-6">
                <div class="di-quick-stat-col bg-white">
                  <p class="di-qs-title-1">Order Quantity</p>
                  <p class="di-qs-text-1">2.36gm</p>
                </div>
              </div>
              <div class="col-6">
                <div class="di-quick-stat-col bg-white">
                  <p class="di-qs-title-1">Order Amount</p>
                  <p class="di-qs-text-1">$1325.26</p>
                </div>
              </div>
              <div class="col-6">
                <div class="di-quick-stat-col bg-white">
                  <p class="di-qs-title-1">Received Amount</p>
                  <p class="di-qs-text-1">Pending</p>
                </div>
              </div>
              <div class="col-6">
                <div class="di-quick-stat-col bg-white">
                  <p class="di-qs-title-1">Collection Amount</p>
                  <p class="di-qs-text-1">Pending</p>
                </div>
              </div>
            </div>
          </div>
          <div class="chat-conv-item chat-conv-item-sent">
            <p>Hi, can you confirm if my order is in progress?</p>
            <p class="chat-conv-datetime">10:21 PM</p>
          </div>
          <div class="chat-conv-item">
            <p>
              Hello! Your package is on its way and will reach you soon. Estimated
              delivery time: 30 minutes.
            </p>
            <p class="chat-conv-datetime">10:22 PM</p>
          </div>
          <div class="chat-conv-item chat-conv-item-sent">
            <p>Thank you for the update. Looking forward to receiving my package.</p>
            <p class="chat-conv-datetime">09:46 AM</p>
          </div>
        </div>
        <div class="chat-slider-footer">
          <div class="chat-slider-footer-inner">
            <a href="javascript:" class="chat-emoji-opener"
              ><i class="fas fa-face-laugh"></i
            ></a>
            <textarea name="" id="" class="chat-input textareaautoresize"></textarea>
            <a href="javascript:" class="chat-attachment-opener"
              ><i class="fas fa-paperclip"></i
            ></a>
          </div>
          <a href="javascript:" class="chat-send-btn">
            <svg
              width="21"
              height="18"
              viewBox="0 0 21 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 9L1 17L4.563 9L1 1L20 9ZM20 9H4.5"
                stroke="#FFFFFF"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
        </div>
      </div> -->

      <Timeline2 ref="timelineRef" :title="timelineTitle" :state="timelineState" :items="timelineItems" />
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { ref } from "vue";
import ReusableAnalytics from "~/components/ReusableAnalytics.vue";
import Timeline2 from "~/components/Timeline2.vue";
import { calculateGrowth, cancelledStatuses, deliveredStatuses, filterByStatuse, fixed4Quantity, fixed5Quantity, groupArrayByDate, growthColor, inProgressStatuses, pendingStatuses, sumByKey } from "~/utils/utils";

export default {
  components: { Timeline2 },
  setup() {
    const timelineRef = ref(null)
    const timelineTitle = ref('')
    const timelineState = ref('')
    const timelineItems = ref([])

    function openTimeline(title, stateValue, items) {

      timelineTitle.value = title
      timelineState.value = `$${stateValue}`
      timelineItems.value = items
      if (timelineRef.value?.openDrawer) {
        timelineRef.value.openDrawer()
      } else {
        console.warn('timelineRef or openDrawer method not found')
      }
    }
    return {
      timelineRef,
      timelineTitle,
      timelineState,
      timelineItems,
      openTimeline,
    }
  },
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Staff / Drivers / Driver Details");
  },
  head() {
    return {
      title: "Driver Details",
    };
  },
  data() {
    return {
      loading: false,
      driver: undefined,
      date: undefined,
      start: null,
      end: null,
      originalStart: null,
      originalEnd: null,
      logActivitylist: null,
      ddperformance1: [],
      customValue0: " (-) ",
      customValue1: " ($-) ",
      customValue2: " ($-) ",
      customValue3: " ($-) ",
      customValue4: " (-) ",
      customValue5: " (- Kg)  ",
      ddperformance1options: {
        series: [
          {
            name: 'Deliveries',
            data: [
              28, 19, 33, 36, 32, 45, 29, 34, 30, 40, 25, 31, 38, 24, 26, 37,
              29, 35, 39, 32, 36, 27, 41, 28, 33, 29, 42, 30, 34, 32,
            ],
          },
          {
            name: 'Total Receivable',
            data: [
              12, 15, 17, 13, 19, 11, 18, 16, 14, 10, 21, 13, 17, 14, 19, 12,
              11, 15, 13, 16, 20, 18, 12, 14, 11, 15, 14, 18, 12, 16,
            ],
          },
          {
            name: 'Unpaid Collection',
            data: [
              20, 21, 24, 25, 22, 23, 27, 28, 24, 26, 30, 22, 29, 23, 25, 28,
              20, 24, 27, 29, 22, 30, 23, 21, 26, 29, 28, 22, 24, 27,
            ],
          },
          {
            name: 'Received Collection',
            data: [
              10, 12, 14, 13, 15, 18, 11, 13, 17, 16, 15, 14, 18, 12, 16, 17,
              11, 19, 12, 14, 15, 13, 17, 16, 14, 15, 19, 12, 14, 16,
            ],
          },
          {
            name: 'Average Deliveries/Day',
            data: [
              20, 18, 22, 23, 21, 24, 25, 27, 26, 28, 30, 29, 25, 27, 24, 28,
              26, 25, 30, 24, 28, 29, 27, 21, 26, 25, 23, 27, 22, 24,
            ],
          },
          {
            name: 'Product Sold',
            data: [
              15, 12, 16, 18, 14, 17, 13, 19, 11, 16, 12, 15, 14, 18, 12, 13,
              19, 11, 17, 16, 12, 18, 15, 14, 17, 13, 19, 15, 11, 16,
            ],
          },
        ], // empty initially
        chart: {
          type: "bar",
          height: 450,
          stacked: true,
          animations: { enabled: false },
          toolbar: { show: false },
        },
        plotOptions: {
          bar: {
            horizontal: false,
            dataLabels: { position: "none" },
          },
        },
        colors: [
          "#00B159", // Total Receivable
          "#0066FF", // Deliveries
          "#FF9800", // Receivable
          "#00FFB7", // Unpaid Collection
          "#00D0FF", // Received Collection
          "#F44336", // Average Deliveries/Day
          "#9C27B0"  // Product Sold (extra color, purple)
        ],
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 3, lineCap: 'round' },
        markers: { size: 5 },
        xaxis: {
          categories: [
            1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
            20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
          ],
        },
        yaxis: {
          labels: {
            formatter: function (val) {
              return val.toFixed(2);
            }
          }
        },
        legend: {
          position: "top",
          horizontalAlign: "center",
          markers: {
            shape: "circle",
          },
          fontFamily: "Montserrat, serif",
          fontSize: "13px",
          fontWeight: 500,
          labels: {
            colors: "#3F4753",
          },
          formatter: (seriesName, opts) => {
            let customValues = [this.customValue0, this.customValue1, this.customValue2, this.customValue3, this.customValue4, this.customValue5]; // Define your custom values
            return `${seriesName} ${customValues[opts.seriesIndex]}`;
          },
        },
        fill: {
          opacity: 1,
        },
      },
      orderlist: [],
      orderAlllist: [],
      customerAllList: [],
      customerList: [],
      state: {
        totalDeliveries: {
          value: 0,
          growth: "",
          timeline: []
        },
        totalReceivable: {
          value: 0,
          growth: "",
          timeline: []
        },
        unpaidCollection: {
          value: 0,
          growth: "",
          timeline: []
        },
        receivedCollection: {
          value: 0,
          growth: "",
          timeline: []
        },
        averageDeliveriesDay: {
          value: 0,
          growth: "",
          timeline: []
        },
        productSold: {
          value: 0,
          growth: "",
          timeline: []
        },

        deliverPending: {
          value: 0,
          timeline: []
        },
        deliverInProgress: {
          value: 0,
          timeline: []
        },
        delivered: {
          value: 0,
          timeline: []
        },
        deliverCancle: {
          value: 0,
          timeline: []
        },
        rollOver: {
          value: 0,
          timeline: [],
        },
        historyTiming: {
          timeline: []
        }
      }
    };
  },
  created() {
    this.getData();
  },
  methods: {
    getGrowthColor(value) {
      return growthColor(value);
    },
    moment: moment,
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
    },
    afterReorder() {
      this.getData();
    },
    getOrdersList({ current, all, prev }) {
      this.orderlist = current
      const ReceivableStatus = filterByStatuse(deliveredStatuses, current);
      const orderDeliverd = filterByStatuse(deliveredStatuses, current);
      const Receivable = sumByKey("receivedAmount", ReceivableStatus)
      const Deliveries = orderDeliverd.filter((order) => order.status.includes("DELIVERED")).length
      const unpaidCollection = sumByKey("unpaidCollection", current)
      const paidCollection = sumByKey("paidCollection", current)
      const recieveCollection = unpaidCollection + paidCollection
      const startDate = new Date(this.originalStart);
      const endDate = new Date(this.originalEnd);
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);

      const dayDifference = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      const avgDeliveriesPerDay = Deliveries / dayDifference;

      const updatedOrders = current.map(item => {
        const isDelivered = item?.status?.includes("DELIVERED");
        return {
          ...item,
          receivedCollection: (item.unpaidCollection || 0) + (item.paidCollection || 0),
          productSold: item?.product?.soldQuantity || 0,
          totalDeliveries: isDelivered ? 1 : 0,
          AvgDeliveries: isDelivered / dayDifference
        };
      });
      const productSold = current.reduce(
        (total, order) => total + order.product?.soldQuantity,
        0
      )

      const delivered = filterByStatuse(deliveredStatuses, current).length;
      const pending = filterByStatuse(pendingStatuses, current).length;
      const inProgress = filterByStatuse(inProgressStatuses, current).length;
      const cancle = filterByStatuse(cancelledStatuses, current).length;
      const rollOverOrders = current.filter(
        (order) => order.rollOver

      )
      const rollOverAmount = rollOverOrders.reduce(
        (total, order) => total + order.orderAmount,
        0
      )





      const preReceivableStatus = filterByStatuse(deliveredStatuses, prev);
      const preOrderDeliverd = filterByStatuse(deliveredStatuses, prev);
      const preReceivable = sumByKey("receivedAmount", preReceivableStatus)
      const preDeliveries = preOrderDeliverd.filter((order) => order.status.includes("DELIVERED")).length
      const preUnpaidCollection = sumByKey("unpaidCollection", prev)
      const prePaidCollection = sumByKey("paidCollection", prev)
      const preRecieveCollection = preUnpaidCollection + prePaidCollection
      const preProductSold = prev.reduce(
        (total, order) => total + order.product?.soldQuantity,
        0
      )
      const preAvgDeliveriesPerDay = preDeliveries / dayDifference;

      const totalRecievGrowth = calculateGrowth(Receivable, preReceivable);
      const deliveriesGrowth = calculateGrowth(Deliveries, preDeliveries);
      const unpaidCollectionGrowth = calculateGrowth(unpaidCollection, preUnpaidCollection);
      const paidCollectionGrowth = calculateGrowth(recieveCollection, preRecieveCollection);
      const ProductSoldGrowth = calculateGrowth(productSold, preProductSold);
      const avgDeliveriesPerDayGrowth = calculateGrowth(avgDeliveriesPerDay, preAvgDeliveriesPerDay)

      this.orderlist = all.map(item => {
        const isDelivered = item?.status?.includes("DELIVERED");
        return {
          ...item,
          RecieveCollection: (item.paidCollection || 0) + (item.unpaidCollection || 0),
          totalDeliveries: isDelivered ? 1 : 0,
          AvgDeliveries: isDelivered / dayDifference
        };
      });


      const orders = filterByStatuse(deliveredStatuses, current);
      const dateWiseToalOrdersDeliverd = groupArrayByDate(orders);
      const dateWiseDeliverd = groupArrayByDate(orders);
      const dateWiseRecievbleAmount = groupArrayByDate(orders);
      const dateWiseUnpaidCollection = groupArrayByDate(orders);
      const dateWiseProductSold = groupArrayByDate(updatedOrders);
      const dateWisRecieveCollection = groupArrayByDate(updatedOrders);
      const dateWisePending = filterByStatuse(pendingStatuses, current);
      const dateWisePendingOrders = groupArrayByDate(dateWisePending);
      const dateWiseInProgress = filterByStatuse(inProgressStatuses, current);
      const dateWiseInProgressOrders = groupArrayByDate(dateWiseInProgress);
      const dateWiseCancle = filterByStatuse(cancelledStatuses, current);
      const dateWiseCancleOrders = groupArrayByDate(dateWiseCancle);
      const dateWiseRollOver = groupArrayByDate(current);


      this.state = {
        totalDeliveries: {
          value: Deliveries,
          growth: deliveriesGrowth,
          timeline: dateWiseToalOrdersDeliverd.map(day => (
            {
              first: day.date,
              second: `$${day.orders.reduce((sum, order) => sum + (order.receivedAmount || 0), 0)}`,
              details: day.orders.map(order => ({
                first: `#${order.orderId} - ${order.product?.name || "NA"} deliverd to ${order.client.fullName}- at ${moment(order.createdAt).format("hh:mma")}`,
                second: `$${order.receivedAmount || 0}`
              }))
            }))
        },
        totalReceivable: {
          value: Receivable,
          growth: totalRecievGrowth,
          timeline: dateWiseToalOrdersDeliverd.map(day => ({
            first: day.date,
            second: `$${day.orders.reduce((sum, order) => sum + (order.receivedAmount || 0), 0)}`,
            details: day.orders.map(order => ({
              first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`,
              second: `$${order.receivedAmount || 0}`
            }))
          }))
        },
        unpaidCollection: {
          value: unpaidCollection,
          growth: unpaidCollectionGrowth,
          timeline: dateWiseToalOrdersDeliverd.map(day => ({
            first: day.date,
            second: `$${day.orders.reduce((sum, order) => sum + (order.unpaidCollection || 0), 0)}`,
            details: day.orders.map(order => ({
              first: `Payment pending for #${order.orderId} - ${order.client.fullName}`,
              //  ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`,
              second: `$${order.unpaidCollection || 0}`
            }))
          }))
        },
        receivedCollection: {
          value: recieveCollection,
          growth: paidCollectionGrowth,
          timeline: dateWiseToalOrdersDeliverd.map((dateWiseOrder) => {
            return {
              first: dateWiseOrder.date,
              second: `$${dateWiseOrder.orders.reduce(
                (total, order) => total + (order.unpaidCollection || 0) + (order.paidCollection || 0),
                0
              )}`,
              details: dateWiseOrder.orders.map((order) => {
                return {
                  first: `Payment received for #${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`,
                  second: `$${order.unpaidCollection + order.paidCollection}`
                }
              })
            }
          }
          )
        },
        averageDeliveriesDay: {
          value: fixed5Quantity(avgDeliveriesPerDay),
          growth: avgDeliveriesPerDayGrowth,
          timeline: dateWisRecieveCollection?.map(day => ({
            first: day.date,
            second: `${fixed5Quantity(day.orders.reduce((sum, order) => sum + (order.totalDeliveries || 0), 0) / dayDifference)}`,
            details: day.orders.map(order => ({
              first: `${order.orderId}. Deliverd by ${order.driver.fullName}, at ${moment(order.createdAt).format("hh:mma")}`,
              second: `${fixed5Quantity(order.totalDeliveries / dayDifference) || 0}`
            }))
          }))
        },
        productSold: {
          value: fixed4Quantity(productSold),
          growth: ProductSoldGrowth,
          timeline: dateWiseProductSold.map((dateWiseOrder) => {
            return {
              first: dateWiseOrder.date, second: `${fixed4Quantity(dateWiseOrder.orders.reduce((total, order) => total + order.product.soldQuantity, 0))}kg`,
              details: dateWiseOrder.orders.map((order) => {
                return {
                  first: `#${order.orderId} - ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`, second: `${fixed4Quantity(order.product.
                    soldQuantity)}kg`
                }
              })
            }
          }
          )
        },
        delivered: {
          value: delivered,
          timeline: dateWiseDeliverd?.map(day => ({
            first: day.date,
            second: `$${day.orders.reduce((sum, order) => sum + (order.receivedAmount || 0), 0)}`,
            details: day.orders.map(order => ({
              first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`,
              second: `$${order.receivedAmount || 0}`
            }))
          }))
        },
        deliverPending: {
          value: pending,
          timeline: dateWisePendingOrders.map((day) => {
            return {
              first: day.date,
              second: `${day.orders.reduce((total, order) => total + order.orderQuantity, 0)}kg`,
              details: day.orders.map((order) => ({
                first: `#${order.orderId} - ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`,
                second: `${order.orderQuantity}kg`
              }))
            };
          })
        },

        deliverInProgress: {
          value: inProgress,
          timeline: dateWiseInProgressOrders.map(day => ({
            first: day.date,
            second: `$${day.orders.reduce((sum, order) => sum + (order.receivedAmount || 0), 0)}`,
            details: day.orders.map(order => ({
              first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`,
              second: `$${order.receivedAmount || 0}`
            }))
          }))
        },
        deliverCancle: {
          value: cancle,
          timeline: dateWiseCancleOrders.map(day => ({
            first: day.date,
            second: `$${day.orders.reduce((sum, order) => sum + (order.receivedAmount || 0), 0)}`,
            details: day.orders.map(order => ({
              first: `#${order.orderId} - ${order.client.fullName} - at ${moment(order.createdAt).format("hh:mma")} by ${order.driver.fullName}`,
              second: `$${order.receivedAmount || 0}`
            }))
          }))
        },
        rollOver: {
          value: rollOverAmount,
          timeline: dateWiseRollOver.map((dateWiseOrder) => {
            dateWiseOrder.orders = dateWiseOrder.orders.filter((order) => order.rollOver)
            return {
              first: dateWiseOrder.date, second: `$${dateWiseOrder.orders.reduce((total, order) => total + order.orderAmount, 0)}`, details: dateWiseOrder.orders.map((order) => { return { first: `#${order.orderId} - ${order.product.name} - at ${moment(order.createdAt).format("hh:mma")}`, second: `$${order.orderAmount}` } })
            }
          }
          )
        }
      }
      function getDatesBetween(startDate, endDate) {
        const dates = [];
        let current = moment(startDate).startOf('day');
        const end = moment(endDate).endOf('day');

        while (current <= end) {
          dates.push(current.date());
          current.add(1, 'days');
        }

        return dates;
      }
      function getChartSeriesData(dates, dataList, key) {
        const dataMap = {};

        dataList.forEach(entry => {
          const dateKey = moment(entry.date, 'DD MMM YYYY').date(); // numeric day
          let totalAmount = 0;

          entry.orders.forEach(order => {
            totalAmount += order[key] || 0;
          });

          dataMap[dateKey] = (dataMap[dateKey] || 0) + totalAmount;
        });
        const chartData = dates.map(day => dataMap[day] || 0);

        return chartData;
      }
      const categories = getDatesBetween(this.originalStart, this.originalEnd)

      const dateWiseReceivableChart = getChartSeriesData(categories, dateWiseRecievbleAmount, "receivedAmount")
      const dateWiseUnpaidCollectionChart = getChartSeriesData(categories, dateWiseUnpaidCollection, "unpaidCollection")
      const dateWiseRecieveCollectionChart = getChartSeriesData(categories, dateWiseProductSold, "receivedCollection")
      const dateWiseProductChart = getChartSeriesData(categories, dateWisRecieveCollection, "productSold")
      const dateWiseDelieveriesChart = getChartSeriesData(categories, dateWisRecieveCollection, "totalDeliveries")

      const dateWiseAvgDeliverDay = getChartSeriesData(categories, dateWisRecieveCollection, "AvgDeliveries")
      this.ddperformance1options.series = [
        {
          name: 'Deliveries',
          data: dateWiseDelieveriesChart,
        },
        {
          name: 'Total Receivable',
          data: dateWiseReceivableChart,
        },
        {
          name: 'Unpaid Collection',
          data: dateWiseUnpaidCollectionChart,
        },
        {
          name: 'Received Collection',
          data: dateWiseRecieveCollectionChart,
        },
        {
          name: 'Average Deliveries/Day',
          data: dateWiseAvgDeliverDay
        },
        {
          name: 'Product Sold',
          data: dateWiseProductChart,
        },
      ]

      this.customValue0 = ` (${Deliveries}) `;
      this.customValue1 = ` ($${Receivable}) `;
      this.customValue2 = ` ($${unpaidCollection}) `;
      this.customValue3 = ` ($${recieveCollection}) `;
      this.customValue4 = ` (${fixed5Quantity(avgDeliveriesPerDay)}) `;
      this.customValue5 = ` (${productSold})Kg`,

        this.ddperformance1options.xaxis.categories = categories
      this.ddperformance1 = new ApexCharts(
        document.querySelector('#ddperformance1'),
        this.ddperformance1options
      );
      this.ddperformance1.render();
    },


    handleOrderHistory(data) {
      this.logActivitylist = data?.timing
    },
    // getData: async function () {
    //   if (process.client) {
    //     try {
    //       const { data } = await this.$axios.get(
    //         `/api/v1/customer/driver/${this.$route.params.id}`
    //       );
    //       this.orderAllList = data?.data.orderDocs || [];
    //       this.customerAllList = data?.data.doc || [];
    //       this.driver = data.data?.doc;
    //       console.log("test", this.driver)
    //     } catch (error) {
    //       console.error("Error fetching data:", error);
    //     }
    //   }
    // }
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/driver/${this.$route.params.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.driver = response.data.data.doc;
            this.orderAllList = response?.data?.data.orderDocs || [];
            this.paymentAllList = response?.data?.data?.PaymentDoc || [];
            console.log("test", this.paymentAllList)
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