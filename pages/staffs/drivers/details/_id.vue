<!-- <template>
  <div>
    <loading-card v-if="loading" />
    <div v-else>
      <div class="row gx-3 align-items-center">
        <div class="col-7 mb-2 d-inline-flex align-items-center">
          <v-btn
            icon
            @click="$router.go(-1)"
            class="text-decoration-none me-3 text-dark opacity-75 title-1"
            ><i class="fas fa-long-arrow-left"></i
          ></v-btn>
          <div class="od-driver-card flex-grow-1">
            <span
              v-if="driver.isOnline"
              class="od-driver-status bg-green-1"
            ></span>
            <div class="od-driver-card-dp-holder">
              <img
                v-if="driver?.avatar"
                :src="`http://api.spamadmin.cloud/files/${driver?.avatar}`"
                :alt="driver?.fullName"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
              <img
                v-else
                src="/images/user-placeholder.webp"
                :alt="driver?.fullname"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
            </div>
            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-name d-flex align-center">
                {{ driver?.fullName }} {{ driver?.lastName }} (<span
                  class="px-2 text-uppercase"
                  >{{ driver?.workingArea?.join(", ") }}</span
                >)

                <chat-with-person
                  v-if="driver && driver.activeOrder"
                  :orderId="driver.activeOrder"
                  :name="driver.fullName + ' ' + driver.lastName"
                />
              </p>
              <div class="d-flex flex-wrap">
                <contact-info v-if="driver" :driver="driver" />
                <a
                  href="/app-release-asdsdsdsd2133423434(16_04_04).apk"
                  class="text-link-2 text-blue-1 border-blue-1 me-4 d-table"
                  ><i class="fas fa-download me-1"></i> Download APK</a
                >
                <generate-password v-if="driver" :id="driver._id" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-5 d-flex justify-end align-center gap-2">
          <complaint v-if="driver" :defaultQuery="`?people=${driver._id}`" />
          <pay-salary v-if="driver" :id="driver._id" />
          <UnSuspension
            @update="getData"
            v-if="!driver.hasAccess"
            :id="driver?._id"
          />
          <suspension
            @update="getData"
            v-if="driver.hasAccess"
            :id="driver._id"
          />
          <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
        </div>
      </div>
      <div class="d-flex gap-3 justify-between align-items-center">
        <span
          v-if="!driver.locationPermission"
          class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium"
        >
          {{ driver?.fullName }} {{ driver?.lastName }} Driver has not enabled
          'Allow all the time' location permission. Please notify the driver to
          update their settings for proper tracking.
        </span>
        <NotifyDriver
          v-if="driver && !driver.locationPermission"
          type="locationPermission"
          :id="driver._id"
          @update="getData"
        />
      </div>
      <div class="row gx-3 mt-2">
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Total Deliveries</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">{{ state.totalDeliveries?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.totalDeliveries?.growth
                  )}`"
                >
                  {{ state.totalDeliveries?.growth }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Total Deliveries',
                      state.totalDeliveries?.value,
                      state.totalDeliveries?.timeline
                    )
                  "
                  >View</a
                >
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Total Deliveries"
                  :data="orderlist"
                  calcKey="totalDeliveries"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Total Received</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">${{ state.receivedAmount?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.receivedAmount?.growth
                  )}`"
                >
                  {{ state.receivedAmount?.growth }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Total Received',
                      state.receivedAmount?.value,
                      state.receivedAmount?.timeline
                    )
                  "
                  >View</a
                >
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Received Amount"
                  :data="orderlist"
                  calcKey="RecieveCollection"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Unpaid Collection</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">${{ state.unpaidCollection?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.unpaidCollection?.growth
                  )}`"
                >
                  {{ state.unpaidCollection?.growth }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Unpaid Collection',
                      state.unpaidCollection?.value,
                      state.unpaidCollection?.timeline
                    )
                  "
                  >View</a
                >
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Unpaid Collection"
                  :data="orderlist"
                  calcKey="unpaidCollection"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Paid Collection</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">${{ state.paidCollection?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.paidCollection?.growth
                  )}`"
                >
                  {{ state.paidCollection?.growth }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Total Received Amount',
                      state.totalReceivable?.value,
                      state.totalReceivable?.timeline
                    )
                  "
                  >View</a
                >
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Total Received Amount"
                  :data="deliveredOrderList"
                  calcKey="orderAmount"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">
                Average Deliveries/Day
              </p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">
                  {{ state.averageDeliveriesDay?.value || 0 }}
                </p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.averageDeliveriesDay?.growth
                  )}`"
                >
                  {{ state.averageDeliveriesDay?.growth }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Average Deliveries/Day',
                      state.averageDeliveriesDay?.value,
                      state.averageDeliveriesDay?.timeline
                    )
                  "
                  >View</a
                >
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Average Deliveries/Day"
                  :data="orderlist"
                  calcKey="AvgDeliveries"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Product Sold</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex flex-wrap align-items-center"
              >
                <p class="title-1">{{ state.productSold?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.productSold?.growth
                  )}`"
                >
                  {{ state.productSold?.growth }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Product Sold',
                      state.productSold?.value,
                      state.productSold?.timeline
                    )
                  "
                  >View</a
                >
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Product Sold"
                  :data="orderDeliverdList"
                  calcKey="productSold"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="row gx-3 mt-2 row-cols-lg-5">
        <div class="col mb-3">
          <Timeline
            title="Delivery Pending"
            :items="state.deliverPending?.timeline"
          >
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Delivery Pending
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      {{ state.deliverPending?.value }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>

        <div class="col mb-3">
          <Timeline
            title="Delivery In-progress"
            :items="state.deliverInProgress?.timeline"
          >
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Delivery In-progress
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      {{ state.deliverInProgress?.value }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
        <div class="col mb-3">
          <Timeline title="Delivered" :items="state.delivered?.timeline">
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Delivered
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      {{ state.delivered?.value }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
        <div class="col mb-3">
          <Timeline
            title="Delivery Cancelled"
            :items="state.deliverCancle?.timeline"
          >
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Delivery Cancelled
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      {{ state.deliverCancle?.value }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
        <div class="col mb-3">
          <Timeline title=" Roll-Over" :items="state.rollOver?.timeline">
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Roll-Over
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      ${{ state.rollOver?.value }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
      </div>

      <div class="card rounded-4 px-3 pt-3 mb-3">
        <div class="row">
          <div class="col-md-3">
            <p class="cc-header-title-1 mt-2">Track Deliveries</p>
          </div>
          <div class="col-md-9">
            <div class="disd-tabs-btns-holder">
              <ul class="nav nav-pills">
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link active"
                    id="disd-tab-2"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-2"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-2"
                    aria-selected="true"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M12.999 11.5C12.336 11.5 11.7001 11.2366 11.2313 10.7678C10.7624 10.2989 10.499 9.66304 10.499 9C10.499 8.33696 10.7624 7.70107 11.2313 7.23223C11.7001 6.76339 12.336 6.5 12.999 6.5C13.6621 6.5 14.2979 6.76339 14.7668 7.23223C15.2356 7.70107 15.499 8.33696 15.499 9C15.499 9.3283 15.4344 9.65339 15.3087 9.95671C15.1831 10.26 14.9989 10.5356 14.7668 10.7678C14.5346 10.9999 14.259 11.1841 13.9557 11.3097C13.6524 11.4353 13.3273 11.5 12.999 11.5ZM12.999 2C11.1425 2 9.36203 2.7375 8.04928 4.05025C6.73652 5.36301 5.99902 7.14348 5.99902 9C5.99902 14.25 12.999 22 12.999 22C12.999 22 19.999 14.25 19.999 9C19.999 7.14348 19.2615 5.36301 17.9488 4.05025C16.636 2.7375 14.8555 2 12.999 2Z"
                        fill="#1E1E1E"
                      />
                    </svg>
                    Live Status
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link"
                    id="disd-tab-3"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-3"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-3"
                    aria-selected="false"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M12.7207 21C10.4207 21 8.4167 20.2377 6.7087 18.713C5.0007 17.1883 4.02137 15.284 3.7707 13H5.8207C6.05404 14.7333 6.82504 16.1667 8.1337 17.3C9.44237 18.4333 10.9714 19 12.7207 19C14.6707 19 16.325 18.321 17.6837 16.963C19.0424 15.605 19.7214 13.9507 19.7207 12C19.72 10.0493 19.041 8.39533 17.6837 7.038C16.3264 5.68067 14.672 5.00133 12.7207 5C11.5707 5 10.4957 5.26667 9.4957 5.8C8.4957 6.33333 7.65404 7.06667 6.9707 8H9.7207V10H3.7207V4H5.7207V6.35C6.5707 5.28333 7.60837 4.45833 8.8337 3.875C10.059 3.29167 11.3547 3 12.7207 3C13.9707 3 15.1417 3.23767 16.2337 3.713C17.3257 4.18833 18.2757 4.82967 19.0837 5.637C19.8917 6.44433 20.5334 7.39433 21.0087 8.487C21.484 9.57967 21.7214 10.7507 21.7207 12C21.72 13.2493 21.4827 14.4203 21.0087 15.513C20.5347 16.6057 19.893 17.5557 19.0837 18.363C18.2744 19.1703 17.3244 19.812 16.2337 20.288C15.143 20.764 13.972 21.0013 12.7207 21ZM15.5207 16.2L11.7207 12.4V7H13.7207V11.6L16.9207 14.8L15.5207 16.2Z"
                        fill="#1E1E1E"
                      />
                    </svg>
                    Order History
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link"
                    id="disd-tab-4"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-4"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-4"
                    aria-selected="false"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M18.7207 3C19.5164 3 20.2794 3.31607 20.842 3.87868C21.4046 4.44129 21.7207 5.20435 21.7207 6V8.143C21.7207 8.477 21.7207 8.644 21.6437 8.766C21.6038 8.82944 21.5501 8.88309 21.4867 8.923C21.3647 9 21.1977 9 20.8637 9H15.7207M18.7207 3C17.9251 3 17.162 3.31607 16.5994 3.87868C16.0368 4.44129 15.7207 5.20435 15.7207 6V9M18.7207 3H7.7207C5.8347 3 4.8927 3 4.3067 3.586C3.7207 4.172 3.7207 5.114 3.7207 7V21L6.7207 20L9.7207 21L12.7207 20L15.7207 21V9"
                        stroke="#1E1E1E"
                        stroke-width="2"
                      />
                      <path
                        d="M7.7207 7H11.7207M8.7207 11H7.7207M7.7207 15H10.7207"
                        stroke="#1E1E1E"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                    Log Activity
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link"
                    id="disd-tab-5"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-5"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-5"
                    aria-selected="false"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M2.7207 4.5H9.4777C9.87181 4.49995 10.2621 4.57756 10.6262 4.72838C10.9903 4.8792 11.3211 5.10029 11.5997 5.379L14.7207 8.5M5.7207 13.5H2.7207M9.2207 7.5L11.2207 9.5C11.352 9.63132 11.4562 9.78722 11.5273 9.9588C11.5983 10.1304 11.6349 10.3143 11.6349 10.5C11.6349 10.6857 11.5983 10.8696 11.5273 11.0412C11.4562 11.2128 11.352 11.3687 11.2207 11.5C11.0894 11.6313 10.9335 11.7355 10.7619 11.8066C10.5903 11.8776 10.4064 11.9142 10.2207 11.9142C10.035 11.9142 9.85109 11.8776 9.67951 11.8066C9.50793 11.7355 9.35203 11.6313 9.2207 11.5L7.7207 10C6.8607 10.86 5.4977 10.957 4.5237 10.227L4.2207 10"
                        stroke="#1E1E1E"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M5.7207 11V15.5C5.7207 17.386 5.7207 18.328 6.3067 18.914C6.8927 19.5 7.8347 19.5 9.7207 19.5H18.7207C20.6067 19.5 21.5487 19.5 22.1347 18.914C22.7207 18.328 22.7207 17.386 22.7207 15.5V12.5C22.7207 10.614 22.7207 9.672 22.1347 9.086C21.5487 8.5 20.6067 8.5 18.7207 8.5H10.2207"
                        stroke="#1E1E1E"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M15.9707 14C15.9707 14.4641 15.7863 14.9092 15.4581 15.2374C15.13 15.5656 14.6848 15.75 14.2207 15.75C13.7566 15.75 13.3115 15.5656 12.9833 15.2374C12.6551 14.9092 12.4707 14.4641 12.4707 14C12.4707 13.5359 12.6551 13.0908 12.9833 12.7626C13.3115 12.4344 13.7566 12.25 14.2207 12.25C14.6848 12.25 15.13 12.4344 15.4581 12.7626C15.7863 13.0908 15.9707 13.5359 15.9707 14Z"
                        stroke="#1E1E1E"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    Payroll History
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link"
                    id="disd-tab-6"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-6"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-6"
                    aria-selected="false"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M3 22V8H7V22H3ZM10 22V2H14V22H10ZM17 22V14H21V22H17Z"
                        fill="#1E1E1E"
                      />
                    </svg>
                    Performance
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="disd-tabs-holder">
          <div class="tab-content">
            <div
              class="tab-pane fade show active py-3"
              id="disd-tab-item-2"
              role="tabpanel"
              aria-labelledby="disd-tab-2"
              tabindex="0"
            >
              <orders-list
                @order-lists="getOrdersList"
                :showFilter="false"
                v-if="driver && start && end"
                :defaultQuery="`&driver=${$route.params.id}&createdAt[gte]=${start}&createdAt[lte]=${end}`"
                :start="start"
                :end="end"
                :originalStart="originalStart"
                :originalEnd="originalEnd"
                :driverId="$route.params.id"
              />
            </div>

            <div
              class="tab-pane fade py-3"
              id="disd-tab-item-4"
              role="tabpanel"
              aria-labelledby="disd-tab-4"
              tabindex="0"
            >
              <div class="row">
                <div class="col-md-6">
                  <div class="badge badge-green-1 d-block rounded-2 p-3">
                    <p class="text-1 fw-semibold text-green-1 mb-2">
                      Online Time
                    </p>
                    <p class="text-2 fw-bold text-green-1">
                      {{ state?.totoalOnline?.value }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="badge badge-orange-1 d-block rounded-2 p-3">
                    <p class="text-1 fw-semibold text-orange-1 mb-2">
                      Offline Time
                    </p>
                    <p class="text-2 fw-bold text-orange-1">
                      {{ state?.totoalOffline?.value }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="accordion cust-acc-1" id="activityAccordion">
                <div
                  class="accordion-item"
                  v-for="(item, index) in logActivitylist"
                  :key="index"
                >
                  <div class="accordion-header" :id="'pq-acc-head-' + index">
                    <button
                      class="accordion-button shadow-none"
                      :class="{ collapsed: index !== 0 }"
                      type=" button"
                      data-bs-toggle="collapse"
                      :data-bs-target="'#pq-acc-' + index"
                      :aria-expanded="index === 0 ? 'true' : 'false'"
                      :aria-controls="'pq-acc-' + index"
                    >
                      <div class="col-6">
                        <p class="pq-title-1">
                          {{ moment(item.date).format("DD MMM YYYY") }}
                        </p>
                      </div>
                      <div class="col-6 text-end">
                        <p class="pq-text-1 pe-4">{{ item.total }}</p>
                      </div>
                    </button>

                    <div
                      :id="'pq-acc-' + index"
                      class="accordion-collapse collapse"
                      :class="{ show: index === 0 }"
                    >
                      <div
                        v-for="(session, sIndex) in item.periods"
                        :key="sIndex"
                        class="border-bottom pb-2 mb-2"
                      >
                        <div class="accordion-body">
                          <div class="row mb-1">
                            <div class="col-9">
                              <p class="pq-title-2">
                                Online
                                {{ moment(session.start).format("hh:mm A") }}
                              </p>
                            </div>
                            <div class="col-3 text-end">
                              <p class="pq-text-2 pe-3">
                                {{ session.duration }}
                              </p>
                            </div>
                          </div>
                          <div class="row mb-1">
                            <div class="col-9">
                              <p class="pq-title-2">
                                Offline
                                {{
                                  session.end &&
                                  moment(session.end).format("hh:mm A")
                                }}
                              </p>
                            </div>
                            <div class="col-3 text-end">
                              <p class="pq-text-2 pe-3">
                                {{ session.offlineTime || 0 }}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="tab-pane fade py-3"
              id="disd-tab-item-5"
              role="tabpanel"
              aria-labelledby="disd-tab-5"
              tabindex="0"
            >
              <div v-for="(payment, index) in paymentAllList" :key="index">
                <div class="row">
                  <div class="col-md-10">
                    <p class="text-1 fw-medium">
                      {{ payment.customer?.totalHours }} hrs Payment - Paid by
                      {{ payment?.creator?.fullName || "Unknown" }} -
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
            <div
              class="tab-pane fade py-3"
              id="disd-tab-item-6"
              role="tabpanel"
              aria-labelledby="disd-tab-6"
              tabindex="0"
            >
              <div id="ddperformance1" class="mt-3"></div>
            </div>
          </div>
        </div>
      </div>

      <Timeline2
        ref="timelineRef"
        :title="timelineTitle"
        :state="timelineState"
        :items="timelineItems"
      />
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { ref } from "vue";
import {
  calculateGrowth,
  filterByStatuse,
  inProgressStatuses,
  pendingStatuses,
  sumByKey,
  deliveredStatuses,
  cancelledStatuses,
  growthColor,
  fixed4Quantity,
  groupArrayByDate,
  formatWeight,
  productName,
} from "~/utils/utils";

export default {
  components: {
    NotifyDriver: () => import("~/components/NotifyDriver.vue"),
    ReusableAnalytics: () => import("~/components/ReusableAnalytics.vue"),
    Timeline2: () => import("~/components/Timeline2.vue"),
    UnSuspension: () => import("~/components/UnSuspension.vue"),
  },

  setup() {
    const timelineRef = ref(null);
    const timelineTitle = ref("");
    const timelineState = ref("");
    const timelineItems = ref([]);

    function openTimeline(title, stateValue, items) {
      timelineTitle.value = title;
      timelineState.value = `$${stateValue}`;
      timelineItems.value = items;
      if (timelineRef.value?.openDrawer) {
        timelineRef.value.openDrawer();
      } else {
        console.warn("timelineRef or openDrawer method not found");
      }
    }
    return {
      timelineRef,
      timelineTitle,
      timelineState,
      timelineItems,
      openTimeline,
    };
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
            name: "Deliveries",
            data: [
              28, 19, 33, 36, 32, 45, 29, 34, 30, 40, 25, 31, 38, 24, 26, 37,
              29, 35, 39, 32, 36, 27, 41, 28, 33, 29, 42, 30, 34, 32,
            ],
          },
          {
            name: "Total Received",
            data: [
              12, 15, 17, 13, 19, 11, 18, 16, 14, 10, 21, 13, 17, 14, 19, 12,
              11, 15, 13, 16, 20, 18, 12, 14, 11, 15, 14, 18, 12, 16,
            ],
          },
          {
            name: "Unpaid Collection",
            data: [
              20, 21, 24, 25, 22, 23, 27, 28, 24, 26, 30, 22, 29, 23, 25, 28,
              20, 24, 27, 29, 22, 30, 23, 21, 26, 29, 28, 22, 24, 27,
            ],
          },
          {
            name: "Paid Collection",
            data: [
              10, 12, 14, 13, 15, 18, 11, 13, 17, 16, 15, 14, 18, 12, 16, 17,
              11, 19, 12, 14, 15, 13, 17, 16, 14, 15, 19, 12, 14, 16,
            ],
          },
          {
            name: "Average Deliveries/Day",
            data: [
              20, 18, 22, 23, 21, 24, 25, 27, 26, 28, 30, 29, 25, 27, 24, 28,
              26, 25, 30, 24, 28, 29, 27, 21, 26, 25, 23, 27, 22, 24,
            ],
          },
          {
            name: "Product Sold",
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
          "#00B159", // Total Received
          "#0066FF", // Deliveries
          "#FF9800", // Receivable
          "#00FFB7", // Unpaid Collection
          "#00D0FF", // Paid Collection
          "#F44336", // Average Deliveries/Day
          "#9C27B0", // Product Sold (extra color, purple)
        ],
        dataLabels: { enabled: false },
        stroke: { curve: "straight", width: 3, lineCap: "round" },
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
            },
          },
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
            let customValues = [
              this.customValue0,
              this.customValue1,
              this.customValue2,
              this.customValue3,
              this.customValue4,
              this.customValue5,
            ]; // Define your custom values
            return `${seriesName} ${customValues[opts.seriesIndex]}`;
          },
        },
        fill: {
          opacity: 1,
        },
      },
      orderDeliverdList: [],
      orderlist: [],
      orderAlllist: [],
      customerAllList: [],
      customerList: [],
      state: {
        totalDeliveries: {
          value: 0,
          growth: "",
          timeline: [],
        },
        paidCollection: {
          value: 0,
          growth: "",
          timeline: [],
        },
        unpaidCollection: {
          value: 0,
          growth: "",
          timeline: [],
        },
        receivedAmount: {
          value: 0,
          growth: "",
          timeline: [],
        },
        averageDeliveriesDay: {
          value: 0,
          growth: "",
          timeline: [],
        },
        productSold: {
          value: 0,
          growth: "",
          timeline: [],
        },

        deliverPending: {
          value: 0,
          timeline: [],
        },
        deliverInProgress: {
          value: 0,
          timeline: [],
        },
        delivered: {
          value: 0,
          timeline: [],
        },
        deliverCancle: {
          value: 0,
          timeline: [],
        },
        rollOver: {
          value: 0,
          timeline: [],
        },
        totoalOnline: {
          value: 0,
        },
        totoalOffline: {
          value: 0,
        },
      },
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
    // getOrdersList({ current, all, prev }) {
    getOrdersList({ order, history }) {
      const {
        current: currentOrders,
        all: allOrders,
        prev: previousOrders,
      } = order;
      const { current: currentHistory, online, offline } = history;

      // Helper function to check if order is delivered (including collection orders with quantity > 0)
      const isOrderDelivered = (order) => {
        return deliveredStatuses.includes(order.status);
      };

      this.orderlist = currentOrders;
      this.deliveredOrderList = currentOrders.filter(isOrderDelivered);
      // Custom filter to include orders with collection status and order quantity > 0
      this.orderDeliverdList = this.deliveredOrderList.map((item) => {
        return {
          ...item,
          productSold: item.orderQuantity,
        };
      });

      const Deliveries =
        this.deliveredOrderList.filter(isOrderDelivered).length;
      const unpaidCollection = sumByKey("unpaidCollection", currentOrders);
      const receivedAmount = sumByKey("receivedAmount", currentOrders);
      const paidCollection = sumByKey("paidCollection", currentOrders);
      const startDate = new Date(this.originalStart);
      const endDate = new Date(this.originalEnd);
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);

      const dayDifference =
        Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      const avgDeliveriesPerDay = Deliveries / dayDifference;

      const updatedOrders = this.deliveredOrderList.map((item) => {
        const isDelivered = isOrderDelivered(item);
        return {
          ...item,
          paidCollection: isDelivered ? item.paidCollection || 0 : 0,
          receivedAmount: item.receivedAmount || 0,
          productSold: isDelivered ? item.orderQuantity || 0 : 0,
          totalDeliveries: isDelivered ? 1 : 0,
          AvgDeliveries: isDelivered / dayDifference,
        };
      });
      const productSold = sumByKey("orderQuantity", this.deliveredOrderList);
      const delivered = currentOrders.filter(isOrderDelivered).length;
      const pending = filterByStatuse(pendingStatuses, currentOrders).length;
      const inProgress = filterByStatuse(
        inProgressStatuses,
        currentOrders
      ).length;
      const cancle = filterByStatuse(cancelledStatuses, currentOrders).length;
      const rollOverOrders = currentOrders.filter(
        (order) => order.isSchedule || order.status.includes("RESCHEDULED")
      );
      const rollOverAmount = rollOverOrders.reduce(
        (total, order) => total + order.orderAmount,
        0
      );
      const preOrderDeliverd = previousOrders.filter(isOrderDelivered);
      const preReceivedAmount = sumByKey("receivedAmount", previousOrders);
      const preDeliveries = preOrderDeliverd.filter(isOrderDelivered).length;
      const preUnpaidCollection = sumByKey("unpaidCollection", previousOrders);
      const prePaidCollection = sumByKey("paidCollection", previousOrders);
      const preProductSold = sumByKey("orderQuantity", preOrderDeliverd);
      const preAvgDeliveriesPerDay = preDeliveries / dayDifference;

      const deliveriesGrowth = calculateGrowth(Deliveries, preDeliveries);
      const unpaidCollectionGrowth = calculateGrowth(
        unpaidCollection,
        preUnpaidCollection
      );
      const receivedAmountGrowth = calculateGrowth(
        receivedAmount,
        preReceivedAmount
      );
      const paidCollectionGrowth = calculateGrowth(
        paidCollection,
        prePaidCollection
      );
      const ProductSoldGrowth = calculateGrowth(productSold, preProductSold);
      const avgDeliveriesPerDayGrowth = calculateGrowth(
        avgDeliveriesPerDay,
        preAvgDeliveriesPerDay
      );

      this.orderlist = allOrders.map((item) => {
        const isDelivered = isOrderDelivered(item);
        return {
          ...item,
          RecieveCollection: item.receivedAmount || 0,
          totalDeliveries: isDelivered ? 1 : 0,
          AvgDeliveries: isDelivered / dayDifference,
        };
      });

      const dateWiseToalOrdersDeliverd = groupArrayByDate(
        this.deliveredOrderList
      );
      const dateWiseDeliverd = groupArrayByDate(this.deliveredOrderList);
      const dateWiseRecievbleAmount = groupArrayByDate(this.deliveredOrderList);
      const dateWiseUnpaidCollection = groupArrayByDate(
        this.deliveredOrderList
      );
      const dateWiseProductSold = groupArrayByDate(this.orderDeliverdList);
      const dateWisePaidCollection = groupArrayByDate(updatedOrders);
      const dateWisePending = filterByStatuse(pendingStatuses, currentOrders);
      const dateWisePendingOrders = groupArrayByDate(dateWisePending);
      const dateWiseInProgress = filterByStatuse(
        inProgressStatuses,
        currentOrders
      );
      const dateWiseInProgressOrders = groupArrayByDate(dateWiseInProgress);
      const dateWiseCancle = filterByStatuse(cancelledStatuses, currentOrders);
      const dateWiseCancleOrders = groupArrayByDate(dateWiseCancle);
      const datewiseRollOver = groupArrayByDate(currentOrders);
      this.logActivitylist = currentHistory;

      this.state = {
        totoalOnline: {
          value: online,
        },
        totoalOffline: {
          value: offline,
        },
        totalDeliveries: {
          value: Deliveries,
          growth: deliveriesGrowth,
          timeline: dateWiseToalOrdersDeliverd.map((day) => ({
            first: day.date,
            second: `${day.orders.length} deliveries`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                productName(order.product) || "NA"
              } delivered to ${order.client.fullName} - at ${moment(
                order.createdAt
              ).format("hh:mma")}`,
              second: `$${order.receivedAmount || 0}`,
            })),
          })),
        },
        paidCollection: {
          value: paidCollection.toFixed(2),
          growth: paidCollectionGrowth,
          timeline: dateWisePaidCollection.map((day) => ({
            first: day.date,
            second: `$${day.orders.reduce((sum, order) => {
              // If status includes collection and order quantity > 0, use unpaidCollection as receivable
              if (
                order.status.toLowerCase().includes("collection") &&
                (order.orderQuantity || 0) > 0
              ) {
                return sum + (order.unpaidCollection || 0);
              }
              // Otherwise use orderAmount
              return sum + (order.orderAmount || 0);
            }, 0)}`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                order.client.fullName
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver.fullName
              } ${order.driver.lastName}`,
              second: `$${
                order.status.toLowerCase().includes("collection") &&
                (order.orderQuantity || 0) > 0
                  ? order.unpaidCollection || 0
                  : order.orderAmount || 0
              }`,
            })),
          })),
        },
        unpaidCollection: {
          value: unpaidCollection,
          growth: unpaidCollectionGrowth,
          timeline: dateWiseToalOrdersDeliverd.map((day) => ({
            first: day.date,
            second: `$${day.orders.reduce(
              (sum, order) => sum + (order.unpaidCollection || 0),
              0
            )}`,
            details: day.orders.map((order) => ({
              first: `Payment pending for #${order.orderId} - ${
                order.client.fullName
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver.fullName
              } ${order.driver.lastName}`,
              second: `$${order.unpaidCollection || 0}`,
            })),
          })),
        },
        receivedAmount: {
          value: receivedAmount,
          growth: receivedAmountGrowth,
          timeline: dateWiseToalOrdersDeliverd.map((dateWiseOrder) => {
            return {
              first: dateWiseOrder.date,
              second: `$${dateWiseOrder.orders.reduce(
                (total, order) => total + order.receivedAmount,
                0
              )}`,
              details: dateWiseOrder.orders.map((order) => {
                return {
                  first: `Payment received for #${order.orderId} - ${
                    order.client.fullName
                  } - at ${moment(order.createdAt).format("hh:mma")} by ${
                    order.driver.fullName
                  } ${order.driver.lastName}`,
                  second: `$${order.receivedAmount || 0}`,
                };
              }),
            };
          }),
        },
        averageDeliveriesDay: {
          value: avgDeliveriesPerDay.toFixed(2),
          growth: avgDeliveriesPerDayGrowth,
          timeline: dateWiseDeliverd?.map((day) => ({
            first: day.date,
            second: `${(
              day.orders.reduce(
                (sum, order) => sum + (order.totalDeliveries || 0),
                0
              ) / dayDifference
            ).toFixed(2)}`,
            details: day.orders.map((order) => ({
              first: `${order.orderId}. Delivered by ${order.driver.fullName} ${
                order.driver.lastName
              }, at ${moment(order.createdAt).format("hh:mma")}`,
              second: `${
                (order.totalDeliveries / dayDifference).toFixed(2) || 0
              }`,
            })),
          })),
        },
        productSold: {
          value: formatWeight(productSold),
          growth: ProductSoldGrowth,
          timeline: dateWiseProductSold.map((dateWiseOrder) => {
            return {
              first: dateWiseOrder.date,
              second: `${formatWeight(
                dateWiseOrder.orders.reduce(
                  (total, order) => total + (order.productSold || 0),
                  0
                )
              )}`,
              details: dateWiseOrder.orders.map((order) => {
                return {
                  first: `#${order.orderId} - ${productName(
                    order.product
                  )} - at ${moment(order.createdAt).format("hh:mma")} by ${
                    order.driver.fullName
                  } ${order.driver.lastName}`,
                  second: `${formatWeight(order.orderQuantity)}`,
                };
              }),
            };
          }),
        },
        delivered: {
          value: delivered,
          timeline: dateWiseDeliverd?.map((day) => ({
            first: day.date,
            second: `${day.orders.length} delivered`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                order.client.fullName
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver.fullName
              } ${order.driver.lastName}`,
              second: `$${order.receivedAmount || 0}`,
            })),
          })),
        },
        deliverPending: {
          value: pending,
          timeline: dateWisePendingOrders.map((day) => {
            return {
              first: day.date,
              second: `${day.orders.length} pending`,
              details: day.orders.map((order) => ({
                first: `#${order.orderId} - ${productName(
                  order.product
                )} - at ${moment(order.createdAt).format("hh:mma")} by ${
                  order.driver.fullName
                } ${order.driver.lastName}`,
                second: `${formatWeight(order.orderQuantity || 0)}`,
              })),
            };
          }),
        },

        deliverInProgress: {
          value: inProgress,
          timeline: dateWiseInProgressOrders.map((day) => ({
            first: day.date,
            second: `${day.orders.length} in progress`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                order.client.fullName
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver.fullName
              } ${order.driver.lastName}`,
              second: `$${order.receivedAmount || 0}`,
            })),
          })),
        },
        deliverCancle: {
          value: cancle,
          timeline: dateWiseCancleOrders.map((day) => ({
            first: day.date,
            second: `${day.orders.length} cancelled`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                order.client.fullName
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver.fullName
              } ${order.driver.lastName}`,
              second: `$${order.receivedAmount || 0}`,
            })),
          })),
        },
        rollOver: {
          value: rollOverAmount,
          timeline: datewiseRollOver.map((dateWiseOrder) => {
            const filteredOrders = dateWiseOrder.orders.filter(
              (order) => order.rollOver || order.status.includes("RESCHEDULED")
            );
            return {
              first: dateWiseOrder.date,
              second: `$${filteredOrders.reduce(
                (total, order) => total + (order.orderAmount || 0),
                0
              )}`,
              details: filteredOrders.map((order) => {
                return {
                  first: `#${order.orderId} - ${productName(
                    order.product
                  )} - at ${moment(order.createdAt).format("hh:mma")}`,
                  second: `$${order.orderAmount || 0}`,
                };
              }),
            };
          }),
        },
      };
      function getDatesBetween(startDate, endDate) {
        const dates = [];
        let current = moment(startDate).startOf("day");
        const end = moment(endDate).endOf("day");

        while (current <= end) {
          dates.push(current.date());
          current.add(1, "days");
        }

        return dates;
      }
      function getChartSeriesData(dates, dataList, key) {
        const dataMap = {};

        dataList.forEach((entry) => {
          const dateKey = moment(entry.date, "DD MMM YYYY").date(); // numeric day
          let totalAmount = 0;

          entry.orders.forEach((order) => {
            totalAmount += order[key] || 0;
          });

          dataMap[dateKey] = (dataMap[dateKey] || 0) + totalAmount;
        });
        const chartData = dates.map((day) => dataMap[day] || 0);

        return chartData;
      }

      // Custom function for receivable calculation with collection logic
      function getReceivableChartData(dates, dataList) {
        const dataMap = {};

        dataList.forEach((entry) => {
          const dateKey = moment(entry.date, "DD MMM YYYY").date(); // numeric day
          let totalAmount = 0;

          entry.orders.forEach((order) => {
            // If status includes collection and order quantity > 0, use unpaidCollection as receivable
            if (
              order.status.toLowerCase().includes("collection") &&
              (order.orderQuantity || 0) > 0
            ) {
              totalAmount += order.unpaidCollection || 0;
            } else {
              // Otherwise use orderAmount
              totalAmount += order.orderAmount || 0;
            }
          });

          dataMap[dateKey] = (dataMap[dateKey] || 0) + totalAmount;
        });
        const chartData = dates.map((day) => dataMap[day] || 0);

        return chartData;
      }
      const categories = getDatesBetween(this.originalStart, this.originalEnd);

      const dateWiseReceivableChart = getReceivableChartData(
        categories,
        dateWiseRecievbleAmount
      );
      const dateWiseUnpaidCollectionChart = getChartSeriesData(
        categories,
        dateWiseUnpaidCollection,
        "unpaidCollection"
      );
      const dateWiseRecieveCollectionChart = getChartSeriesData(
        categories,
        dateWiseDeliverd,
        "receivedAmount"
      );
      const dateWiseProductChart = getChartSeriesData(
        categories,
        dateWiseProductSold,
        "productSold"
      );
      const dateWiseDelieveriesChart = getChartSeriesData(
        categories,
        dateWiseDeliverd,
        "totalDeliveries"
      );

      const dateWiseAvgDeliverDay = getChartSeriesData(
        categories,
        dateWiseDeliverd,
        "AvgDeliveries"
      );
      this.ddperformance1options.series = [
        {
          name: "Deliveries",
          data: dateWiseDelieveriesChart,
        },
        {
          name: "Total Received",
          data: dateWiseReceivableChart,
        },
        {
          name: "Unpaid Collection",
          data: dateWiseUnpaidCollectionChart,
        },
        {
          name: "Paid Collection",
          data: dateWiseRecieveCollectionChart,
        },
        {
          name: "Average Deliveries/Day",
          data: dateWiseAvgDeliverDay,
        },
        {
          name: "Product Sold",
          data: dateWiseProductChart,
        },
      ];

      this.customValue0 = ` (${Deliveries}) `;
      this.customValue1 = ` ($${receivedAmount}) `;
      this.customValue2 = ` ($${unpaidCollection}) `;
      this.customValue3 = ` ($${paidCollection}) `;
      this.customValue4 = ` (${fixed4Quantity(avgDeliveriesPerDay)}) `;
      (this.customValue5 = ` (${productSold})Kg`),
        (this.ddperformance1options.xaxis.categories = categories);
      this.ddperformance1 = new ApexCharts(
        document.querySelector("#ddperformance1"),
        this.ddperformance1options
      );
      this.ddperformance1.render();
    },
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
</script> -->

<template>
  <div>
    <loading-card v-if="loading" />
    <div v-else>
      <div class="row gx-3 align-items-center">
        <div class="col-7 mb-2 d-inline-flex align-items-center">
          <v-btn
            icon
            @click="$router.go(-1)"
            class="text-decoration-none me-3 text-dark opacity-75 title-1"
          >
            <i class="fas fa-long-arrow-left"></i>
          </v-btn>
          <div v-if="driver" class="od-driver-card flex-grow-1">
            <span
              v-if="driver.isOnline"
              class="od-driver-status bg-green-1"
            ></span>
            <div class="od-driver-card-dp-holder">
              <img
                v-if="driver?.avatar"
                :src="`http://api.spamadmin.cloud/files/${driver.avatar}`"
                :alt="driver?.fullName"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
              <img
                v-else
                src="/images/user-placeholder.webp"
                :alt="driver?.fullName || 'Driver'"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
            </div>
            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-name d-flex align-center">
                {{ driver?.fullName }} {{ driver?.lastName }}
                <span v-if="driver?.workingArea" class="px-2 text-uppercase">
                  {{ driver.workingArea.join(", ") }}
                </span>

                <chat-with-person
                  v-if="driver && driver.activeOrder"
                  :orderId="driver.activeOrder"
                  :name="driver.fullName + ' ' + driver.lastName"
                />
              </p>
              <div class="d-flex flex-wrap">
                <contact-info v-if="driver" :driver="driver" />
                <a
                  href="/app-release-asdsdsdsd2133423434(16_04_04).apk"
                  class="text-link-2 text-blue-1 border-blue-1 me-4 d-table"
                >
                  <i class="fas fa-download me-1"></i> Download APK
                </a>
                <generate-password v-if="driver" :id="driver._id" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-5 d-flex justify-content-end align-items-center gap-2">
          <complaint v-if="driver" :defaultQuery="`?people=${driver._id}`" />
          <pay-salary v-if="driver" :id="driver._id" />
          <UnSuspension
            @update="getData"
            v-if="driver && !driver.hasAccess"
            :id="driver?._id"
          />
          <suspension
            @update="getData"
            v-if="driver && driver.hasAccess"
            :id="driver._id"
          />
          <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
        </div>
      </div>

      <div
        v-if="driver && !driver.locationPermission"
        class="d-flex gap-3 justify-content-between align-items-center"
      >
        <span
          class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium"
        >
          {{ driver?.fullName }} {{ driver?.lastName }} Driver has not enabled
          'Allow all the time' location permission. Please notify the driver to
          update their settings for proper tracking.
        </span>
        <NotifyDriver
          type="locationPermission"
          :id="driver._id"
          @update="getData"
        />
      </div>

      <div class="row gx-3 mt-2">
        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Total Deliveries</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">{{ state.totalDeliveries?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.totalDeliveries?.growth
                  )}`"
                >
                  {{ state.totalDeliveries?.growth || 0 }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:void(0)"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Total Deliveries',
                      state.totalDeliveries?.value,
                      state.totalDeliveries?.timeline
                    )
                  "
                >
                  View
                </a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Total Deliveries"
                  :data="orderlist"
                  calcKey="totalDeliveries"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Total Received</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">${{ state.receivedAmount?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.receivedAmount?.growth
                  )}`"
                >
                  {{ state.receivedAmount?.growth || 0 }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:void(0)"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Total Received',
                      state.receivedAmount?.value,
                      state.receivedAmount?.timeline
                    )
                  "
                >
                  View
                </a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Received Amount"
                  :data="orderlist"
                  calcKey="RecieveCollection"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Unpaid Collection</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">${{ state.unpaidCollection?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.unpaidCollection?.growth
                  )}`"
                >
                  {{ state.unpaidCollection?.growth || 0 }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:void(0)"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Unpaid Collection',
                      state.unpaidCollection?.value,
                      state.unpaidCollection?.timeline
                    )
                  "
                >
                  View
                </a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Unpaid Collection"
                  :data="orderlist"
                  calcKey="unpaidCollection"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Paid Collection</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">${{ state.paidCollection?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.paidCollection?.growth
                  )}`"
                >
                  {{ state.paidCollection?.growth || 0 }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:void(0)"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Total Paid Collection',
                      state.totalReceivable?.value,
                      state.totalReceivable?.timeline
                    )
                  "
                >
                  View
                </a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Total Paid Collection"
                  :data="deliveredOrderList"
                  calcKey="orderAmount"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">
                Average Deliveries/Day
              </p>
              <div
                class="card-header-img-holder col-6 d-inline-flex align-items-center"
              >
                <p class="title-1">
                  {{ state.averageDeliveriesDay?.value || 0 }}
                </p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.averageDeliveriesDay?.growth
                  )}`"
                >
                  {{ state.averageDeliveriesDay?.growth || 0 }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:void(0)"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Average Deliveries/Day',
                      state.averageDeliveriesDay?.value,
                      state.averageDeliveriesDay?.timeline
                    )
                  "
                >
                  View
                </a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Average Deliveries/Day"
                  :data="orderlist"
                  calcKey="AvgDeliveries"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-2 mb-3">
          <div class="card rounded-4 p-3">
            <div class="card-header-1 row align-items-center">
              <p class="card-header-text-1 text-dark mb-2">Product Sold</p>
              <div
                class="card-header-img-holder col-6 d-inline-flex flex-wrap align-items-center"
              >
                <p class="title-1">{{ state.productSold?.value || 0 }}</p>
              </div>
              <div class="card-header-cntnt-holder col-6 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.productSold?.growth
                  )}`"
                >
                  {{ state.productSold?.growth || 0 }}%
                </p>
              </div>
            </div>
            <div class="card-body-1 row">
              <div class="col-6">
                <a
                  href="javascript:void(0)"
                  class="text-link-1 ao-analytics-opener opacity-75"
                  @click="
                    openTimeline(
                      'Product Sold',
                      state.productSold?.value,
                      state.productSold?.timeline
                    )
                  "
                >
                  View
                </a>
              </div>
              <div class="col-6 text-end">
                <ReusableAnalytics
                  title="Product Sold"
                  :data="orderDeliverdList"
                  calcKey="productSold"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row gx-3 mt-2 row-cols-lg-5">
        <div class="col mb-3">
          <Timeline
            title="Delivery Pending"
            :items="state.deliverPending?.timeline || []"
          >
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Delivery Pending
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      {{ state.deliverPending?.value || 0 }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>

        <div class="col mb-3">
          <Timeline
            title="Delivery In-progress"
            :items="state.deliverInProgress?.timeline || []"
          >
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Delivery In-progress
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      {{ state.deliverInProgress?.value || 0 }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>

        <div class="col mb-3">
          <Timeline title="Delivered" :items="state.delivered?.timeline || []">
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Delivered
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      {{ state.delivered?.value || 0 }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>

        <div class="col mb-3">
          <Timeline
            title="Delivery Cancelled"
            :items="state.deliverCancle?.timeline || []"
          >
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Delivery Cancelled
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      {{ state.deliverCancle?.value || 0 }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>

        <div class="col mb-3">
          <Timeline title="Roll-Over" :items="state.rollOver?.timeline || []">
            <template #trigger="{ openDrawer }">
              <div
                @click="openDrawer"
                class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                data-id="#oq-timeline"
              >
                <div class="card-body-1 row align-items-center">
                  <div class="col-7 pe-0">
                    <p
                      class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                    >
                      Roll-Over
                    </p>
                  </div>
                  <div class="col-5 ps-2 text-end">
                    <p class="card-header-text-2 fw-bold">
                      ${{ state.rollOver?.value || 0 }}
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </Timeline>
        </div>
      </div>

      <div class="card rounded-4 px-3 pt-3 mb-3">
        <div class="row">
          <div class="col-md-3">
            <p class="cc-header-title-1 mt-2">Track Deliveries</p>
          </div>
          <div class="col-md-9">
            <div class="disd-tabs-btns-holder">
              <ul class="nav nav-pills">
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link active"
                    id="disd-tab-2"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-2"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-2"
                    aria-selected="true"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M12.999 11.5C12.336 11.5 11.7001 11.2366 11.2313 10.7678C10.7624 10.2989 10.499 9.66304 10.499 9C10.499 8.33696 10.7624 7.70107 11.2313 7.23223C11.7001 6.76339 12.336 6.5 12.999 6.5C13.6621 6.5 14.2979 6.76339 14.7668 7.23223C15.2356 7.70107 15.499 8.33696 15.499 9C15.499 9.3283 15.4344 9.65339 15.3087 9.95671C15.1831 10.26 14.9989 10.5356 14.7668 10.7678C14.5346 10.9999 14.259 11.1841 13.9557 11.3097C13.6524 11.4353 13.3273 11.5 12.999 11.5ZM12.999 2C11.1425 2 9.36203 2.7375 8.04928 4.05025C6.73652 5.36301 5.99902 7.14348 5.99902 9C5.99902 14.25 12.999 22 12.999 22C12.999 22 19.999 14.25 19.999 9C19.999 7.14348 19.2615 5.36301 17.9488 4.05025C16.636 2.7375 14.8555 2 12.999 2Z"
                        fill="#1E1E1E"
                      />
                    </svg>
                    Live Status
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link"
                    id="disd-tab-3"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-3"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-3"
                    aria-selected="false"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M12.7207 21C10.4207 21 8.4167 20.2377 6.7087 18.713C5.0007 17.1883 4.02137 15.284 3.7707 13H5.8207C6.05404 14.7333 6.82504 16.1667 8.1337 17.3C9.44237 18.4333 10.9714 19 12.7207 19C14.6707 19 16.325 18.321 17.6837 16.963C19.0424 15.605 19.7214 13.9507 19.7207 12C19.72 10.0493 19.041 8.39533 17.6837 7.038C16.3264 5.68067 14.672 5.00133 12.7207 5C11.5707 5 10.4957 5.26667 9.4957 5.8C8.4957 6.33333 7.65404 7.06667 6.9707 8H9.7207V10H3.7207V4H5.7207V6.35C6.5707 5.28333 7.60837 4.45833 8.8337 3.875C10.059 3.29167 11.3547 3 12.7207 3C13.9707 3 15.1417 3.23767 16.2337 3.713C17.3257 4.18833 18.2757 4.82967 19.0837 5.637C19.8917 6.44433 20.5334 7.39433 21.0087 8.487C21.484 9.57967 21.7214 10.7507 21.7207 12C21.72 13.2493 21.4827 14.4203 21.0087 15.513C20.5347 16.6057 19.893 17.5557 19.0837 18.363C18.2744 19.1703 17.3244 19.812 16.2337 20.288C15.143 20.764 13.972 21.0013 12.7207 21ZM15.5207 16.2L11.7207 12.4V7H13.7207V11.6L16.9207 14.8L15.5207 16.2Z"
                        fill="#1E1E1E"
                      />
                    </svg>
                    Order History
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link"
                    id="disd-tab-4"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-4"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-4"
                    aria-selected="false"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M18.7207 3C19.5164 3 20.2794 3.31607 20.842 3.87868C21.4046 4.44129 21.7207 5.20435 21.7207 6V8.143C21.7207 8.477 21.7207 8.644 21.6437 8.766C21.6038 8.82944 21.5501 8.88309 21.4867 8.923C21.3647 9 21.1977 9 20.8637 9H15.7207M18.7207 3C17.9251 3 17.162 3.31607 16.5994 3.87868C16.0368 4.44129 15.7207 5.20435 15.7207 6V9M18.7207 3H7.7207C5.8347 3 4.8927 3 4.3067 3.586C3.7207 4.172 3.7207 5.114 3.7207 7V21L6.7207 20L9.7207 21L12.7207 20L15.7207 21V9"
                        stroke="#1E1E1E"
                        stroke-width="2"
                      />
                      <path
                        d="M7.7207 7H11.7207M8.7207 11H7.7207M7.7207 15H10.7207"
                        stroke="#1E1E1E"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                    Log Activity
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link"
                    id="disd-tab-5"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-5"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-5"
                    aria-selected="false"
                  >
                    <svg
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M2.7207 4.5H9.4777C9.87181 4.49995 10.2621 4.57756 10.6262 4.72838C10.9903 4.8792 11.3211 4.10029 11.5997 5.379L14.7207 8.5M5.7207 13.5H2.7207M9.2207 7.5L11.2207 9.5C11.352 9.63132 11.4562 9.78722 11.5273 9.9588C11.5983 10.1304 11.6349 10.3143 11.6349 10.5C11.6349 10.6857 11.5983 10.8696 11.5273 11.0412C11.4562 11.2128 11.352 11.3687 11.2207 11.5C11.0894 11.6313 10.9335 11.7355 10.7619 11.8066C10.5903 11.8776 10.4064 11.9142 10.2207 11.9142C10.035 11.9142 9.85109 11.8776 9.67951 11.8066C9.50793 11.7355 9.35203 11.6313 9.2207 11.5L7.7207 10C6.8607 10.86 5.4977 10.957 4.5237 10.227L4.2207 10"
                        stroke="#1E1E1E"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M5.7207 11V15.5C5.7207 17.386 5.7207 18.328 6.3067 18.914C6.8927 19.5 7.8347 19.5 9.7207 19.5H18.7207C20.6067 19.5 21.5487 19.5 22.1347 18.914C22.7207 18.328 22.7207 17.386 22.7207 15.5V12.5C22.7207 10.614 22.7207 9.672 22.1347 9.086C21.5487 8.5 20.6067 8.5 18.7207 8.5H10.2207"
                        stroke="#1E1E1E"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M15.9707 14C15.9707 14.4641 15.7863 14.9092 15.4581 15.2374C15.13 15.5656 14.6848 15.75 14.2207 15.75C13.7566 15.75 13.3115 15.5656 12.9833 15.2374C12.6551 14.9092 12.4707 14.4641 12.4707 14C12.4707 13.5359 12.6551 13.0908 12.9833 12.7626C13.3115 12.4344 13.7566 12.25 14.2207 12.25C14.6848 12.25 15.13 12.4344 15.4581 12.7626C15.7863 13.0908 15.9707 13.5359 15.9707 14Z"
                        stroke="#1E1E1E"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    Payroll History
                  </button>
                </li>
                <li class="nav-item" role="presentation">
                  <button
                    class="nav-link"
                    id="disd-tab-6"
                    data-bs-toggle="pill"
                    data-bs-target="#disd-tab-item-6"
                    type="button"
                    role="tab"
                    aria-controls="disd-tab-item-6"
                    aria-selected="false"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      class="me-1"
                    >
                      <path
                        d="M3 22V8H7V22H3ZM10 22V2H14V22H10ZM17 22V14H21V22H17Z"
                        fill="#1E1E1E"
                      />
                    </svg>
                    Performance
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="disd-tabs-holder">
          <div class="tab-content">
            <div
              class="tab-pane fade show active py-3"
              id="disd-tab-item-2"
              role="tabpanel"
              aria-labelledby="disd-tab-2"
              tabindex="0"
            >
              <!-- driver live status -->
              <orders-list
                @order-lists="getOrdersList"
                :showFilter="false"
                v-if="driver && start && end"
                :defaultQuery="`&driver=${$route.params.id}&createdAt[gte]=${start}&createdAt[lte]=${end}`"
                :start="start"
                :end="end"
                :originalStart="originalStart"
                :originalEnd="originalEnd"
                :driverId="$route.params.id"
              />
            </div>

            <div
              class="tab-pane fade py-3"
              id="disd-tab-item-4"
              role="tabpanel"
              aria-labelledby="disd-tab-4"
              tabindex="0"
            >
              <div class="row">
                <div class="col-md-6">
                  <div class="badge badge-green-1 d-block rounded-2 p-3">
                    <p class="text-1 fw-semibold text-green-1 mb-2">
                      Online Time
                    </p>
                    <p class="text-2 fw-bold text-green-1">
                      {{ state?.totoalOnline?.value || 0 }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="badge badge-orange-1 d-block rounded-2 p-3">
                    <p class="text-1 fw-semibold text-orange-1 mb-2">
                      Offline Time
                    </p>
                    <p class="text-2 fw-bold text-orange-1">
                      {{ state?.totoalOffline?.value || 0 }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="accordion cust-acc-1" id="activityAccordion">
                <div
                  class="accordion-item"
                  v-for="(item, index) in logActivitylist"
                  :key="index"
                >
                  <div class="accordion-header" :id="'pq-acc-head-' + index">
                    <button
                      class="accordion-button shadow-none"
                      :class="{ collapsed: index !== 0 }"
                      type=" button"
                      data-bs-toggle="collapse"
                      :data-bs-target="'#pq-acc-' + index"
                      :aria-expanded="index === 0 ? 'true' : 'false'"
                      :aria-controls="'pq-acc-' + index"
                    >
                      <div class="col-6">
                        <p class="pq-title-1">
                          {{ moment(item.date).format("DD MMM YYYY") }}
                        </p>
                      </div>
                      <div class="col-6 text-end">
                        <p class="pq-text-1 pe-4">{{ item.total || 0 }}</p>
                      </div>
                    </button>

                    <div
                      :id="'pq-acc-' + index"
                      class="accordion-collapse collapse"
                      :class="{ show: index === 0 }"
                    >
                      <div
                        v-for="(session, sIndex) in item.periods || []"
                        :key="sIndex"
                        class="border-bottom pb-2 mb-2"
                      >
                        <div class="accordion-body">
                          <div class="row mb-1">
                            <div class="col-9">
                              <p class="pq-title-2">
                                Online
                                {{ moment(session.start).format("hh:mm A") }}
                              </p>
                            </div>
                            <div class="col-3 text-end">
                              <p class="pq-text-2 pe-3">
                                {{ session.duration || 0 }}
                              </p>
                            </div>
                          </div>
                          <div class="row mb-1">
                            <div class="col-9">
                              <p class="pq-title-2">
                                Offline
                                {{
                                  session.end &&
                                  moment(session.end).format("hh:mm A")
                                }}
                              </p>
                            </div>
                            <div class="col-3 text-end">
                              <p class="pq-text-2 pe-3">
                                {{ session.offlineTime || 0 }}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="tab-pane fade py-3"
              id="disd-tab-item-5"
              role="tabpanel"
              aria-labelledby="disd-tab-5"
              tabindex="0"
            >
              <div v-for="(payment, index) in paymentAllList" :key="index">
                <div class="row">
                  <div class="col-md-10">
                    <p class="text-1 fw-medium">
                      {{ payment.customer?.totalHours || 0 }} hrs Payment - Paid
                      by {{ payment?.creator?.fullName || "Unknown" }} -
                      {{ moment(payment?.createdAt).format("DD-MMM-YYYY") }} at
                      {{ moment(payment?.createdAt).format("hh:mma") }}
                    </p>
                  </div>
                  <div class="col-md-2 text-end">
                    <p class="text-1 fw-bold">${{ payment.amount || 0 }}</p>
                  </div>
                </div>
                <hr v-if="index < paymentAllList.length - 1" />
              </div>
            </div>
            <div
              class="tab-pane fade py-3"
              id="disd-tab-item-6"
              role="tabpanel"
              aria-labelledby="disd-tab-6"
              tabindex="0"
            >
              <div id="ddperformance1" class="mt-3"></div>
            </div>
          </div>
        </div>
      </div>

      <Timeline2
        ref="timelineRef"
        :title="timelineTitle"
        :state="timelineState"
        :items="timelineItems"
      />
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { ref } from "vue";
import {
  calculateGrowth,
  filterByStatuse,
  inProgressStatuses,
  pendingStatuses,
  sumByKey,
  deliveredStatuses,
  cancelledStatuses,
  growthColor,
  fixed4Quantity,
  groupArrayByDate,
  formatWeight,
  productName,
} from "~/utils/utils";

export default {
  components: {
    NotifyDriver: () => import("~/components/NotifyDriver.vue"),
    ReusableAnalytics: () => import("~/components/ReusableAnalytics.vue"),
    Timeline2: () => import("~/components/Timeline2.vue"),
    UnSuspension: () => import("~/components/UnSuspension.vue"),
    Timeline: () => import("~/components/Timeline.vue"),
    LoadingCard: () => import("~/components/LoadingCard.vue"),
    Complaint: () => import("~/components/Complaint.vue"),
    PaySalary: () => import("~/components/PaySalary.vue"),
    Suspension: () => import("~/components/Suspension.vue"),
    DatePickerMap: () => import("~/components/DatePickerMap.vue"),
    ContactInfo: () => import("~/components/ContactInfo.vue"),
    GeneratePassword: () => import("~/components/GeneratePassword.vue"),
    ChatWithPerson: () => import("~/components/ChatWithPerson.vue"),
    OrdersList: () => import("~/components/OrdersList.vue"),
  },

  setup() {
    const timelineRef = ref(null);
    const timelineTitle = ref("");
    const timelineState = ref("");
    const timelineItems = ref([]);

    function openTimeline(title, stateValue, items) {
      timelineTitle.value = title || "";
      timelineState.value = `$${stateValue || 0}`;
      timelineItems.value = items || [];
      if (timelineRef.value?.openDrawer) {
        timelineRef.value.openDrawer();
      } else {
        console.warn("timelineRef or openDrawer method not found");
      }
    }

    return {
      timelineRef,
      timelineTitle,
      timelineState,
      timelineItems,
      openTimeline,
    };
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
      driver: null,
      date: null,
      start: null,
      end: null,
      originalStart: null,
      originalEnd: null,
      logActivitylist: [],
      paymentAllList: [],
      orderAllList: [],
      ddperformance1: null,
      customValue0: " (-) ",
      customValue1: " ($-) ",
      customValue2: " ($-) ",
      customValue3: " ($-) ",
      customValue4: " (-) ",
      customValue5: " (- Kg)  ",
      ddperformance1options: {
        series: [
          {
            name: "Deliveries",
            data: [],
          },
          {
            name: "Total Received",
            data: [],
          },
          {
            name: "Unpaid Collection",
            data: [],
          },
          {
            name: "Paid Collection",
            data: [],
          },
          {
            name: "Average Deliveries/Day",
            data: [],
          },
          {
            name: "Product Sold",
            data: [],
          },
        ],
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
          "#00B159",
          "#0066FF",
          "#FF9800",
          "#00FFB7",
          "#00D0FF",
          "#F44336",
        ],
        dataLabels: { enabled: false },
        stroke: { curve: "straight", width: 3, lineCap: "round" },
        markers: { size: 5 },
        xaxis: {
          categories: [],
        },
        yaxis: {
          labels: {
            formatter: function (val) {
              return val.toFixed(2);
            },
          },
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
            let customValues = [
              this.customValue0,
              this.customValue1,
              this.customValue2,
              this.customValue3,
              this.customValue4,
              this.customValue5,
            ];
            return `${seriesName} ${customValues[opts.seriesIndex] || ""}`;
          },
        },
        fill: {
          opacity: 1,
        },
      },
      orderDeliverdList: [],
      orderlist: [],
      deliveredOrderList: [],
      state: {
        totalDeliveries: {
          value: 0,
          growth: 0,
          timeline: [],
        },
        paidCollection: {
          value: 0,
          growth: 0,
          timeline: [],
        },
        unpaidCollection: {
          value: 0,
          growth: 0,
          timeline: [],
        },
        receivedAmount: {
          value: 0,
          growth: 0,
          timeline: [],
        },
        averageDeliveriesDay: {
          value: 0,
          growth: 0,
          timeline: [],
        },
        productSold: {
          value: 0,
          growth: 0,
          timeline: [],
        },
        deliverPending: {
          value: 0,
          timeline: [],
        },
        deliverInProgress: {
          value: 0,
          timeline: [],
        },
        delivered: {
          value: 0,
          timeline: [],
        },
        deliverCancle: {
          value: 0,
          timeline: [],
        },
        rollOver: {
          value: 0,
          timeline: [],
        },
        totoalOnline: {
          value: 0,
        },
        totoalOffline: {
          value: 0,
        },
      },
    };
  },

  created() {
    this.getData();
  },

  beforeUnmount() {
    if (this.ddperformance1) {
      this.ddperformance1.destroy();
    }
  },

  methods: {
    getGrowthColor(value) {
      return growthColor(value || 0);
    },

    moment: moment,

    afterUpdateDate(selectedDate) {
      if (!selectedDate || !selectedDate.end || !selectedDate.start) {
        console.error("Invalid date selection");
        return;
      }

      const end = new Date(selectedDate.end);
      const originalStart = new Date(selectedDate.start);

      this.originalStart = new Date(originalStart);
      this.originalEnd = new Date(end);

      const durationInMs = end - originalStart;
      const durationInDays = Math.ceil(durationInMs / (1000 * 60 * 60 * 24));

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

    getOrdersList({ order, history }) {
      if (!order || !history) {
        console.error("Invalid order data received");
        return;
      }

      const {
        current: currentOrders = [],
        all: allOrders = [],
        prev: previousOrders = [],
      } = order;

      const { current: currentHistory = [], online = 0, offline = 0 } = history;

      const isOrderDelivered = (order) => {
        return deliveredStatuses.includes(order.status);
      };

      this.orderlist = currentOrders;
      this.deliveredOrderList = currentOrders.filter(isOrderDelivered);

      this.orderDeliverdList = this.deliveredOrderList.map((item) => {
        return {
          ...item,
          productSold: item.orderQuantity || 0,
        };
      });

      const Deliveries =
        this.deliveredOrderList.filter(isOrderDelivered).length;
      const unpaidCollection = sumByKey("unpaidCollection", currentOrders);
      const receivedAmount = sumByKey("receivedAmount", currentOrders);
      const paidCollection = sumByKey("paidCollection", currentOrders);
      const startDate = new Date(this.originalStart || new Date());
      const endDate = new Date(this.originalEnd || new Date());
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);

      const dayDifference = Math.max(
        Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1,
        1
      );
      const avgDeliveriesPerDay = Deliveries / dayDifference;

      const updatedOrders = this.deliveredOrderList.map((item) => {
        const isDelivered = isOrderDelivered(item);
        return {
          ...item,
          paidCollection: item.paidCollection || 0,
          unpaidCollection: item.unpaidCollection || 0,
          receivedAmount: item.receivedAmount || 0,
          productSold: isDelivered ? item.orderQuantity || 0 : 0,
          totalDeliveries: isDelivered ? 1 : 0,
          AvgDeliveries: isDelivered / dayDifference,
        };
      });

      const productSold = sumByKey("orderQuantity", this.deliveredOrderList);
      const delivered = currentOrders.filter(isOrderDelivered).length;
      const pending = filterByStatuse(pendingStatuses, currentOrders).length;
      const inProgress = filterByStatuse(
        inProgressStatuses,
        currentOrders
      ).length;
      const cancle = filterByStatuse(cancelledStatuses, currentOrders).length;

      const rollOverOrders = currentOrders.filter(
        (order) => order.isSchedule || order.status?.includes("RESCHEDULED")
      );
      const rollOverAmount = rollOverOrders.reduce(
        (total, order) => total + (order.orderAmount || 0),
        0
      );

      const preOrderDeliverd = previousOrders.filter(isOrderDelivered);
      const preReceivedAmount = sumByKey("receivedAmount", previousOrders);
      const preDeliveries = preOrderDeliverd.filter(isOrderDelivered).length;
      const preUnpaidCollection = sumByKey("unpaidCollection", previousOrders);
      const prePaidCollection = sumByKey("paidCollection", previousOrders);
      const preProductSold = sumByKey("orderQuantity", preOrderDeliverd);
      const preAvgDeliveriesPerDay = preDeliveries / dayDifference;

      const deliveriesGrowth = calculateGrowth(Deliveries, preDeliveries);
      const unpaidCollectionGrowth = calculateGrowth(
        unpaidCollection,
        preUnpaidCollection
      );
      const receivedAmountGrowth = calculateGrowth(
        receivedAmount,
        preReceivedAmount
      );
      const paidCollectionGrowth = calculateGrowth(
        paidCollection,
        prePaidCollection
      );
      const ProductSoldGrowth = calculateGrowth(productSold, preProductSold);
      const avgDeliveriesPerDayGrowth = calculateGrowth(
        avgDeliveriesPerDay,
        preAvgDeliveriesPerDay
      );

      this.orderlist = allOrders.map((item) => {
        const isDelivered = isOrderDelivered(item);
        return {
          ...item,
          RecieveCollection: item.receivedAmount || 0,
          totalDeliveries: isDelivered ? 1 : 0,
          AvgDeliveries: isDelivered / dayDifference,
        };
      });

      const dateWiseToalOrdersDeliverd = groupArrayByDate(
        this.deliveredOrderList
      );
      const dateWiseDeliverd = groupArrayByDate(this.deliveredOrderList);
      const dateWiseRecievbleAmount = groupArrayByDate(this.deliveredOrderList);
      console.log(updatedOrders);
      const dateWiseUnpaidCollection = groupArrayByDate(
        updatedOrders.filter((item) => item.unpaidCollection > 0)
      );
      const dateWiseProductSold = groupArrayByDate(this.orderDeliverdList);
      const dateWisePaidCollection = groupArrayByDate(
        updatedOrders.filter((item) => console.log(item.paidCollection))
      );
      const dateWisePending = filterByStatuse(pendingStatuses, currentOrders);
      const dateWisePendingOrders = groupArrayByDate(dateWisePending);
      const dateWiseInProgress = filterByStatuse(
        inProgressStatuses,
        currentOrders
      );
      const dateWiseInProgressOrders = groupArrayByDate(dateWiseInProgress);
      const dateWiseCancle = filterByStatuse(cancelledStatuses, currentOrders);
      const dateWiseCancleOrders = groupArrayByDate(dateWiseCancle);
      const datewiseRollOver = groupArrayByDate(currentOrders);
      this.logActivitylist = currentHistory;

      this.state = {
        totoalOnline: {
          value: online,
        },
        totoalOffline: {
          value: offline,
        },
        totalDeliveries: {
          value: Deliveries,
          growth: deliveriesGrowth,
          timeline: dateWiseToalOrdersDeliverd.map((day) => ({
            first: day.date,
            second: `${day.orders.length} deliveries`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                productName(order.product) || "NA"
              } delivered to ${
                order.client?.fullName || "Unknown"
              } - at ${moment(order.createdAt).format("hh:mma")}`,
              second: `$${order.receivedAmount || 0}`,
            })),
          })),
        },
        paidCollection: {
          value: paidCollection.toFixed(2),
          growth: paidCollectionGrowth,
          timeline: dateWisePaidCollection.map((day) => ({
            first: day.date,
            second: `$${day.orders.reduce((sum, order) => {
              if (
                order.status?.toLowerCase().includes("collection") &&
                (order.orderQuantity || 0) > 0
              ) {
                return sum + (order.unpaidCollection || 0);
              }
              return sum + (order.orderAmount || 0);
            }, 0)}`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                order.client?.fullName || "Unknown"
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver?.fullName || "Unknown"
              } ${order.driver?.lastName || ""}`,
              second: `$${
                order.status?.toLowerCase().includes("collection") &&
                (order.orderQuantity || 0) > 0
                  ? order.unpaidCollection || 0
                  : order.orderAmount || 0
              }`,
            })),
          })),
        },
        unpaidCollection: {
          value: unpaidCollection,
          growth: unpaidCollectionGrowth,
          timeline: dateWiseToalOrdersDeliverd.map((day) => ({
            first: day.date,
            second: `$${day.orders.reduce(
              (sum, order) => sum + (order.unpaidCollection || 0),
              0
            )}`,
            details: day.orders.map((order) => ({
              first: `Payment pending for #${order.orderId} - ${
                order.client?.fullName || "Unknown"
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver?.fullName || "Unknown"
              } ${order.driver?.lastName || ""}`,
              second: `$${order.unpaidCollection || 0}`,
            })),
          })),
        },
        receivedAmount: {
          value: receivedAmount,
          growth: receivedAmountGrowth,
          timeline: dateWiseToalOrdersDeliverd.map((dateWiseOrder) => {
            return {
              first: dateWiseOrder.date,
              second: `$${dateWiseOrder.orders.reduce(
                (total, order) => total + (order.receivedAmount || 0),
                0
              )}`,
              details: dateWiseOrder.orders.map((order) => {
                return {
                  first: `Payment received for #${order.orderId} - ${
                    order.client?.fullName || "Unknown"
                  } - at ${moment(order.createdAt).format("hh:mma")} by ${
                    order.driver?.fullName || "Unknown"
                  } ${order.driver?.lastName || ""}`,
                  second: `$${order.receivedAmount || 0}`,
                };
              }),
            };
          }),
        },
        averageDeliveriesDay: {
          value: avgDeliveriesPerDay.toFixed(2),
          growth: avgDeliveriesPerDayGrowth,
          timeline: dateWiseDeliverd?.map((day) => ({
            first: day.date,
            second: `${(
              day.orders.reduce(
                (sum, order) => sum + (order.totalDeliveries || 0),
                0
              ) / dayDifference
            ).toFixed(2)}`,
            details: day.orders.map((order) => ({
              first: `${order.orderId}. Delivered by ${
                order.driver?.fullName || "Unknown"
              } ${order.driver?.lastName || ""}, at ${moment(
                order.createdAt
              ).format("hh:mma")}`,
              second: `${((order.totalDeliveries || 0) / dayDifference).toFixed(
                2
              )}`,
            })),
          })),
        },
        productSold: {
          value: formatWeight(productSold),
          growth: ProductSoldGrowth,
          timeline: dateWiseProductSold.map((dateWiseOrder) => {
            return {
              first: dateWiseOrder.date,
              second: `${formatWeight(
                dateWiseOrder.orders.reduce(
                  (total, order) => total + (order.productSold || 0),
                  0
                )
              )}`,
              details: dateWiseOrder.orders.map((order) => {
                return {
                  first: `#${order.orderId} - ${productName(
                    order.product
                  )} - at ${moment(order.createdAt).format("hh:mma")} by ${
                    order.driver?.fullName || "Unknown"
                  } ${order.driver?.lastName || ""}`,
                  second: `${formatWeight(order.orderQuantity || 0)}`,
                };
              }),
            };
          }),
        },
        delivered: {
          value: delivered,
          timeline: dateWiseDeliverd?.map((day) => ({
            first: day.date,
            second: `${day.orders.length} delivered`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                order.client?.fullName || "Unknown"
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver?.fullName || "Unknown"
              } ${order.driver?.lastName || ""}`,
              second: `$${order.receivedAmount || 0}`,
            })),
          })),
        },
        deliverPending: {
          value: pending,
          timeline: dateWisePendingOrders.map((day) => {
            return {
              first: day.date,
              second: `${day.orders.length} pending`,
              details: day.orders.map((order) => ({
                first: `#${order.orderId} - ${productName(
                  order.product
                )} - at ${moment(order.createdAt).format("hh:mma")} by ${
                  order.driver?.fullName || "Unknown"
                } ${order.driver?.lastName || ""}`,
                second: `${formatWeight(order.orderQuantity || 0)}`,
              })),
            };
          }),
        },
        deliverInProgress: {
          value: inProgress,
          timeline: dateWiseInProgressOrders.map((day) => ({
            first: day.date,
            second: `${day.orders.length} in progress`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                order.client?.fullName || "Unknown"
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver?.fullName || "Unknown"
              } ${order.driver?.lastName || ""}`,
              second: `$${order.receivedAmount || 0}`,
            })),
          })),
        },
        deliverCancle: {
          value: cancle,
          timeline: dateWiseCancleOrders.map((day) => ({
            first: day.date,
            second: `${day.orders.length} cancelled`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${
                order.client?.fullName || "Unknown"
              } - at ${moment(order.createdAt).format("hh:mma")} by ${
                order.driver?.fullName || "Unknown"
              } ${order.driver?.lastName || ""}`,
              second: `$${order.receivedAmount || 0}`,
            })),
          })),
        },
        rollOver: {
          value: rollOverAmount,
          timeline: datewiseRollOver.map((dateWiseOrder) => {
            const filteredOrders = dateWiseOrder.orders.filter(
              (order) => order.rollOver || order.status?.includes("RESCHEDULED")
            );
            return {
              first: dateWiseOrder.date,
              second: `$${filteredOrders.reduce(
                (total, order) => total + (order.orderAmount || 0),
                0
              )}`,
              details: filteredOrders.map((order) => {
                return {
                  first: `#${order.orderId} - ${productName(
                    order.product
                  )} - at ${moment(order.createdAt).format("hh:mma")}`,
                  second: `$${order.orderAmount || 0}`,
                };
              }),
            };
          }),
        },
      };

      function getDatesBetween(startDate, endDate) {
        const dates = [];
        let current = moment(startDate).startOf("day");
        const end = moment(endDate).endOf("day");

        while (current <= end) {
          dates.push(current.date());
          current.add(1, "days");
        }

        return dates;
      }

      function getChartSeriesData(dates, dataList, key) {
        const dataMap = {};

        dataList.forEach((entry) => {
          const dateKey = moment(entry.date, "DD MMM YYYY").date();
          let totalAmount = 0;

          entry.orders.forEach((order) => {
            totalAmount += order[key] || 0;
          });

          dataMap[dateKey] = (dataMap[dateKey] || 0) + totalAmount;
        });
        const chartData = dates.map((day) => dataMap[day] || 0);

        return chartData;
      }

      function getReceivableChartData(dates, dataList) {
        const dataMap = {};

        dataList.forEach((entry) => {
          const dateKey = moment(entry.date, "DD MMM YYYY").date();
          let totalAmount = 0;

          entry.orders.forEach((order) => {
            if (
              order.status?.toLowerCase().includes("collection") &&
              (order.orderQuantity || 0) > 0
            ) {
              totalAmount += order.unpaidCollection || 0;
            } else {
              totalAmount += order.orderAmount || 0;
            }
          });

          dataMap[dateKey] = (dataMap[dateKey] || 0) + totalAmount;
        });
        const chartData = dates.map((day) => dataMap[day] || 0);

        return chartData;
      }

      const categories = getDatesBetween(
        this.originalStart || new Date(),
        this.originalEnd || new Date()
      );

      const dateWiseReceivableChart = getReceivableChartData(
        categories,
        dateWiseRecievbleAmount
      );
      const dateWiseUnpaidCollectionChart = getChartSeriesData(
        categories,
        dateWiseUnpaidCollection,
        "unpaidCollection"
      );
      const dateWiseRecieveCollectionChart = getChartSeriesData(
        categories,
        dateWiseDeliverd,
        "receivedAmount"
      );
      const dateWiseProductChart = getChartSeriesData(
        categories,
        dateWiseProductSold,
        "productSold"
      );
      const dateWiseDelieveriesChart = getChartSeriesData(
        categories,
        dateWiseDeliverd,
        "totalDeliveries"
      );
      const dateWiseAvgDeliverDay = getChartSeriesData(
        categories,
        dateWiseDeliverd,
        "AvgDeliveries"
      );

      if (this.ddperformance1) {
        this.ddperformance1.destroy();
      }

      this.ddperformance1options.series = [
        {
          name: "Deliveries",
          data: dateWiseDelieveriesChart,
        },
        {
          name: "Total Received",
          data: dateWiseReceivableChart,
        },
        {
          name: "Unpaid Collection",
          data: dateWiseUnpaidCollectionChart,
        },
        {
          name: "Paid Collection",
          data: dateWiseRecieveCollectionChart,
        },
        {
          name: "Average Deliveries/Day",
          data: dateWiseAvgDeliverDay,
        },
        {
          name: "Product Sold",
          data: dateWiseProductChart,
        },
      ];

      this.customValue0 = ` (${Deliveries}) `;
      this.customValue1 = ` ($${receivedAmount}) `;
      this.customValue2 = ` ($${unpaidCollection}) `;
      this.customValue3 = ` ($${paidCollection}) `;
      this.customValue4 = ` (${fixed4Quantity(avgDeliveriesPerDay)}) `;
      this.customValue5 = ` (${productSold})Kg`;

      this.ddperformance1options.xaxis.categories = categories;
      this.ddperformance1 = new ApexCharts(
        document.querySelector("#ddperformance1"),
        this.ddperformance1options
      );
      this.ddperformance1.render();
    },

    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/driver/${this.$route.params.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data?.status) {
            this.driver = response.data.data?.doc || null;
            this.orderAllList = response?.data?.data?.orderDocs || [];
            this.paymentAllList = response?.data?.data?.PaymentDoc || [];
          } else {
            this.$root.Notification.error(
              response.data?.message || "Failed to load driver data"
            );
          }
        })
        .catch((e) => {
          this.loading = false;
          this.$root.Notification.error(
            e?.response?.data?.message || "Network error occurred"
          );
        });
    },
  },
};
</script>
