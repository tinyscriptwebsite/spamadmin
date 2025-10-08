<template>
  <div>
    <loading-card v-if="loading" />
    <div v-else-if="data">
      <div class="row gx-3 align-items-center">
        <div class="col-5 mb-2 d-inline-flex align-items-center">
          <a
            @click="$router.go(-1)"
            class="text-decoration-none me-3 text-dark opacity-75 title-1"
            ><i class="fas fa-long-arrow-left"></i
          ></a>
          <div class="od-driver-card">
            <div class="od-driver-card-dp-holder">
              <img
                v-if="data?.client && data?.avatar"
                :src="`http://api.spamadmin.cloud/files/${data?.avatar}`"
                alt="Client Name"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
              <img
                v-else
                src="/images/user-placeholder.webp"
                alt="Client Name"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
            </div>
            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-status-1 line-height-1">Customer</p>
              <p class="od-driver-card-name">
                {{ data?.fullName }}
              </p>
              <p class="od-driver-card-status-1 line-height-1">
                Added by {{ data?.creator?.fullName || "-" }} on
                {{
                  data.createdAt
                    ? new Date(data.createdAt).toISOString().split("T")[0]
                    : "-"
                }}
              </p>
            </div>
          </div>
        </div>
        <div class="col-7 mb-2 text-end d-inline-flex justify-content-end">
          <complaint
            v-if="data"
            :defaultQuery="`?people=${data?._id}`"
            showingStyle="showWithText"
          />
          <!-- <a
            class="btn-blue-1 me-1 d-inline-block white--text"
            @click="showAverage = !showAverage"
          >
            <img
              src="/images/orders-icon-1.webp"
              alt="order"
              width="16"
              height="18"
              class="mw-100 h-auto me-1"
            />
            {{ showAverage ? "Hide" : "View" }} Average Orders</a
          > -->
          <delete-client
            :id="data?._id"
            :showAsBtn="true"
            @update="updateListIsRequired"
          />
          <div class="mt-1">
            <datepicker-component @update="afterUpdateDate" />
          </div>
        </div>
      </div>
      <div class="row gx-3">
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer od-analytics-opener"
            data-id="#od-orders"
          >
            <p class="card-header-text-1 text-dark mb-1">Total Orders</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">{{ state.totalOrders.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.totalOrders.growth
                  )}`"
                >
                  {{ state.totalOrders.growth }}%
                </p>
              </div>
              <ReusableInventoryAnalytics
                title="Orders"
                :data="list"
                calcKey="orderCount"
                :headers="['Order Id', 'Quantity', '	Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'orderQuantity',
                  thirdKey: 'orderAmount',
                }"
              />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer od-analytics-opener"
            data-id="#od-spending"
          >
            <p class="card-header-text-1 text-dark mb-1">Total Spending</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.totalSpending.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.totalSpending.growth
                  )}`"
                >
                  {{ state.totalSpending.growth }}%
                </p>
              </div>
              <ReusableInventoryAnalytics
                title="Spending"
                :data="list"
                calcKey="totalSpending"
                :headers="['Product Name', 'Date & Time', '	Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'totalSpending',
                }"
              />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer od-analytics-opener"
            data-id="#od-qty"
          >
            <p class="card-header-text-1 text-dark mb-1">Total Quantity</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">
                  {{ formatWeight(state.totalQuantity.value) }}
                </p>
              </div>
              <div class="col-lg-4 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.totalQuantity.growth
                  )}`"
                >
                  {{ state.totalQuantity.growth }}%
                </p>
              </div>
              <ReusableInventoryAnalytics
                title="Quantity"
                :data="list"
                calcKey="orderQuantity"
                :headers="['Product Name', 'Date & Time', '	Quantity']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderQuantity',
                }"
              />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer od-analytics-opener"
            data-id="#od-collection"
          >
            <p class="card-header-text-1 text-dark mb-1">Unpaid Collection</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.unpaidCollection.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.unpaidCollection.growth
                  )}`"
                >
                  {{ state.unpaidCollection.growth }}%
                </p>
              </div>
              <ReusableInventoryAnalytics
                title="Unpaid Collections"
                :data="list"
                calcKey="unpaidCollection"
                :headers="['Product Name', 'Date & Time', '	Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderAmount',
                }"
              />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer od-analytics-opener"
            data-id="#pc-collection"
          >
            <p class="card-header-text-1 text-dark mb-1">Paid Collection</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.paidCollection.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.paidCollection.growth
                  )}`"
                >
                  {{ state.paidCollection.growth }}%
                </p>
              </div>
              <ReusableInventoryAnalytics
                title="Paid Collections"
                :data="list"
                calcKey="paidCollection"
                :headers="['Product Name', 'Date & Time', '	Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderAmount',
                }"
              />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer od-analytics-opener"
            data-id="#cancelled-order-slider"
          >
            <p class="card-header-text-1 text-dark mb-1">Cancelled Orders</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">{{ state.cancelOrders.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p
                  :class="`card-header-text-2 ${getGrowthColor(
                    state.cancelOrders.growth
                  )}`"
                >
                  {{ state.cancelOrders.growth }}%
                </p>
              </div>
              <ReusableAnalytics
                title="Cancelled Orders"
                :data="list"
                calcKey="cancelledCount"
              />
            </div>
          </div>
        </div>

        <!-- Timeline Cards for Order Status -->
        <!-- <div class="col-12 mb-3">
          <div class="row gx-3 row-cols-lg-6">
            <div class="col mb-3">
              <Timeline
                title="Orders Pending"
                :items="state.ordersPending?.timeline"
              >
                <template #trigger="{ openDrawer }">
                  <div
                    @click="
                      openTimeline(
                        'Orders Pending',
                        state.ordersPending.value,
                        state.ordersPending.timeline
                      )
                    "
                    class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                    data-id="#oq-timeline"
                  >
                    <div class="card-body-1 row align-items-center">
                      <div class="col-7 pe-0">
                        <p
                          class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                        >
                          Orders Pending
                        </p>
                      </div>
                      <div class="col-5 ps-2 text-end">
                        <p class="card-header-text-2 fw-bold">
                          {{ state.ordersPending?.value }}
                        </p>
                      </div>
                    </div>
                  </div>
                </template>
              </Timeline>
            </div>

            <div class="col mb-3">
              <Timeline
                title="Orders In-progress"
                :items="state.ordersInProgress?.timeline"
              >
                <template #trigger="{ openDrawer }">
                  <div
                    @click="
                      openTimeline(
                        'Orders In-progress',
                        state.ordersInProgress.value,
                        state.ordersInProgress.timeline
                      )
                    "
                    class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                    data-id="#oq-timeline"
                  >
                    <div class="card-body-1 row align-items-center">
                      <div class="col-7 pe-0">
                        <p
                          class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                        >
                          Orders In-progress
                        </p>
                      </div>
                      <div class="col-5 ps-2 text-end">
                        <p class="card-header-text-2 fw-bold">
                          {{ state.ordersInProgress?.value }}
                        </p>
                      </div>
                    </div>
                  </div>
                </template>
              </Timeline>
            </div>

            <div class="col mb-3">
              <Timeline
                title="Orders Delivered"
                :items="state.ordersDelivered?.timeline"
              >
                <template #trigger="{ openDrawer }">
                  <div
                    @click="
                      openTimeline(
                        'Orders Delivered',
                        state.ordersDelivered.value,
                        state.ordersDelivered.timeline
                      )
                    "
                    class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                    data-id="#oq-timeline"
                  >
                    <div class="card-body-1 row align-items-center">
                      <div class="col-7 pe-0">
                        <p
                          class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                        >
                          Orders Delivered
                        </p>
                      </div>
                      <div class="col-5 ps-2 text-end">
                        <p class="card-header-text-2 fw-bold">
                          {{ state.ordersDelivered?.value }}
                        </p>
                      </div>
                    </div>
                  </div>
                </template>
              </Timeline>
            </div>

            <div class="col mb-3">
              <Timeline
                title="Orders Cancelled"
                :items="state.ordersCancelled?.timeline"
              >
                <template #trigger="{ openDrawer }">
                  <div
                    @click="
                      openTimeline(
                        'Orders Cancelled',
                        state.ordersCancelled.value,
                        state.ordersCancelled.timeline
                      )
                    "
                    class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                    data-id="#oq-timeline"
                  >
                    <div class="card-body-1 row align-items-center">
                      <div class="col-7 pe-0">
                        <p
                          class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                        >
                          Orders Cancelled
                        </p>
                      </div>
                      <div class="col-5 ps-2 text-end">
                        <p class="card-header-text-2 fw-bold">
                          {{ state.ordersCancelled?.value }}
                        </p>
                      </div>
                    </div>
                  </div>
                </template>
              </Timeline>
            </div>

            <div class="col mb-3">
              <Timeline
                title="Unpaid Collections"
                :items="state.unpaidCollection?.timeline"
              >
                <template #trigger="{ openDrawer }">
                  <div
                    @click="
                      openTimeline(
                        'Unpaid Collections',
                        state.unpaidCollection.value,
                        state.unpaidCollection.timeline
                      )
                    "
                    class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                    data-id="#oq-timeline"
                  >
                    <div class="card-body-1 row align-items-center">
                      <div class="col-7 pe-0">
                        <p
                          class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                        >
                          Unpaid Collections
                        </p>
                      </div>
                      <div class="col-5 ps-2 text-end">
                        <p class="card-header-text-2 fw-bold">
                          ${{ state.unpaidCollection?.value }}
                        </p>
                      </div>
                    </div>
                  </div>
                </template>
              </Timeline>
            </div>

            <div class="col mb-3">
              <Timeline
                title="Average Order Value"
                :items="state.averageOrderValue?.timeline"
              >
                <template #trigger="{ openDrawer }">
                  <div
                    @click="
                      openTimeline(
                        'Average Order Value',
                        state.averageOrderValue.value,
                        state.averageOrderValue.timeline
                      )
                    "
                    class="card rounded-4 p-4 cursor-pointer ao-analytics-opener"
                    data-id="#oq-timeline"
                  >
                    <div class="card-body-1 row align-items-center">
                      <div class="col-7 pe-0">
                        <p
                          class="card-header-text-2 fw-semibold text-dark text-decoration-underline"
                        >
                          Avg Order Value
                        </p>
                      </div>
                      <div class="col-5 ps-2 text-end">
                        <p class="card-header-text-2 fw-bold">
                          ${{ state.averageOrderValue?.value }}
                        </p>
                      </div>
                    </div>
                  </div>
                </template>
              </Timeline>
            </div>
          </div>
        </div> -->

        <div class="col-12 mb-3">
          <div class="card d-flex rounded-4 p-3">
            <nuxt-link
              v-if="data"
              :to="`/clients/edit/${data?._id}`"
              class="text-blue-1"
              title="Edit Client"
              ><i class="fas fa-pencil"></i
            ></nuxt-link>
            <div class="row">
              <div class="col-md-3">
                <p class="text-1 opacity-50 mb-1">Full Name</p>
                <p class="text-2">{{ data?.fullName || "-" }}</p>
              </div>
              <div class="col-md-3">
                <p class="text-1 opacity-50 mb-1">Phone Number</p>
                <p class="text-2">{{ data?.phone || "-" }}</p>
              </div>
              <div class="col-md-6">
                <p class="text-1 opacity-50 mb-1">Address</p>
                <p class="text-2">{{ data?.address || "-" }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Tabbed Interface -->
        <div class="col-12 mb-3">
          <div class="card rounded-4 px-3 pt-3 mb-3">
            <div class="row">
              <div class="col-md-3">
                <p class="cc-header-title-1 mt-2">Client Analytics</p>
              </div>
              <div class="col-md-9">
                <div class="disd-tabs-btns-holder">
                  <ul class="nav nav-pills">
                    <li class="nav-item" role="presentation">
                      <button
                        class="nav-link active"
                        id="client-tab-1"
                        data-bs-toggle="pill"
                        data-bs-target="#client-tab-item-1"
                        type="button"
                        role="tab"
                        aria-controls="client-tab-item-1"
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
                        Order History
                      </button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button
                        class="nav-link"
                        id="client-tab-2"
                        data-bs-toggle="pill"
                        data-bs-target="#client-tab-item-2"
                        type="button"
                        role="tab"
                        aria-controls="client-tab-item-2"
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
                        Payment History
                      </button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button
                        class="nav-link"
                        id="client-tab-3"
                        data-bs-toggle="pill"
                        data-bs-target="#client-tab-item-3"
                        type="button"
                        role="tab"
                        aria-controls="client-tab-item-3"
                        aria-selected="false"
                      >
                        <img
                          src="/images/orders-icon-1.webp"
                          alt="order"
                          width="16"
                          height="18"
                          class="mw-100 h-auto me-1"
                        />
                        Average Orders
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
                  id="client-tab-item-1"
                  role="tabpanel"
                  aria-labelledby="client-tab-1"
                  tabindex="0"
                >
                  <!-- Order History -->
                  <orders-list
                    :client="data"
                    @order-lists="getOrdersList"
                    v-if="data && this.start && this.end"
                    :defaultQuery="`&client=${data?._id}&createdAt[gte]=${start}&createdAt[lte]=${end}`"
                    :start="start"
                    :end="end"
                    :originalStart="originalStart"
                    :originalEnd="originalEnd"
                  />
                </div>

                <div
                  class="tab-pane fade py-3"
                  id="client-tab-item-2"
                  role="tabpanel"
                  aria-labelledby="client-tab-2"
                  tabindex="0"
                >
                  <!-- Payment History -->
                  <div v-for="(payment, index) in paymentHistory" :key="index">
                    <div class="row">
                      <div class="col-md-10">
                        <p class="text-1 fw-medium">
                          Order #{{ payment.orderId }} -
                          {{ payment.productName }} -
                          {{ moment(payment?.createdAt).format("DD-MMM-YYYY") }}
                          at
                          {{ moment(payment?.createdAt).format("hh:mma") }}
                        </p>
                      </div>
                      <div class="col-md-2 text-end">
                        <p
                          class="text-1 fw-bold"
                          :class="
                            payment.status === 'paid'
                              ? 'text-green-1'
                              : 'text-red-1'
                          "
                        >
                          ${{ payment.amount }} ({{ payment.status }})
                        </p>
                      </div>
                    </div>
                    <hr />
                  </div>
                </div>

                <!-- <div
                  class="tab-pane fade py-3"
                  id="client-tab-item-3"
                  role="tabpanel"
                  aria-labelledby="client-tab-3"
                  tabindex="0"
                >
                   Performance Chart 
                  <div id="clientPerformance" class="mt-3"></div>
                </div> -->
                <div
                  class="tab-pane fade py-3"
                  id="client-tab-item-3"
                  role="tabpanel"
                  aria-labelledby="client-tab-3"
                  tabindex="0"
                >
                  <average-orders :defaultQuery="`&client=${data?._id}`" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <v-scale-transition hide-on-leave>
          <average-orders
            v-if="showAverage"
            :defaultQuery="`&client=${data?._id}`"
          />
        </v-scale-transition>

        <v-divider />
        <div class="col-12">
          <p class="text-center mt-3 line-height-1">
            <small>Copyright @ 2025 SpamFolder</small>
          </p>
        </div>
      </div>
    </div>

    <!-- Timeline Modal -->
    <Timeline2
      ref="timelineRef"
      :title="timelineTitle"
      :state="timelineState"
      :items="timelineItems"
    />
  </div>
</template>

<script>
import {
  calculateGrowth,
  deliveredStatuses,
  filterByStatuse,
  formatWeight,
  growthColor,
  sumByKey,
  pendingStatuses,
  inProgressStatuses,
  cancelledStatuses,
  groupArrayByDate,
  productName,
} from "~/utils/utils";
import moment from "moment";

export default {
  layout: "dashboard",
  components: {
    Timeline: () => import("~/components/Timeline.vue"),
    Timeline2: () => import("~/components/Timeline2.vue"),
  },
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Clients / Client Details");
  },
  data() {
    return {
      loading: false,
      formatWeight,
      moment,
      data: null,
      search: "",
      list: [],
      showAverage: false,
      start: null,
      end: null,
      originalStart: null,
      originalEnd: null,
      paymentHistory: [],
      timelineRef: null,
      timelineTitle: "",
      timelineState: "",
      timelineItems: [],
      state: {
        totalOrders: {
          value: 0,
          growth: "",
        },
        totalSpending: {
          value: 0,
          growth: "",
        },
        totalQuantity: {
          value: 0,
          growth: "",
        },
        unpaidCollection: {
          value: 0,
          growth: "",
        },
        paidCollection: {
          value: 0,
          growth: "",
        },
        cancelOrders: {
          value: 0,
          growth: "",
        },
        ordersPending: {
          value: 0,
          timeline: [],
        },
        ordersInProgress: {
          value: 0,
          timeline: [],
        },
        ordersDelivered: {
          value: 0,
          timeline: [],
        },
        ordersCancelled: {
          value: 0,
          timeline: [],
        },
        averageOrderValue: {
          value: 0,
          timeline: [],
        },
      },
    };
  },
  created() {
    this.loadData();
  },
  methods: {
    getGrowthColor(value) {
      return growthColor(value);
    },
    openTimeline(title, stateValue, items) {
      this.timelineTitle = title;
      this.timelineState = `$${stateValue}`;
      this.timelineItems = items;
      if (this.$refs.timelineRef?.openDrawer) {
        this.$refs.timelineRef.openDrawer();
      }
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
    },
    afterReorder() {
      this.loadData();
    },
    getOrdersList(orders) {
      const { current, prev, all } = orders.order;

      const isOrderDelivered = (order) => {
        return (
          deliveredStatuses.includes(order.status) ||
          (order.status.toLowerCase().includes("collection") &&
            (order.orderQuantity || 0) > 0)
        );
      };

      this.list = all?.map((item) => {
        const isCancelled = item?.status?.includes("CANCELLED");
        const productName = Array.isArray(item?.product)
          ? item.product.map((value) => value.name).join(", ")
          : item?.product?.name || "N/A";

        return {
          ...item,
          name: productName,
          cancelledCount: isCancelled ? 1 : 0,
          orderCount: 1,
          totalSpending:
            (item.paidCollection || 0) + (item.unpaidCollection || 0),
          unpaidCollection: item.unpaidCollection || 0,
        };
      });

      const Receivable = current.filter(isOrderDelivered);
      const prevReceivable = prev.filter(isOrderDelivered);

      const totalOrders = current?.length || 0;
      const totalQuantity = sumByKey("orderQuantity", Receivable) || 0;
      const unpaidCollection = sumByKey("unpaidCollection", current) || 0;
      const paidCollection = sumByKey("paidCollection", Receivable) || 0;
      const totalSpending = unpaidCollection + paidCollection;
      const cancelOrders =
        current?.filter((order) => order?.status?.includes("CANCELLED"))
          ?.length || 0;

      const pendingOrders = filterByStatuse(pendingStatuses, current);
      const inProgressOrders = filterByStatuse(inProgressStatuses, current);
      const deliveredOrders = current.filter(isOrderDelivered);
      const cancelledOrders = filterByStatuse(cancelledStatuses, current);

      const averageOrderValue =
        totalOrders > 0 ? totalSpending / totalOrders : 0;

      const dateWisePending = groupArrayByDate(pendingOrders);
      const dateWiseInProgress = groupArrayByDate(inProgressOrders);
      const dateWiseDelivered = groupArrayByDate(deliveredOrders);
      const dateWiseCancelled = groupArrayByDate(cancelledOrders);
      const dateWiseAllOrders = groupArrayByDate(current);

      // Previous period calculations (using same logic as current)
      const preTotalOrders = prev?.length || 0;
      const preUnpaidCollection = sumByKey("unpaidCollection", prev) || 0;
      const prePaidCollection = sumByKey("paidCollection", prevReceivable) || 0;
      const preTotalSpending = preUnpaidCollection + prePaidCollection;
      const preTotalQuantity = sumByKey("orderQuantity", prevReceivable) || 0;
      const preCancelOrders =
        prev?.filter((order) => order?.status?.includes("CANCELLED"))?.length ||
        0;

      // Calculate growth percentages
      const totalOrdersGrowth = calculateGrowth(totalOrders, preTotalOrders);
      const totalSpendingGrowth = calculateGrowth(
        totalSpending,
        preTotalSpending
      );
      const totalQuantityGrowth = calculateGrowth(
        totalQuantity,
        preTotalQuantity
      );
      const unpaidCollectionGrowth = calculateGrowth(
        unpaidCollection,
        preUnpaidCollection
      );
      const paidCollectionGrowth = calculateGrowth(
        paidCollection,
        prePaidCollection
      );
      const cancelOrdersGrowth = calculateGrowth(cancelOrders, preCancelOrders);

      // Update state
      this.state = {
        totalOrders: {
          value: totalOrders,
          growth: totalOrdersGrowth,
        },
        totalSpending: {
          value: totalSpending,
          growth: totalSpendingGrowth,
        },
        totalQuantity: {
          value: totalQuantity,
          growth: totalQuantityGrowth,
        },
        unpaidCollection: {
          value: unpaidCollection,
          growth: unpaidCollectionGrowth,
          timeline: dateWiseAllOrders.map((day) => ({
            first: day.date,
            second: `$${day.orders.reduce(
              (sum, order) => sum + (order.unpaidCollection || 0),
              0
            )}`,
            details: day.orders.map((order) => ({
              first: `Payment pending for #${order.orderId} - ${productName(
                order.product
              )} - at ${moment(order.createdAt).format("hh:mma")}`,
              second: `$${order.unpaidCollection || 0}`,
            })),
          })),
        },
        paidCollection: {
          value: paidCollection,
          growth: paidCollectionGrowth,
        },
        cancelOrders: {
          value: cancelOrders,
          growth: cancelOrdersGrowth,
        },
        ordersPending: {
          value: pendingOrders.length,
          timeline: dateWisePending.map((day) => ({
            first: day.date,
            second: `${day.orders.length} pending`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${productName(
                order.product
              )} - at ${moment(order.createdAt).format("hh:mma")}`,
              second: `$${order.orderAmount || 0}`,
            })),
          })),
        },
        ordersInProgress: {
          value: inProgressOrders.length,
          timeline: dateWiseInProgress.map((day) => ({
            first: day.date,
            second: `${day.orders.length} in progress`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${productName(
                order.product
              )} - at ${moment(order.createdAt).format("hh:mma")}`,
              second: `$${order.orderAmount || 0}`,
            })),
          })),
        },
        ordersDelivered: {
          value: deliveredOrders.length,
          timeline: dateWiseDelivered.map((day) => ({
            first: day.date,
            second: `${day.orders.length} delivered`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${productName(
                order.product
              )} - at ${moment(order.createdAt).format("hh:mma")}`,
              second: `$${order.orderAmount || 0}`,
            })),
          })),
        },
        ordersCancelled: {
          value: cancelledOrders.length,
          timeline: dateWiseCancelled.map((day) => ({
            first: day.date,
            second: `${day.orders.length} cancelled`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${productName(
                order.product
              )} - at ${moment(order.createdAt).format("hh:mma")}`,
              second: `$${order.orderAmount || 0}`,
            })),
          })),
        },
        averageOrderValue: {
          value: averageOrderValue.toFixed(2),
          timeline: dateWiseDelivered.map((day) => ({
            first: day.date,
            second: `$${(
              day.orders.reduce(
                (sum, order) => sum + (order.orderAmount || 0),
                0
              ) / day.orders.length
            ).toFixed(2)}`,
            details: day.orders.map((order) => ({
              first: `#${order.orderId} - ${productName(
                order.product
              )} - at ${moment(order.createdAt).format("hh:mma")}`,
              second: `$${order.orderAmount || 0}`,
            })),
          })),
        },
      };

      // Generate payment history
      this.paymentHistory = all
        ?.map((order) => ({
          orderId: order.orderId,
          productName: productName(order.product),
          amount: (order.paidCollection || 0) + (order.unpaidCollection || 0),
          status: order.paidCollection > 0 ? "paid" : "unpaid",
          createdAt: order.createdAt,
        }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      // Initialize performance chart
      this.$nextTick(() => {
        this.initializePerformanceChart();
      });
    },
    initializePerformanceChart() {
      if (typeof ApexCharts !== "undefined" && this.list.length > 0) {
        const chartOptions = {
          series: [
            {
              name: "Total Orders",
              data: this.list.map(
                (_, index) => Math.floor(Math.random() * 50) + 10
              ),
            },
            {
              name: "Total Spending",
              data: this.list.map(
                (_, index) => Math.floor(Math.random() * 1000) + 100
              ),
            },
          ],
          chart: {
            type: "line",
            height: 350,
            toolbar: { show: false },
          },
          colors: ["#00B159", "#0066FF"],
          xaxis: {
            categories: this.list.map((_, index) => `Day ${index + 1}`),
          },
          yaxis: [
            {
              title: { text: "Orders" },
            },
            {
              opposite: true,
              title: { text: "Spending ($)" },
            },
          ],
        };

        const chart = new ApexCharts(
          document.querySelector("#clientPerformance"),
          chartOptions
        );
        chart.render();
      }
    },
    afterCancelOrder() {
      this.loadData();
    },
    updateListIsRequired() {
      this.loadData();
    },
    loadData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.$route.params.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.data = response.data.data;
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
