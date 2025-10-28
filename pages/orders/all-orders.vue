<template>
  <div class="row">
    <div class="row gx-3 align-items-center">
      <div class="col-3 mb-3">
        <div class="form-group h-100">
          <DatePickerMap :defaultItem="2" @update="afterUpdateDate" />
        </div>
      </div>
      <div class="col-9 mb-3 text-end">
        <create-order @update="afterCreateNewOrder" />
      </div>
    </div>
    <div class="row gx-3">
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3" style="height: 100%">
          <div class="d-flex justify-content-between align-items-center">
            <p class="card-header-text-1 text-blue-1 mb-2">Pending Delivery</p>
            <p
              :class="`card-header-text-2 ${getGrowthColor(
                state?.pending?.growth
              )}`"
            >
              {{ state.pending.growth }}%
            </p>
          </div>
          <p class="mt-2 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> Pending </span>
            <router-link
              :to="`/orders/pending-orders`"
              class="text-decoration-none fw-bold text-decoration text-black cursor-pointer"
            >
              {{ state.pending?.value || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> Delay </span>
            <router-link
              :to="`/orders/pending-orders`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.pending.delay || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> Collection </span>
            <router-link
              :to="`/orders/pending-orders`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.pending.collection || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> Reschedule </span>
            <router-link
              :to="`/orders/rescheduling-requests`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.pending.reschedule || 0 }}
            </router-link>
          </p>
          <!-- <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black">
              Requests
            </span>
            <router-link
              :to="`/orders/rescheduling-requests`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.pending.rescheduleRequests || 0 }}
            </router-link>
          </p> -->
          <!-- <div class="card-body-1 row">
            <div class="col-6">
              <router-link
                to="/orders/pending-orders"
                class="text-link-1 black--text text-decoration-none fw-semibold text-decoration text-black cursor-pointer"
              >
                View Products
              </router-link>
            </div>
            <div class="col-6 text-end">
              <OrderAnalytics
                id="ao-pending"
                title="Pending"
                :data="this.pending"
                :headers="['Order Id', 'Pending At', '	Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'updatedAt',
                  thirdKey: 'orderAmount',
                }"
              />
            </div>
          </div> -->
        </div>
      </div>
      <div class="col-3 mb-3">
        <div
          class="card d-flex justify-content-between flex-column rounded-4 p-3"
          style="height: 100%"
        >
          <div class="d-flex justify-content-between align-items-center">
            <p class="card-header-text-1 text-orange-1 mb-2">
              In-progress Delivery
            </p>
            <p
              :class="`card-header-text-2 ${getGrowthColor(
                state?.inProgress?.growth
              )}`"
            >
              {{ state.inProgress.growth }}%
            </p>
          </div>
          <div>
            <p class="mt-2 d-flex justify-content-between my-1">
              <span class="card-header-text-1 text-black"> In-Progress </span>
              <router-link
                :to="`/orders/in-progress-orders`"
                class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
              >
                {{ state.inProgress?.value || 0 }}
              </router-link>
            </p>
            <p class="mt-0 d-flex justify-content-between my-1">
              <span class="card-header-text-1 text-black"> Delay </span>
              <router-link
                :to="`/orders/in-progress-orders`"
                class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
              >
                {{ state.inProgress.delay || 0 }}
              </router-link>
            </p>
            <p class="mt-0 d-flex justify-content-between my-1">
              <span class="card-header-text-1 text-black"> Collection </span>
              <router-link
                :to="`/orders/in-progress-orders`"
                class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
              >
                {{ state.inProgress.collection || 0 }}
              </router-link>
            </p>
            <p class="mt-0 d-flex justify-content-between my-1">
              <span class="card-header-text-1 text-black"> Reschedule </span>
              <router-link
                :to="`/orders/in-progress-orders`"
                class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
              >
                {{ state.inProgress.reschedule || 0 }}
              </router-link>
            </p>
          </div>

          <div class="card-body-1 row" style="margin-top: 1.8rem !important">
            <!-- <div class="col-6">
              <router-link
                to="/orders/in-progress-orders"
                class="text-link-1 black--text text-decoration-none fw-semibold text-decoration text-black cursor-pointer"
              >
                View Products
              </router-link>
            </div>
            <div class="col-6 text-end">
              <OrderAnalytics
                id="ao-pending"
                title="In Progress Delivery"
                :data="this.inProgress"
                :headers="['Order Id', 'In Progress At', '	Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'updatedAt',
                  thirdKey: 'orderAmount',
                }"
              />
            </div> -->
          </div>
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3" style="height: 100%">
          <div class="d-flex justify-content-between align-items-center">
            <p class="card-header-text-1 text-green-1 mb-2">Delivered</p>
            <p
              :class="`card-header-text-2 ${getGrowthColor(
                state?.delivered?.growth
              )}`"
            >
              {{ state.delivered.growth }}%
            </p>
          </div>
          <p class="mt-2 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> On Time </span>
            <router-link
              :to="`/orders/delivered-orders`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.delivered.onTime || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> Delay </span>
            <router-link
              :to="`/orders/delivered-orders`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.delivered.delay || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> Collection </span>
            <router-link
              :to="`/orders/delivered-orders`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.delivered.collection || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> Reschedule </span>
            <router-link
              :to="`/orders/delivered-orders`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.delivered.reschedule || 0 }}
            </router-link>
          </p>
          <!-- <div class="card-body-1 row" style="margin-top: 1.8rem !important">
            <div class="col-6">
              <router-link
                to="/orders/delivered-orders"
                class="text-link-1 black--text text-decoration-none fw-semibold text-decoration text-black cursor-pointer"
              >
                View Products
              </router-link>
            </div>
            <div class="col-6 text-end">
              <OrderAnalytics
                id="ao-pending"
                title="Delivered"
                :data="delivered"
                :headers="['Order Id', 'Delivered At', 'Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'deliveredAt',
                  thirdKey: 'receivedAmount',
                }"
              />
            </div>
          </div> -->
        </div>
      </div>
      <div class="col-3 mb-3">
        <div class="card rounded-4 p-3" style="height: 100%">
          <div class="d-flex justify-content-between align-items-center">
            <p class="card-header-text-1 text-red-1 mb-2">Cancelled Delivery</p>
            <p
              :class="`card-header-text-2 ${getGrowthColor(
                state?.cancle?.growth
              )}`"
            >
              {{ state.cancle.growth }}%
            </p>
          </div>
          <p class="mt-2 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> By Client </span>
            <router-link
              :to="`/orders/cancelled-orders`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.cancle.client || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> By Driver </span>
            <router-link
              :to="`/orders/cancelled-orders`"
              class="text-decoration-none text-black fw-bold text-decoration cursor-pointer"
            >
              {{ state.cancle.driver || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> By Dispatcher </span>
            <router-link
              :to="`/orders/cancelled-orders`"
              class="text-decoration-none fw-bold text-black text-decoration cursor-pointer"
            >
              {{ state.cancle.dispatcher || 0 }}
            </router-link>
          </p>
          <p class="mt-0 d-flex justify-content-between my-1">
            <span class="card-header-text-1 text-black"> By System </span>
            <router-link
              :to="`/orders/cancelled-orders`"
              class="text-decoration-none fw-bold text-black text-decoration cursor-pointer"
            >
              {{ state.cancle.system || 0 }}
            </router-link>
          </p>
          <!-- <div class="card-body-1 row" style="margin-top: 1.8rem !important">
            <div class="col-6">
              <router-link
                to="/orders/cancelled-orders"
                class="text-link-1 black--text text-decoration-none fw-semibold text-decoration text-black cursor-pointer"
              >
                View Products
              </router-link>
            </div>
            <div class="col-6 text-end">
              <OrderAnalytics
                id="ao-pending"
                title="Cancelled"
                :data="this.cancelled"
                :headers="['Order Id', 'Cancelled At', 'Amount']"
                :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'updatedAt',
                  thirdKey: 'orderAmount',
                }"
              />
            </div>
          </div> -->
        </div>
      </div>
      <div class="col-2 mb-3">
        <Timeline title="Quantity" :items="state.orderQuantity?.timeline || []">
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              style="height: 6.1rem"
              class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-1 fw-medium text-dark text-decoration-underline"
                  >
                    Sold <br />
                    Quantity
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    {{ state.orderQuantity?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
      </div>
      <!-- <div class="col-2 mb-3">
        <Timeline title="Amount" :items="state.orderAmount?.timeline || []">
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              style="height: 6.1rem"
              class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-1 fw-medium text-dark text-decoration-underline"
                  >
                    Amount
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    ${{ state.orderAmount?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
      </div> -->
      <div class="col-2 mb-3">
        <Timeline
          title="Received Amount"
          :items="state.receivedAmount?.timeline || []"
        >
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              style="height: 6.1rem"
              class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-1 fw-medium text-dark text-decoration-underline"
                  >
                    Received <br />
                    Amount
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    ${{ state.receivedAmount?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
      </div>
      <div class="col-2 mb-3">
        <Timeline
          title="Unpaid Collection"
          :items="state.collectionAmount?.timeline || []"
        >
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              style="height: 6.1rem"
              class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-1 fw-medium text-dark text-decoration-underline"
                  >
                    Unpaid Collection
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    ${{ state.collectionAmount?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
      </div>
      <div class="col-2 mb-3">
        <Timeline
          title="Paid Collection"
          :items="state.paidCollectionAmount?.timeline || []"
        >
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              style="height: 6.1rem"
              class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-1 fw-medium text-dark text-decoration-underline"
                  >
                    Paid Collection
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    ${{ state.paidCollectionAmount?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
      </div>
      <div class="col-2 mb-3">
        <div
          style="height: 6.1rem"
          class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
          data-id="#oq-timeline"
        >
          <div class="card-body-1 row align-items-center">
            <div class="col-7 pe-0">
              <p
                class="card-header-text-1 fw-medium text-dark text-decoration-underline"
              >
                Cancelled
              </p>
            </div>
            <div class="col-5 ps-2 text-end">
              <p class="card-header-text-2 fw-bold">
                {{ state.cancle?.total }}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-2 mb-3">
        <Timeline
          title="Rescheduled"
          :items="state.rollOverAmount?.timeline || []"
        >
          <template #trigger="{ openDrawer }">
            <div
              @click="openDrawer"
              style="height: 6.1rem"
              class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline"
            >
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p
                    class="card-header-text-1 fw-medium text-dark text-decoration-underline"
                  >
                    Rescheduled
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    {{ state.rollOverAmount?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Timeline>
      </div>
      <!-- <div class="col-2 mb-3">
        <AllComplaints title="Notes" :items="state.complaints?.timeline || []">
          <template #trigger="{ openDrawer }">
            <div @click="openDrawer" class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
              data-id="#oq-timeline">
              <div class="card-body-1 row align-items-center">
                <div class="col-7 pe-0">
                  <p class="card-header-text-1 fw-medium text-dark text-decoration-underline">
                    Notes
                  </p>
                </div>
                <div class="col-5 ps-2 text-end">
                  <p class="card-header-text-2 fw-bold">
                    {{ state.complaints?.value }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </AllComplaints>
      </div> -->
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-9">
              <v-text-field
                type="text"
                prefix="🔍"
                placeholder="Search..."
                id="to-search"
                outlined
                hide-details
                dense
                class="rounded-lg"
                v-model="search"
              />
            </div>
            <div class="cc-header-1-col col-3">
              <all-order-status-selector @update="afterSelectOrderStatus" />
            </div>
          </div>
          <div class="table-responsive">
            <v-data-table
              :custom-sort="customSort"
              :headers="headers"
              ref="dataTable"
              multi-sort
              :page.sync="page"
              hide-default-footer
              :items="list"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
              :items-per-page="10"
              :mobile-breakpoint="0"
              class="elevation-0"
              :search="search"
              :loading="loading"
              item-key="_id"
              @page-count="pageCount = $event"
            >
              <template #[`item.status`]="{ item }" class="">
                <span
                  :class="{
                    'badge badge-red-1': item.status.includes('CANCELLED'),
                    'badge badge-yellow-1': item.status.includes('PROGRESS'),
                    'badge badge-green-1': item.status.includes('DELIVERED'),
                    'badge badge-purple-1':
                      item.status.includes('RESCHEDULE_REQUEST'),
                    'badge badge-blue-1': item.status.includes('PENDING'),
                    'badge badge-cyan-1': item.status.includes('RESCHEDULED'),
                  }"
                >
                  {{ item.status.replaceAll("_", " ") }}
                </span>
              </template>
              <template #[`item.ETADelay`]="{ item }">
                <span
                  v-if="
                    item.ETADelay &&
                    (item.status.includes('DELIVERED') ||
                      item.status.includes('PROGRESS'))
                  "
                >
                  {{
                    item.ETADelay > 0
                      ? `${calculateLateTime(item.ETADelay)}`
                      : "On time"
                  }}
                </span>
                <span
                  v-else-if="
                    item.status.includes('PENDING') ||
                    item.status === 'RESCHEDULED'
                  "
                >
                  {{ formatDelay(item) }}</span
                >
                <span v-else>-</span>
              </template>
              <template #[`item.expectedDeliveryTime`]="{ item }">
                <span v-if="item.expectedDeliveryTime">{{
                  formatTime(item.expectedDeliveryTime)
                }}</span>
                <span v-else>-</span>
              </template>
              <template #[`item.product`]="{ item }">
                <div>
                  {{ item.product?.map((p) => p.name).join(", ") }}
                  <br />
                  {{ formatWeight(item.orderQuantity) }}
                </div>
              </template>
              <template #[`item.createdAt`]="{ item }">
                {{ formatTime(item.createdAt, "MM/DD/YYYY") }}<br />
                {{ formatTime(item.createdAt, "hh:mm A") }}
              </template>

              <template #[`item.updatedAt`]="{ item }">
                {{ formatTime(item.updatedAt, "MM/DD/YYYY") }} <br />
                {{ formatTime(item.updatedAt, "hh:mm A") }}
              </template>

              <template #[`item.orderQuantity`]="{ item }">
                {{ formatWeight(item.orderQuantity) }}
              </template>
              <template #[`item.orderId`]="{ item }">
                <div class="d-flex align-center justify-center pa-1">
                  <nuxt-link
                    :to="`/orders/details/${item._id}`"
                    class="order-id-text-1 text-decoration-underline d-block"
                    >#{{ item.orderId }}</nuxt-link
                  >
                  <blocked-history
                    v-if="item.driver && item.driver?.blocked"
                    :items="item.driver.blockHistory"
                  />
                </div>
              </template>
              <template #[`item.customer`]="{ item }">
                <div>
                  <nuxt-link
                    :to="`/clients/details/${item?.client?._id}`"
                    class="text-black fw-medium text-decoration-underline mb-1 d-block text-center opacity-75"
                    >{{ item?.client?.fullName }}</nuxt-link
                  >
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <span
                        class="d-inline-block text-truncate"
                        style="max-width: 100px"
                        v-bind="attrs"
                        v-on="on"
                      >
                        {{ item?.client?.address }}
                      </span>
                    </template>
                    <span> Address :{{ item?.client?.address }} </span>
                  </v-tooltip>
                </div>
              </template>
              <template #[`item.action`]="{ item }">
                <div class="mb-2">
                  <div class="d-flex align-center ga-8">
                    <nuxt-link
                      :to="'/orders/details/' + item._id"
                      class="list-action-1 mx-1 black--text"
                      title="View"
                    >
                      <i class="fas fa-eye"></i>
                    </nuxt-link>
                    <delete-order
                      :id="item._id"
                      :reloadRequired="false"
                      @update="getData"
                      class="ml-2"
                    />
                    <chat-with-person
                      v-if="item.driver"
                      :orderId="item._id"
                      showingStyle="icon"
                      :name="item.driver.fullName"
                      class="ml-2"
                    />
                    <complaint
                      v-if="item.hasComplaint"
                      showingStyle="icon"
                      :data="item"
                      :defaultQuery="`?order=${item._id}`"
                    />
                  </div>
                </div>
              </template>
            </v-data-table>
          </div>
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
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  calculateGrowth,
  cancelledStatuses,
  deliveredStatuses,
  filterByStatuse,
  formatWeight,
  productName,
  groupArrayByDate,
  growthColor,
  inProgressStatuses,
  pendingStatuses,
  sumByKey,
  formatTime,
  getPriority,
  calculateLateTime,
  formatDelay,
} from "~/utils/utils";
import { EOrderStatus } from "~/utils/tyeps";
import moment from "moment";
export default {
  components: {
    AllComplaints: () => import("~/components/AllComplaints.vue"),
  },
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Orders / All Orders");
  },
  data() {
    return {
      formatWeight,
      formatTime,
      formatDelay,
      calculateLateTime,
      loading: false,
      sortBy: ["updatedAt"],
      sortDesc: [true],
      list: [],
      allList: [],
      page: 1,
      limit: 500,
      pageCount: 0,
      date: undefined,
      orderStatusQuery: "",
      search: "",
      state: {
        delivered: {
          onTime: 0,
          value: 0,
          delay: 0,
          collection: 0,
          reschedule: 0,
          growth: "",
        },
        pending: {
          value: 0,
          delay: 0,
          collection: 0,
          // rescheduleRequests: 0,
          reschedule: 0,
          growth: "",
        },
        inProgress: {
          value: 0,
          delay: 0,
          collection: 0,
          reschedule: 0,
          growth: "",
        },
        cancle: {
          client: 0,
          driver: 0,
          dispatcher: 0,
          system: 0,
          growth: "",
          total: 0,
        },
        orderAmount: {
          value: 0,
          timeline: [],
        },
        orderQuantity: {
          value: 0,
          timeline: [],
        },
        rollOverAmount: {
          value: 0,
          timeline: [],
        },
        complaints: {
          value: 0,
          timeline: [],
        },
        receivedAmount: {
          value: 0,
          timeline: [],
        },
        collectionAmount: {
          value: 0,
          timeline: [],
        },
        paidCollectionAmount: {
          value: 0,
          timeline: [],
        },
      },
      headers: [
        {
          text: "No",
          value: "orderId",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Product",
          value: "product",
          align: "center",
          sortable: true,
          class: " subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Order Date",
          value: "createdAt",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Update Date",
          value: "updatedAt",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        // {
        //   text: "Creator",
        //   value: "creator",
        //   align: "center",
        //   sortable: true,
        //   class: "text-no-wrap subtitle-1 px-0",
        //   groupable: true,
        //   filterable: true,
        //   cellClass: ["text-no-wrap px-1"],
        // },
        {
          text: "Client",
          value: "customer",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Driver",
          value: "driver.fullName",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Price",
          value: "orderAmount",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Received",
          value: "paidCollection",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Unpaid",
          value: "unpaidCollection",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "ETA",
          value: "expectedDeliveryTime",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Status",
          value: "status",
          sortable: true,
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 mx-0 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-0"],
        },
        {
          text: "Late by",
          value: "ETADelay",
          sortable: true,
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Action",
          value: "action",
          sortable: true,
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
      ],
    };
  },
  computed: {
    delivered() {
      return this.allList.filter((order) =>
        deliveredStatuses.includes(order.status)
      );
    },
    pending() {
      return this.allList.filter(
        (order) =>
          pendingStatuses.includes(order.status) ||
          order.status === "RESCHEDULED"
      );
    },
    rescheduleRequests() {
      return this.allList.filter(
        (order) =>
          pendingStatuses.includes(order.status) ||
          order.status === "RESCHEDULE_REQUEST"
      );
    },
    inProgress() {
      return this.allList.filter((order) =>
        inProgressStatuses.includes(order.status)
      );
    },
    cancelled() {
      return this.allList.filter((order) =>
        cancelledStatuses.includes(order.status)
      );
    },
  },
  methods: {
    customSort(items, sortBy, sortDesc) {
      return items.slice().sort((a, b) => {
        for (let i = 0; i < sortBy.length; i++) {
          const key = sortBy[i];
          const sortDirection = sortDesc[i] ? -1 : 1;

          const valA = this.getSortableValue(a, key);
          const valB = this.getSortableValue(b, key);

          if (valA < valB) return -1 * sortDirection;
          if (valA > valB) return 1 * sortDirection;
          // if equal, continue to next key
        }
        return 0; // if all keys are equal
      });
    },
    getSortableValue(item, key) {
      switch (key) {
        case "orderId":
          return item.orderId ?? "";
        case "product":
          return item.product?.map((p) => p.name).join(", ") ?? "";
        case "createdAt":
          return new Date(item.createdAt).getTime(); // numeric timestamp for consistency
        case "creator":
          return item.creator?.fullName ?? "";
        case "customer":
          return item.client?.fullName ?? "";
        case "driver.fullName":
        case "driver": // if your column uses `driver` as value
          return item.driver?.fullName ?? "";
        case "orderAmount":
          return item.orderAmount ?? 0;
        case "paidCollection":
          return item.paidCollection ?? 0;
        case "unpaidCollection":
          return item.unpaidCollection ?? 0;
        case "status":
          return item.status ?? "";
        default:
          return item[key] ?? ""; // fallback for flat fields
      }
    },
    afterCreateNewOrder() {
      this.getData();
    },
    getGrowthColor(value) {
      return growthColor(value);
    },
    afterSelectOrderStatus(newVal) {
      if (newVal === "") {
        this.orderStatusQuery = "";
      } else this.orderStatusQuery = `&status=${newVal}`;
      this.getData();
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
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order?page=${this.page}&limit=${this.limit}&deleted=false${this.orderStatusQuery}&createdAt[gte]=${this.start}&createdAt[lte]=${this.end}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.allList = response.data.data;
            // Filter to show only orders within original selected range
            const originalStart = new Date(this.originalStart);
            const originalEnd = new Date(this.originalEnd);
            originalStart.setHours(0, 0, 0, 0);
            originalEnd.setHours(23, 59, 59, 999);
            this.list = this.allList
              .filter((order) => {
                const conditionDate =
                  order.status === "RESCHEDULED" ||
                  order.status === "RESCHEDULE_REQUEST"
                    ? new Date(order.deliveryDate)
                    : order.status.includes("DELIVERED")
                    ? new Date(order.deliveredAt)
                    : new Date(order.createdAt);
                return (
                  conditionDate >= originalStart && conditionDate <= originalEnd
                );
              })
              .sort((a, b) => {
                return getPriority(a.status) - getPriority(b.status);
              });
            // Filter data for the previous same-sized range
            const previousStart = new Date(originalStart);
            const daysDiff = Math.ceil(
              (originalEnd.getTime() - originalStart.getTime()) /
                (1000 * 60 * 60 * 24)
            );
            previousStart.setDate(originalStart.getDate() - daysDiff);

            const previousEnd = new Date(originalStart);
            previousEnd.setDate(originalStart.getDate() - 1);

            previousStart.setHours(0, 0, 0, 0);
            previousEnd.setHours(23, 59, 59, 999);

            const previousPeriodOrders = this.allList.filter((order) => {
              const conditionDate =
                order.status === "RESCHEDULED" ||
                order.status === "RESCHEDULE_REQUEST"
                  ? new Date(order.deliveryDate)
                  : order.status.includes("DELIVERED")
                  ? new Date(order.deliveredAt)
                  : new Date(order.createdAt);
              return (
                conditionDate >= previousStart && conditionDate <= previousEnd
              );
            });

            // for order quantity
            const orderQuanity = sumByKey("orderQuantity", this.list);
            // for order amount
            const orderAmount = sumByKey("orderAmount", this.list);
            const dateWiseOrders = groupArrayByDate(this.list);

            // for received amount and unpaid collection
            const deliveredOrderWithoutCollectionOrders = this.list.filter(
              (order) => order.status.includes("DELIVERED")
            );

            const dateWiseReceivedAmountOrders = groupArrayByDate(
              deliveredOrderWithoutCollectionOrders.filter(
                (order) => order.receivedAmount > 0
              )
            );

            const dateWiseUnpaidCollectionOrders = groupArrayByDate(
              deliveredOrderWithoutCollectionOrders.filter(
                (order) => order.unpaidCollection > 0
              )
            );
            const dateWisePaidCollectionOrders = groupArrayByDate(
              deliveredOrderWithoutCollectionOrders.filter(
                (order) => order.paidCollection > 0
              )
            );

            let rollOverDateWiseOrders = groupArrayByDate(this.list)
              .map(({ date, orders }) => {
                const rollOverOrders = orders.filter(
                  (order) => order.isScheduled
                );
                if (rollOverOrders.length > 0) {
                  return { date, orders: rollOverOrders };
                }
                return null;
              })
              .filter(Boolean);

            let complaintOrders = this.list.filter(
              (order) => order.hasComplaint
            );

            // --- Stats ---
            const deliveredList = filterByStatuse(deliveredStatuses, this.list);

            const pendingList = filterByStatuse(pendingStatuses, this.list);
            const inProgressList = filterByStatuse(
              inProgressStatuses,
              this.list
            );
            const cancleList = filterByStatuse(cancelledStatuses, this.list);
            const deliveredPrevious = filterByStatuse(
              deliveredStatuses,
              previousPeriodOrders
            ).length;
            const pendingPrevious = filterByStatuse(
              pendingStatuses,
              previousPeriodOrders
            ).length;
            const inProgressPrevious = filterByStatuse(
              inProgressStatuses,
              previousPeriodOrders
            ).length;
            const cancelledPrevious = filterByStatuse(
              cancelledStatuses,
              previousPeriodOrders
            ).length;

            const deliveredGrowth = calculateGrowth(
              deliveredList.length,
              deliveredPrevious
            );
            const pendingGrowth = calculateGrowth(
              pendingList.length,
              pendingPrevious
            );
            const inProgressGrowth = calculateGrowth(
              inProgressList.length,
              inProgressPrevious
            );
            const cancelledGrowth = calculateGrowth(
              cancleList.length,
              cancelledPrevious
            );

            const rollOverOrders = this.list.filter(
              (order) => order.isScheduled
            );

            const rollOverAmount = rollOverOrders.length;

            this.state = {
              delivered: {
                onTime: filterByStatuse(
                  [EOrderStatus.DELIVERED_ON_TIME],
                  deliveredList
                ).length,
                delay: filterByStatuse(
                  [EOrderStatus.DELIVERED_DELAYED],
                  deliveredList
                ).length,
                collection: filterByStatuse(
                  [EOrderStatus.DELIVERED_COLLECTION],
                  deliveredList
                ).length,
                reschedule: filterByStatuse(
                  [EOrderStatus.DELIVERED_RESCHEDULED],
                  deliveredList
                ).length,
                growth: deliveredGrowth,
              },
              pending: {
                value: filterByStatuse(
                  [EOrderStatus.PENDING_ORDER],
                  pendingList
                ).length,
                delay: filterByStatuse(
                  [EOrderStatus.PENDING_DELAY],
                  pendingList
                ).length,
                collection: filterByStatuse(
                  [EOrderStatus.PENDING_COLLECTION],
                  pendingList
                ).length,
                reschedule: filterByStatuse(
                  [EOrderStatus.RESCHEDULED, EOrderStatus.RESCHEDULE_REQUEST],
                  pendingList
                ).length,
                // rescheduleRequests: filterByStatuse(
                //   [EOrderStatus.RESCHEDULE_REQUEST],
                //   this.list
                // ).length,
                growth: pendingGrowth,
              },
              inProgress: {
                value: filterByStatuse(
                  [EOrderStatus.ORDER_IN_PROGRESS],
                  inProgressList
                ).length,
                delay: filterByStatuse(
                  [EOrderStatus.IN_PROGRESS_DELAY],
                  inProgressList
                ).length,
                collection: filterByStatuse(
                  [EOrderStatus.IN_PROGRESS_COLLECTION],
                  inProgressList
                ).length,
                rollOver: filterByStatuse(
                  [EOrderStatus.IN_PROGRESS_ROLL_OVER],
                  inProgressList
                ).length,
                growth: inProgressGrowth,
              },
              cancle: {
                client: filterByStatuse(
                  [EOrderStatus.CANCELLED_BY_CLIENT],
                  cancleList
                ).length,
                driver: filterByStatuse(
                  [EOrderStatus.CANCELLED_BY_DRIVER],
                  cancleList
                ).length,
                dispatcher: filterByStatuse(
                  [EOrderStatus.CANCELLED_BY_DISPATCHER],
                  cancleList
                ).length,
                system: filterByStatuse(
                  [EOrderStatus.CANCELLED_BY_SYSTEM],
                  cancleList
                ).length,
                total: cancleList.length,
                growth: cancelledGrowth,
              },

              orderQuantity: {
                value: formatWeight(orderQuanity),
                timeline: dateWiseOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date,
                    second: `${formatWeight(
                      dateWiseOrder.orders.reduce(
                        (total, order) => total + order.orderQuantity,
                        0
                      )
                    )}`,
                    details: dateWiseOrder.orders.map((order) => {
                      return {
                        first: `#${order.orderId} - ${productName(
                          order.product
                        )} - at ${moment(order.createdAt).format("hh:mma")}`,
                        second: `${formatWeight(order.orderQuantity)}`,
                      };
                    }),
                  };
                }),
              },
              orderAmount: {
                value: orderAmount,
                timeline: dateWiseOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date,
                    second: `$${dateWiseOrder.orders.reduce(
                      (total, order) => total + order.orderAmount,
                      0
                    )}`,
                    details: dateWiseOrder.orders.map((order) => {
                      return {
                        first: `#${order.orderId} - ${
                          order.client.fullName
                        } - at ${moment(order.createdAt).format("hh:mma")} by ${
                          order.driver.fullName
                        } ${order.driver.lastName}`,
                        second: `$${order.orderAmount}`,
                      };
                    }),
                  };
                }),
              },
              receivedAmount: {
                value: sumByKey(
                  "receivedAmount",
                  deliveredOrderWithoutCollectionOrders
                ),
                timeline: dateWiseReceivedAmountOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date,
                    second: `$${dateWiseOrder.orders.reduce(
                      (sum, order) => sum + (order.receivedAmount || 0),
                      0
                    )}`,
                    details: dateWiseOrder.orders.map((order) => {
                      let message1 = "";
                      let extraOrPendingAmount1 = 0;
                      let message2 = "";
                      let extraOrPendingAmount2 = 0;
                      if (order.receivedAmount > order.orderAmount) {
                        const extraAmount =
                          order.receivedAmount -
                          (order.orderAmount + order.paidCollection);
                        if (order.paidCollection) {
                          message1 = "Extra Collection";
                          extraOrPendingAmount1 = order.paidCollection; // leftover extra for this order
                        }
                        if (extraAmount > 0) {
                          message2 = "Pending Collection Received";
                          extraOrPendingAmount2 = extraAmount;
                        }
                      }
                      return {
                        first: `#${order.orderId} - ${
                          order.client.fullName
                        } - at ${moment(order.updatedAt).format("hh:mma")} by ${
                          order.driver.fullName
                        } ${order.driver.lastName}`,
                        second: `$${
                          order.receivedAmount > order.orderAmount
                            ? order.orderAmount
                            : order.receivedAmount || 0
                        }`,
                        ...(message1 &&
                          extraOrPendingAmount1 && {
                            third: `${message1} on ${moment(
                              order.updatedAt
                            ).format("hh:mma")}`,
                            fourth: `$${extraOrPendingAmount1}`,
                          }),
                        ...(message2 &&
                          extraOrPendingAmount2 && {
                            fifth: `${message2} on ${moment(
                              order.updatedAt
                            ).format("hh:mma")}`,
                            sixth: `$${extraOrPendingAmount2}`,
                          }),
                      };
                    }),
                  };
                }),
              },
              collectionAmount: {
                value: sumByKey(
                  "unpaidCollection",
                  deliveredOrderWithoutCollectionOrders
                ),
                timeline: dateWiseUnpaidCollectionOrders.map(
                  (dateWiseOrder) => {
                    return {
                      first: dateWiseOrder.date,
                      second: `$${dateWiseOrder.orders.reduce(
                        (total, order) => total + order.unpaidCollection,
                        0
                      )}`,
                      details: dateWiseOrder.orders.map((order) => {
                        return {
                          first: `#${order.orderId} - ${
                            order.client.fullName
                          } - at ${moment(order.createdAt).format(
                            "hh:mma"
                          )} by ${order.driver.fullName}`,
                          second: `$${order.unpaidCollection}`,
                        };
                      }),
                    };
                  }
                ),
              },
              paidCollectionAmount: {
                value: sumByKey(
                  "paidCollection",
                  deliveredOrderWithoutCollectionOrders
                ),
                timeline: dateWisePaidCollectionOrders.map((dateWiseOrder) => {
                  return {
                    first: dateWiseOrder.date,
                    second: `$${dateWiseOrder.orders.reduce(
                      (total, order) => total + order.paidCollection,
                      0
                    )}`,
                    details: dateWiseOrder.orders.map((order) => {
                      return {
                        first: `#${order.orderId} - ${
                          order.client.fullName
                        } - at ${moment(order.createdAt).format("hh:mma")} by ${
                          order.driver.fullName
                        }`,
                        second: `$${order.paidCollection}`,
                      };
                    }),
                  };
                }),
              },
              rollOverAmount: {
                value: rollOverAmount,
                timeline: rollOverDateWiseOrders.map((dateWiseOrder) => {
                  dateWiseOrder.orders = dateWiseOrder.orders.filter(
                    (order) => order.isScheduled
                  );
                  return {
                    first: dateWiseOrder.date,
                    second: `${formatWeight(
                      dateWiseOrder.orders.reduce(
                        (total, order) => total + order.orderQuantity,
                        0
                      )
                    )}`,
                    details: dateWiseOrder.orders.map((order) => {
                      return {
                        first: `#${order.orderId} - ${productName(
                          order.product
                        )} - at ${moment(order.createdAt).format("hh:mma")}`,
                        second: `${formatWeight(order.orderQuantity)}`,
                      };
                    }),
                  };
                }),
              },
              complaints: {
                value: complaintOrders.length,
                timeline: complaintOrders.map((order) => {
                  return {
                    first: order.complaint.complaintByText,
                    second: order.complaint.createdAt,
                    description: order.complaint.description,
                  };
                }),
              },
            };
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

<style scoped>
/* Optional: Add pointer cursor to rows */
.v-data-table tbody tr {
  cursor: pointer;
}

/* Styles for clickable order numbers */
.cursor-pointer {
  cursor: pointer;
  transition: all 0.2s ease;
}

.text-decoration {
  text-decoration: underline !important;
}

/* Table responsive styles to prevent horizontal scrolling */
.table-responsive {
  overflow-x: auto;
  max-width: 100%;
}

.table-responsive .v-data-table {
  min-width: 100%;
}

/* Ensure table cells don't wrap unnecessarily */
.v-data-table th,
.v-data-table td {
  white-space: nowrap;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center !important;
}

/* Center table headers */
.v-data-table th {
  text-align: center !important;
  justify-content: center !important;
}

/* Center table cells */
.v-data-table td {
  text-align: center !important;
  justify-content: center !important;
}
</style>
