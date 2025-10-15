<template>
  <div class="!w-full">
    <a
      v-if="!useSingleDrawer"
      @click="drawer = true"
      class="order-id-text-1 di-opener text-decoration-none"
      >#{{ text }}</a
    >
    <v-navigation-drawer
      overlay-color="blue"
      :hide-overlay="false"
      v-model="drawer"
      fixed
      right
      width="600"
      app
    >
      <loading-card v-if="loading && !driver" />
      <div v-else-if="driver" class="pa-4">
        <div class="di-header mb-3 justify-content-start">
          <p
            v-if="data"
            title="View All Orders"
            class="di-title-1 blue--text line-height-1"
          >
            #{{ data?.orderId }}
          </p>
          <nuxt-link
            v-if="data"
            :to="'/orders/details/' + data?._id"
            title="View Order Details"
            class="map-pop-link-1 ms-2 line-height-1 blue--text"
            ><i class="fa-solid fa-up-right-from-square"></i
          ></nuxt-link>

          <a
            v-if="data"
            @click="refreshData"
            title="Refresh Data"
            class="blue--text ms-4"
          >
            <i class="fas fa-sync-alt" :class="{ 'fa-spin': loading }"></i>
          </a>

          <a
            @click="drawer = false"
            title="Close"
            class="di-closer ms-auto me-0 blue--text"
            ><i class="fas fa-times"></i
          ></a>
        </div>
        <div class="di-card-1 mb-3">
          <!-- Driver info section -->
          <div
            class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2"
          >
            <!-- Left side - Driver details -->
            <div class="d-flex align-items-center gap-3">
              <!-- profile -->
              <div class="d-flex align-items-center gap-2">
                <div class="di-dr-dp-holder flex-shrink-0 mb-2">
                  <img
                    v-if="driver?.avatar"
                    :src="`http://api.spamadmin.cloud/files/${driver?.avatar}`"
                    :alt="driver?.fullName"
                    width="40"
                    height="40"
                    class="d-block object-fit-cover rounded-circle"
                  />
                  <img
                    v-else
                    src="/images/user-placeholder.webp"
                    :alt="driver?.fullName"
                    width="40"
                    height="40"
                    class="d-block object-fit-cover rounded-circle"
                  />
                </div>
                <p
                  v-if="
                    data?.status.includes('DELIVERED') &&
                    !data?.status.includes('CANCELLED')
                  "
                  class="timeline-text-1 w-full"
                >
                  {{ data?.driver?.fullName }} {{ data?.driver?.lastName }}
                </p>
                <UserSelector
                  v-if="
                    !data?.status.includes('DELIVERED') &&
                    !data?.status.includes('CANCELLED')
                  "
                  defaultQuery="&role=DRIVER"
                  label="Driver"
                  @update="afterFindDriver"
                  @driverChanged="afterDriverChanged"
                  :value="data?.driver?._id || driverId"
                  :isOrderMode="true"
                  :postalCode="data?.destination"
                  :orderId="data?._id"
                  :currentDriverId="data?.driver?._id || driverId"
                />
                <!-- Right side - Actions -->
                <div
                  v-if="data"
                  class="d-flex align-items-center gap-2 ml-auto mb-2"
                >
                  <v-btn
                    style="border: 1px solid black !important"
                    color="transparent"
                    class="rounded-lg font-weight-bold me-1 py-5"
                    depressed
                    @click="openChat(data)"
                    title="Chat with Driver"
                  >
                    <img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="20"
                      height="19"
                      class="mw-100 h-auto"
                    />
                    <!-- <span class="font-weight-medium"> Chat</span> -->
                  </v-btn>
                  <complaint
                    v-if="data"
                    @update="afterEditOrder"
                    :data="data"
                    :defaultQuery="`?order=${data?._id}`"
                  />
                  <div
                    v-if="
                      data?.status.includes('PENDING') ||
                      data?.status.includes('PROGRESS') ||
                      data?.status.includes('RESCHEDULE')
                    "
                  >
                    <edit-order :orderData="data" @update="afterEditOrder" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Action buttons row -->
          <div class="d-flex mb-3 flex-md-wrap gap-1 p-2">
            <reschedule-order
              v-if="
                (data && data._id && !data?.status?.includes('DELIVERED')) ||
                !data?.status?.includes('CANCELLED')
              "
              @update="afterEditOrder"
              :id="data?._id"
              :orderData="data"
              @rescheduleDate="onRescheduleDate"
            />
            <assign-for-collection
              v-if="
                data &&
                data.status.includes('DELIVERED') &&
                data?.unpaidCollection > 0
              "
              @update="afterEditOrder"
              :orderId="data?.orderId"
              :order="data"
            />
            <div class="mr-1">
              <reorder
                v-if="
                  data &&
                  data?.status.includes('DELIVERED') &&
                  data.status !== 'DELIVERED_COLLECTION' &&
                  data?.client &&
                  data?.product &&
                  data?.package
                "
                :payload="data"
                @update="afterReorder"
              />
            </div>
            <UnSuspension
              @update="fetchDriver"
              v-if="!driver?.hasAccess"
              :id="driver?._id"
            />
            <div>
              <suspension
                @update="fetchDriver"
                v-if="driver?.hasAccess"
                :id="driver?._id"
              />
            </div>
          </div>
          <!-- Suspension section -->
          <div class="oi-dr-sus-rsnsholder w-100 my-2 d-none">
            <input
              type="text"
              class="form-control mb-2"
              placeholder="Please enter reason to suspend"
            />
            <div class="d-flex gap-2">
              <button class="btn btn-success flex-grow-1 submit-sus-dr-btn">
                <i class="fas fa-check me-1"></i> Submit
              </button>
              <button class="btn btn-danger flex-grow-1 cancel-sus-dr-btn">
                <i class="fas fa-times me-1"></i> Cancel
              </button>
            </div>
          </div>

          <!-- Suspension alert -->
          <div v-if="!driver?.hasAccess" class="alert alert-danger p-2 my-2">
            <p class="m-0 small">
              This driver is currently suspended due to policy violation.
            </p>
          </div>

          <!-- Device info -->
          <div class="d-flex flex-wrap align-items-center gap-4">
            <p class="m-0 text-muted small">
              <i class="fas fa-mobile-alt me-1"></i>
              {{ driver?.device || "-" }}
            </p>
            <!-- online status -->
            <span
              :class="{
                badge: true,
                'bg-danger': driver?.isOnline === false,
                'bg-success': driver?.isOnline === true,
              }"
            >
              {{ driver?.isOnline ? "Online" : "Offline" }}
            </span>

            <!-- view profile -->
            <nuxt-link
              v-if="driver"
              :to="`/staffs/drivers/details/${driver?._id}`"
              class="text-primary text-decoration-none d-flex align-items-center"
            >
              <svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="me-1"
              >
                <path
                  d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>
                <path
                  d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>
              </svg>
              View Profile
            </nuxt-link>
          </div>
        </div>
        <div v-if="data" class="di-card-2 mb-3">
          <div class="di-card-2-header d-flex flex-wrap w-100 mb-1">
            <div class="di-card-2-header-left">
              <nuxt-link
                v-if="data?.client"
                :to="`/clients/details/${data?.client?._id}`"
                class="di-text-1 blue--text text-decoration-none border-bottom border-black d-table"
                ><svg
                  width="14"
                  height="10"
                  viewBox="0 0 14 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="me-1"
                >
                  <path
                    d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                    stroke="black"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                  <path
                    d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                    stroke="black"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                </svg>
                {{ data?.client?.fullName }}</nuxt-link
              >
            </div>
            <div class="di-card-2-header-right text-end">
              <a
                href="javascript:"
                class="di-text-2 text-decoration-none blue--text"
                ><i class="fas fa-phone me-1"></i> {{ data?.client?.phone }}</a
              >
            </div>
          </div>
          <patch-order-destination
            :status="data.status"
            v-if="data"
            :id="data._id"
            :currentPostalCode="`${data.address} - (${data?.destination})`"
            @update="getData()"
          />
          <div class="di-quick-stats mt-2 row gx-2 text-left">
            <edit-order-quantity
              v-if="data"
              @update="getData()"
              :id="data._id"
              :initValue="data.orderQuantity"
              :dataStatus="data.status.includes('DELIVERED')"
            />
            <div class="col-4">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Order Amount</p>
                <p class="di-qs-text-1">${{ data?.orderAmount }}</p>
              </div>
            </div>
            <div class="col-4">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Received Amount</p>
                <p class="di-qs-text-1">${{ data?.receivedAmount }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Unpaid Collection</p>
                <p class="di-qs-text-1">${{ data?.unpaidCollection }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Paid Collection</p>
                <p class="di-qs-text-1">${{ data?.paidCollection }}</p>
              </div>
            </div>
          </div>
        </div>
        <div v-if="data" class="di-card-2 mb-3 p-3 text-left">
          <div class="timeline-holder-1 w-100">
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <img
                  v-if="data?.status.includes('DELIVERED')"
                  :src="getDeliveryBadgeIcon(data?.status)"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="
                    data?.status.includes('PENDING') ||
                    data?.status === 'RESCHEDULED' ||
                    data?.status === 'RESCHEDULE_REQUEST'
                  "
                  :src="getDeliveryBadgeIcon(data?.status)"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="data?.status.includes('CANCELLED')"
                  :src="getDeliveryBadgeIcon(data?.status)"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else
                  :src="getDeliveryBadgeIcon(data?.status)"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">
                  {{
                    data?.status.includes("PENDING") ||
                    data?.status === "RESCHEDULED" ||
                    data?.status === "RESCHEDULE_REQUEST"
                      ? "Pending" +
                        (data?.status.includes("ROLL_OVER")
                          ? "(Roll Over)"
                          : "")
                      : data?.status.includes("PROGRESS")
                      ? "Delivery Started" +
                        (data?.status.includes("ROLL_OVER")
                          ? "(Roll Over)"
                          : "")
                      : data?.status.includes("DELIVERED")
                      ? "Delivery Started" +
                        (data?.status.includes("ROLL_OVER")
                          ? "(Roll Over)"
                          : "")
                      : data?.status.includes("CANCELLED")
                      ? "Delivery Started" +
                        (data?.status.includes("ROLL_OVER")
                          ? "(Roll Over)"
                          : "")
                      : "Unknown Status"
                  }}
                </p>
                <p class="timeline-text-2">
                  {{
                    data?.status.includes("PENDING") ||
                    data?.status === "RESCHEDULED" ||
                    data?.status === "RESCHEDULE_REQUEST"
                      ? data?.createdAt
                        ? formatTime(data.createdAt, "MM/DD/YYYY, hh:mm A")
                        : "-"
                      : data?.deliveryStarted
                      ? formatTime(data.deliveryStarted, "MM/DD/YYYY, hh:mm A")
                      : "-"
                  }}
                </p>
              </div>
            </div>

            <!-- Progress indicator line -->
            <div class="timeline-item-1 align-items-center">
              <div
                class="timeline-item-1-thumb"
                style="width: 4px; position: relative"
              >
                <!-- Background line (gray) -->
                <div
                  style="
                    height: 91px;
                    width: 4px;
                    background-color: #e0e0e0;
                    border-radius: 2px;
                    position: relative;
                  "
                >
                  <!-- Foreground line (green progress) -->
                  <div
                    :style="{
                      height: `${progressPercentage}%`,
                      backgroundColor: data?.status.includes('DELIVERED')
                        ? '#4CAF50'
                        : data?.status.includes('CANCELLED')
                        ? '#F44336'
                        : data?.status.includes('PROGRESS')
                        ? '#FF9800'
                        : '#9E9E9E',
                      width: '100%',
                      position: 'absolute',
                      top: 0,
                      borderRadius: '2px',
                      transition: 'height 0.3s ease',
                    }"
                  ></div>
                </div>
              </div>

              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">
                  <span
                    v-if="
                      data.status.includes('PROGRESS') &&
                      lastRemainingMinutes !== undefined
                    "
                    style="font-weight: 700"
                  >
                    {{ formatTimeRemaining(lastRemainingMinutes) }} remaining
                    {{
                      isDelayed(data) && data.ETADelay > 0
                        ? "(Late by " + calculateLateTime(data.ETADelay) + ")"
                        : ""
                    }}
                  </span>
                  <span
                    v-else-if="
                      isDelayed(data) && data.status.includes('DELIVERED')
                    "
                    style="font-weight: 700"
                  >
                    Delivered in {{ calculateDeliveryTime(data) }}
                    {{
                      data.ETADelay
                        ? "(Late by " + calculateLateTime(data.ETADelay) + ")"
                        : ""
                    }}
                  </span>
                </p>
              </div>
            </div>

            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <img
                  v-if="data?.status?.includes('DELIVERED')"
                  src="/images/delivery-icon-green.svg"
                  width="40"
                  height="40"
                  alt="Delivered Icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="
                    data?.status?.includes('PENDING') ||
                    data?.status === 'RESCHEDULED'
                  "
                  src="/images/delivery-icon-gray.svg"
                  width="40"
                  height="40"
                  alt="Pending Icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="data?.status?.includes('PROGRESS')"
                  src="/images/delivery-icon-orange.svg"
                  width="40"
                  height="40"
                  alt="In Progress Icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="data?.status?.includes('CANCELLED')"
                  src="/images/cancelled-icon-2.svg"
                  width="40"
                  height="40"
                  alt="Cancelled Icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else
                  src="/images/delivery-icon-gray.svg"
                  width="40"
                  height="40"
                  alt="Default Icon"
                  class="mw-100 h-auto mb-1"
                />
              </div>

              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">
                  {{
                    data?.status?.includes("CANCELLED")
                      ? data.status.replaceAll("_", " ")
                      : data?.status?.includes("DELIVERED")
                      ? "Delivered"
                      : "Approximate Arrival"
                  }}
                </p>
                <p class="timeline-text-2">
                  {{ getFormattedDeliveryTime(data) }}
                </p>
              </div>
            </div>
          </div>

          <div class="mt-5">
            <cancel-order
              v-if="
                !data?.status.includes('CANCELLED') &&
                !data?.status.includes('DELIVERED')
              "
              :id="data?._id"
              @update="afterCancelOrder"
            />
          </div>
        </div>

        <driver-directions
          :key="renderMap"
          :mapId="`1_${data?._id}`"
          v-if="otherOrders && data?.driver"
          :driver="{
            lat: data?.driver?.location?.coordinates[1],
            lng: data?.driver?.location?.coordinates[0],
            name: data?.driver?.fullName + ' ' + data?.driver?.lastName,
            _id: data?.driver?._id,
            bearing: data?.driver?.bearing,
            status: data?.status,
            isBlink: data?.driver?.isBlink || false,
          }"
          :destinations="otherOrders"
          @direction-hover="handleDirectionHover"
          @direction-hover-end="handleDirectionHoverEnd"
        />
        <orders
          v-if="driver"
          :driver="driver?._id"
          :isBlink="driver?.isBlink || false"
          @update="afterFindOtherOrders"
          :defaultQuery="`?driver=${driver?._id}&createdAt[gte]=${
            getCurrentDayUtcRange().start
          }&createdAt[lte]=${getCurrentDayUtcRange().end}&sort=order`"
          :hovered-order="hoveredOrderId"
          @open-chat="openChat"
        />
        <div class="pa-2">
          <create-order />
        </div>
      </div>
    </v-navigation-drawer>
    <ExternalChat
      v-model="showExternalChat"
      :orderId="currentChatOrderId"
      :driverName="currentChatDriverName"
    />
    <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
  </div>
</template>

<script>
import moment from "moment";
import {
  formatTime,
  iconSelector,
  localDateRangeToUtc,
  calculateLateTime,
  isDelayed,
  getDeliveryBadgeIcon,
} from "~/utils/utils";
import UnSuspension from "./UnSuspension.vue";
import UserSelector from "./UserSelector.vue";
import { EOrderStatus } from "~/utils/tyeps";
import { mdiChatOutline } from "@mdi/js";

export default {
  components: {
    UnSuspension,
    UserSelector,
  },
  props: {
    text: {
      type: Number,
      default: 0,
    },
    lastTotalMinutes: {
      type: Number,
      default: 0,
    },
    id: {
      type: String,
      default: "",
    },
    useSingleDrawer: {
      type: Boolean,
      default: false,
    },
    driversList: {
      type: Array,
      default: () => [],
    },
    driverId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      formatTime,
      isDelayed,
      calculateLateTime,
      mdiChatOutline,
      getDeliveryBadgeIcon,
      showExternalChat: false,
      renderMap: 1,
      progressKey: 0,
      refreshTimer: null,
      currentChatOrderId: null,
      currentChatDriverName: null,
      initialLoad: true,
      drawer: false,
      label: "driver",
      previousStatus: null, // Added
      lastRemainingMinutes: null,
      totalMinutes: this.lastTotalMinutes,
      loading: false,
      driver: null,
      data: null,
      order: this.id,
      drivers: [],
      selected: null,
      hoveredOrderId: null,
      otherOrders: null,
      remainingMinutes: 0,
      allowedState: EOrderStatus,
      autoRefreshCheckInterval: null, // Track auto-refresh check interval
      lastModalState: false, // Track previous modal state to detect changes
    };
  },
  computed: {
    progressPercentage() {
      const order = this.data;

      if (
        order?.status?.includes("PROGRESS") &&
        order.deliveryStarted &&
        (order.ETAValue || order.updatedTotalMinutes)
      ) {
        this.totalMinutes = order.updatedTotalMinutes;
        let totalMinutes = this.totalMinutes || Math.floor(order.ETAValue);
        let remainingMinutes = order.remainingMinutes;

        // Fallback to last known remainingMinutes if current is invalid
        if (
          remainingMinutes === null ||
          remainingMinutes === undefined ||
          remainingMinutes <= 0 ||
          isNaN(remainingMinutes)
        ) {
          remainingMinutes = this.lastRemainingMinutes || totalMinutes;
        } else {
          this.lastRemainingMinutes = remainingMinutes;
        }

        this.remainingMinutes = remainingMinutes;

        const elapsedMinutes = totalMinutes - remainingMinutes;

        const progress =
          totalMinutes > 0
            ? Math.min(Math.max((elapsedMinutes / totalMinutes) * 100, 0), 100)
            : 0;

        return progress;
      }

      if (
        order?.status?.includes("DELIVERED") ||
        order?.status?.includes("CANCELLED")
      ) {
        return 100;
      }

      return 0;
    },
  },
  watch: {
    drawer(newVal) {
      if (newVal) {
        this.getData();
        this.startAutoRefresh();
      } else {
        this.stopAutoRefresh();
        this.resetState();
        if (this.useSingleDrawer) {
          this.$emit("clearOrderId");
          this.$emit("close");
        }
      }
    },
    driverId(newVal) {
      this.fetchDriver(newVal);
      this.getData();
    },
    id(newVal) {
      if (newVal && newVal !== this.order) {
        this.order = newVal;
        if (this.drawer) {
          this.getData();
        }
      }
    },
    data(newVal) {
      if (newVal) {
        this.renderMap += 1;
      }
    },
  },
  mounted() {
    if (this.useSingleDrawer) {
      this.drawer = true;
    }
    this.fetchDriver();
    // // Set up periodic check to ensure auto-refresh is running when needed
    // this.autoRefreshCheckInterval = setInterval(() => {
    //   this.restartAutoRefreshIfNeeded();
    // }, 3000); // Check every 1 second for faster response
  },
  beforeDestroy() {
    this.stopAutoRefresh();
    // // Clear auto-refresh check interval
    // if (this.autoRefreshCheckInterval) {
    //   clearInterval(this.autoRefreshCheckInterval);
    //   this.autoRefreshCheckInterval = null;
    // }
  },
  methods: {
    fetchDriver() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.driverId}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.data) {
            this.driver = response.data.data;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
    getFormattedDeliveryTime(data) {
      const format = "MM/DD/YYYY, hh:mm A";

      if (
        data?.status?.includes("DELIVERED") ||
        data?.status?.includes("CANCELLED")
      ) {
        return formatTime(
          data?.deliveredAt || data?.expectedDeliveryTime,
          format
        );
      }

      if (data?.status?.includes("PROGRESS")) {
        const minutes = data.updatedTotalMinutes || Math.floor(data.ETAValue);
        const deliveryDate = new Date(
          new Date(data.deliveryStarted).getTime() + minutes * 60000
        );
        return formatTime(deliveryDate, format);
      }
      return (
        `${formatTime(data?.expectedDeliveryTime || data?.updatedAt, format)} ${
          (data?.isScheduled === true &&
            "(Rescheduled: " + formatTime(data?.deliveryDate) + ")") ||
          ""
        }` ||
        this.formatTime(
          data?.expectedDeliveryTime || data?.updatedAt,
          format
        ) ||
        "-"
      );
    },
    openChat(payload) {
      this.currentChatOrderId = payload?._id;
      this.currentChatDriverName = payload?.driverName;
      this.showExternalChat = true;
    },
    calculateDeliveryTime(item) {
      const deliveryTime = new Date(item.deliveryStarted).getTime() / 60000;
      const deliveredAt = new Date(item.deliveredAt).getTime() / 60000;

      const totalMinutes = Math.floor(deliveredAt - deliveryTime);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      let result = "";
      if (hours > 0) result += `${hours}h `;
      if (minutes > 0 || hours === 0)
        result += `${minutes === 0 ? 1 : minutes} min`;

      return result.trim();
    },
    afterReorder() {
      this.getData();
    },
    resetState() {
      this.data = null;
      this.otherOrders = null;
      this.hoveredOrderId = null;
    },
    handleDirectionHover(orderId) {
      this.hoveredOrderId = orderId || data?.driver?.isBlink || false;
    },
    onRescheduleDate(newDate) {
      if (this.data) {
        this.data.deliveryDate = newDate;
      }
    },
    handleDirectionHoverEnd() {
      this.hoveredOrderId = null;
    },
    moment: moment,
    afterEditOrder() {
      this.getData();
    },
    afterSuspend() {
      if (this.data?.driver) {
        this.data.driver.hasAccess = false;
      }
      this.$emit("update", true);
    },
    afterUnsuspend() {
      if (this.data?.driver) {
        this.data.driver.hasAccess = true;
      }
      this.getData();
      this.$emit("update", true);
    },
    afterFindDriver(driver) {
      if (!driver) return;

      this.resetState();
      if (driver.activeDriverOrder?._id) {
        this.order = driver.activeDriverOrder._id;
        this.getData();
      } else {
        this.$root.Notification.info("Selected driver has no active orders");
      }
    },
    afterDriverChanged(newDriver) {
      // Update the driver in the current data without closing drawer
      if (this.data) {
        this.data.driver = newDriver;
      }
      // Refresh the order data to get updated information
      this.getData();
    },
    afterFindOtherOrders(e) {
      let o = [];
      e.forEach((order) => {
        if (Object.values(this.allowedState).includes(order.status)) {
          o.push({
            lat: order.destinationLocation.coordinates[1],
            lng: order.destinationLocation.coordinates[0],
            name: order.address,
            icon: iconSelector(order.status, order.driver.bearing),
            orderId: order.orderId,
            status: order.status,
            ETA: order.ETA,
            _id: order._id,
            driverPointHistory: order.driverPointHistory,
            driver: {
              lat: order.driver.location.coordinates[1],
              lng: order.driver.location.coordinates[0],
              name: order.driver.fullName + " " + order.driver.lastName,
              _id: order.driver._id,
              bearing: order.driver.bearing,
              isBlink: order.driver?.isBlink || false,
              blinkingDate: order.driver?.blinkingDate,
            },
          });
        }
      });
      this.otherOrders = o;
      this.renderMap += 1;
    },
    afterCancelOrder() {
      this.getData();
      this.$emit("update", true);
    },
    getLineProgress(index) {
      const totalSteps = this.data?.timeline?.length || 1;
      return (index / totalSteps) * 100;
    },
    formatTimeRemaining(minutes) {
      if (minutes === null || minutes === undefined || isNaN(minutes)) {
        // If minutes is invalid, try to use lastRemainingMinutes
        minutes = this.lastRemainingMinutes;
      }

      if (minutes <= 0 || minutes === null || minutes === undefined) {
        return "0 min";
      }

      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;

      if (hours > 0) {
        return `${hours}h ${mins} min`;
      }
      return `${mins} min`;
    },
    refreshData() {
      this.getData();
    },
    async getData() {
      if (!this.order || this.order === "-") return;
      this.loading = true;
      this.data = null;

      try {
        const response = await this.$axios({
          url: `/api/v1/order/${this.order}`,
          method: "get",
        });

        this.loading = false;

        if (response.data.status) {
          this.data = response.data.data;
          this.startAutoRefresh();
        } else if (response.data.message) {
          this.$root.Notification.error(response.data.message);
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        }
      }
    },
    async refreshTimelineData() {
      if (!this.order || this.order === "-") return;

      try {
        const response = await this.$axios({
          url: `/api/v1/order/${this.order}`,
          method: "get",
          params: {
            fields:
              "status,deliveryStarted,ETAValue,ETADelay,assignForCollectionAt,startingDelay,remainingMinutes,rescheduledAt,updatedAt,expectedDeliveryTime,deliveryDate,deliveredAt", // Only request needed fields
          },
        });

        if (response.data.status) {
          const newData = response.data.data;

          // Initialize previousStatus if not set
          if (!this.previousStatus && this.data) {
            this.previousStatus = this.data.status;
          }

          // Check if status has changed significantly
          if (this.previousStatus && newData.status) {
            const statusChanged = this.previousStatus !== newData.status;
            const majorStatusChange =
              (this.previousStatus.includes("PENDING") &&
                newData.status.includes("PROGRESS")) ||
              (this.previousStatus.includes("PROGRESS") &&
                newData.status.includes("DELIVERED")) ||
              (this.previousStatus.includes("DELIVERED") &&
                newData.status.includes("CANCELLED")) ||
              (this.previousStatus.includes("PROGRESS") &&
                newData.status.includes("CANCELLED"));

            if (statusChanged && majorStatusChange) {
              this.previousStatus = newData.status;
              this.getData(); // Full refresh for major status changes
              const driverId = this.driver;
              this.driver = null;
              this.$nextTick(() => {
                this.driver = driverId;
              });
              return;
            }
          }

          // Update timeline-related properties
          this.previousStatus = newData?.status;

          // Only update data properties if this.data exists
          if (this.data) {
            this.data.status = newData?.status;
            this.data.deliveryStarted = newData.deliveryStarted;

            // Ensure driver object exists before setting properties
            if (!this.data.driver) {
              this.data.driver = {};
            }
            this.data.driver.isBlink = newData.driver?.isBlink || false;
            this.data.driver.blinkingDate = newData?.driver?.blinkingDate;

            this.data.ETAValue = newData.ETAValue;
            this.data.ETADelay = newData.ETADelay;
            this.data.startingDelay = newData.startingDelay;
            this.data.remainingMinutes = newData.remainingMinutes;
            this.data.updatedAt = newData.updatedAt;
            this.data.expectedDeliveryTime = newData.expectedDeliveryTime;
            this.data.deliveryDate = newData.deliveryDate;
            this.data.deliveredAt = newData.deliveredAt;
          }
        }
      } catch (e) {
        console.error("Error refreshing timeline data:", e);
      }
    },

    startAutoRefresh() {
      // Clear existing interval if any
      if (this.refreshInterval) {
        clearInterval(this.refreshInterval);
      }
      // Start new interval
      this.refreshInterval = setInterval(() => {
        // if (
        //   this.drawer &&
        //   this.data &&
        //   !this.loading &&
        //   !this.isAnyModalOpen()
        // ) {
        this.refreshTimelineData();
        // }
      }, 2000);
    },

    stopAutoRefresh() {
      if (this.refreshInterval) {
        clearInterval(this.refreshInterval);
        this.refreshInterval = null;
      }
    },
    getCurrentDayUtcRange() {
      const now = new Date();
      const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const end = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1
      );
      return localDateRangeToUtc(start, end);
    },
    // isAnyModalOpen() {
    //   // Check if any modal or dialog is open by looking for common modal classes
    //   const modals = document.querySelectorAll(
    //     ".v-dialog__content, .v-dialog__content--active"
    //   );
    //   return modals.length > 0;
    // },
    // restartAutoRefreshIfNeeded() {
    //   const currentModalState = this.isAnyModalOpen();

    //   // Detect if modal was just closed (was open, now closed)
    //   if (this.lastModalState && !currentModalState) {
    //     // Modal was just closed, restart auto-refresh immediately
    //     if (this.drawer && this.data && !this.loading) {
    //       this.startAutoRefresh();
    //     }
    //   }

    //   // Update the last modal state
    //   this.lastModalState = currentModalState;

    //   // Also check if auto-refresh should be running but isn't
    //   if (
    //     !this.refreshInterval &&
    //     this.drawer &&
    //     this.data &&
    //     !this.loading &&
    //     !currentModalState
    //   ) {
    //     this.startAutoRefresh();
    //   }
    // },
  },
};
</script>

<style>
/* Add these styles for the progress line */
.progress-line-container {
  border-radius: 2px;
  overflow: hidden;
}

.progress-line {
  border-radius: 2px;
}

.timeline-item-1-thumb {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
