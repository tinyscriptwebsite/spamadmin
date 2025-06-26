<template>
  <div>
    <a v-if="!useSingleDrawer" @click="drawer = true" class="order-id-text-1 di-opener text-decoration-none">#{{ text
    }}</a>
    <v-navigation-drawer overlay-color="blue" :hide-overlay="false" v-model="drawer" fixed right width="600" app>
      <loading-card v-if="loading" />
      <div v-else class="pa-4">
        <div class="di-header mb-3 justify-content-start">
          <nuxt-link to="/orders/all-orders" title="View All Orders" class="di-title-1 blue--text line-height-1">#{{
            text }}</nuxt-link>
          <nuxt-link :to="`/orders/details/${data?._id}`" title="View Order Details"
            class="map-pop-link-1 ms-2 line-height-1 blue--text"><i
              class="fa-solid fa-up-right-from-square"></i></nuxt-link>
          <a @click="drawer = false" title="Close" class="di-closer ms-auto me-0 blue--text"><i
              class="fas fa-times"></i></a>
        </div>
        <div class="di-card-1 mb-3">
          <div class="di-card-1-left d-inline-flex flex-wrap align-items-center">
            <div class="di-dr-dp-holder">
              <img v-if="data?.driver?.avatar" :src="`http://api.spamadmin.cloud/files/${data?.driver?.avatar}`"
                :alt="data?.driver?.fullName" width="40" height="40" class="d-block object-fit-cover w-100 h-100"
                id="oi-dr-dp" />
              <img v-else src="/images/user-placeholder.webp" :alt="data?.driver?.fullName" width="40" height="40"
                class="d-block object-fit-cover w-100 h-100" id="oi-dr-dp" />
            </div>
            <div class="di-dr-cntnt-holder text-left">
              <v-autocomplete :label="label" :placeholder="`Please select your ${label}`" outlined class="rounded-lg"
                v-model="selected" :loading="loading" item-value="_id" clearable background-color="white"
                item-text="fullName" dense hide-details :items="drivers" :menu-props="{
                  nudgeBottom: 10 + 'px',
                  zIndex: 999,
                  rounded: 'lg',
                }"> <template v-slot:item="data">
                  <template>
                    <v-list-item-content>
                      <v-list-item-title>{{ data.item.fullName }}</v-list-item-title>
                      <v-list-item-subtitle>{{ data.item.isOnline ? "Online" : "Offline" }}-
                        {{ data.item.isLive ? "Connect" : "Disconnect" }}</v-list-item-subtitle>
                    </v-list-item-content>
                  </template>
                </template></v-autocomplete>
              <div class="di-cr-cntnt-holder-2 d-flex align-items-center mt-1">
                <span :class="{
                  badge: true,
                  'badge-red-1': data?.driver?.isOnline === false,
                  'badge-green-1': data?.driver?.isOnline === true,
                }">{{ data?.driver?.isOnline ? "Online" : "Offline" }}</span>
                <nuxt-link v-if="data?.driver" :to="`/staffs/drivers/details/${data?.driver?._id}`"
                  class="text-link-1 ms-3 pt-0 blue--text">
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg"
                    class="me-1">
                    <path
                      d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                      stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path
                      d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                      stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                  </svg>
                  >View Profile
                </nuxt-link>
              </div>
            </div>
          </div>
          <div class="di-card-1-right d-inline-flex flex-wrap align-items-center justify-content-end flex">
            <chat-with-person v-if="data?.driver" :orderId="data?._id" :name="data?.driver.fullName" />
            <v-btn v-if="!data?.driver.hasAccess" :loading="loading" class="btn-red-1 m-0 text-center green white--text"
              depressed large @click="unsuspendDriver">
              <i class="fas fa-check me-1"></i> Unsuspend Driver
            </v-btn>
            <suspension @update="afterUpdate" v-if="data?.driver.hasAccess" :id="data?.driver?._id" />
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
          <div role="alert" class="alert alert-danger w-100 p-2 my-2 bg-red-2 border-0" id="oi-dr-sus-alert"
            v-if="!data?.driver?.hasAccess">
            <p class="text-red-1 fw-medium" style="font-size: 13px">
              This driver is currently suspended due to policy violation.
            </p>
          </div>
          <p class="oi-dr-device">
            <i class="fas fa-mobile-alt me-1 text-black"></i>
            {{ data?.driver?.device || "-" }}
          </p>
        </div>
        <div class="di-card-2 mb-3">
          <div class="di-card-2-header d-flex flex-wrap w-100 mb-1">
            <div class="di-card-2-header-left">
              <nuxt-link v-if="data?.client" :to="`/clients/details/${data?.client?._id}`"
                class="di-text-1 blue--text text-decoration-none border-bottom border-black d-table"><svg width="14"
                  height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg" class="me-1">
                  <path
                    d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                    stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                  <path
                    d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                    stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
                {{ data?.client?.fullName }}</nuxt-link>
            </div>
            <div class="di-card-2-header-right text-end">
              <a href="javascript:" class="di-text-2 text-decoration-none blue--text"><i class="fas fa-phone me-1"></i>
                {{ data?.client?.phone }}</a>
            </div>
          </div>
          <patch-order-destination :status="data.status" v-if="data" :id="data._id"
            :currentPostalCode="`${data.address} - (${data?.destination})`" @update="getData()" />
          <div class="di-quick-stats mt-2 row gx-2 text-left">
            <edit-order-quantity v-if="data" @update="getData()" :id="data._id" :initValue="data.orderQuantity" />
            <div class="col-4">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Order Amount</p>
                <p class="di-qs-text-1">${{ data?.orderAmount }}</p>
              </div>
            </div>
            <div class="col-4">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Received Amount</p>
                <p class="di-qs-text-1">{{ data?.receivedAmount }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Unpaid Collection</p>
                <p class="di-qs-text-1">{{ data?.unpaidCollection }}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="di-quick-stat-col">
                <p class="di-qs-title-1">Paid Collection</p>
                <p class="di-qs-text-1">{{ data?.paidCollection }}</p>
              </div>
            </div>
          </div>
        </div>
        <!-- <div class="di-card-2 mb-3 p-3 text-left">
          <div class="timeline-holder-1 w-100">
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <img v-if="data?.status.includes('DELIVERED')" src="/images/delivery-icon-1-green.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="data?.status.includes('PENDING')" src="/images/delivery-icon-1-blue.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else src="/images/delivery-icon-1.svg" width="40" height="40" alt="icon"
                  class="mw-100 h-auto mb-1" />
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">Delivery Started</p>
                <p class="timeline-text-2">
                  {{ data?.deliveryStarted ? formatTime(data.deliveryStarted, 'MM/DD/YYYY, hh:mm A') :
                    '-' }}</p>
              </div>
            </div>
            <div v-for="line in data?.timeline" :key="line._id" class="timeline-item-1 align-items-center">
              <div class="timeline-item-1-thumb">
                <span :class="{
                  'timeline-item-1-ETA-dot': true,
                  green: data?.status.includes('DELIVERED'),
                }"></span>
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">{{ line.title }}</p>
              </div>
            </div>
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <img v-if="data?.status?.includes('DELIVERED')" src="/images/delivery-icon-green.svg" width="40"
                  height="40" alt="Delivered Icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="data?.status?.includes('PENDING')" src="/images/delivery-icon-gray.svg" width="40"
                  height="40" alt="Pending Icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="data?.status?.includes('PROGRESS')" src="/images/delivery-icon-orange.svg" width="40"
                  height="40" alt="In Progress Icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="data?.status?.includes('CANCELLED')" src="/images/cancelled-icon-2.svg" width="40"
                  height="40" alt="Cancelled Icon" class="mw-100 h-auto mb-1" />
                <img v-else src="/images/delivery-icon-gray.svg" width="40" height="40" alt="Default Icon"
                  class="mw-100 h-auto mb-1" />
              </div>

              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">
                  {{ data?.status?.includes('CANCELLED')
                    ? data.status.replaceAll('_', ' ')
                    : data?.status?.includes('DELIVERED')
                      ? 'Delivered'
                      : 'Approximate Arrival' }}
                </p>
                <p class="timeline-text-2">
                  {{
                    data?.status?.includes('DELIVERED') || data?.status?.includes('CANCELLED')
                      ? formatTime(data?.updatedAt || data?.expectedDeliveryTime, 'MM/DD/YYYY, hh:mm A')
                      : formatTime(data?.expectedDeliveryTime || data?.deliveredAt, 'MM/DD/YYYY, hh:mm A') || '-'
                  }}
                </p>
              </div>
            </div>

          </div>
          <div class="mt-5">
            <cancel-order v-if="
              !data?.status.includes('CANCELLED') && !data?.status.includes('DELIVERED')
            " :id="data?._id" @update="afterCancelOrder" />
          </div>
        </div> -->

        <div class="di-card-2 mb-3 p-3 text-left">
          <div class="timeline-holder-1 w-100">
            <!-- Delivery Start -->
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <img v-if="data?.status.includes('DELIVERED')" src="/images/delivery-icon-1-green.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="data?.status.includes('PENDING')" src="/images/delivery-icon-1-blue.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else src="/images/delivery-icon-1.svg" width="40" height="40" alt="icon"
                  class="mw-100 h-auto mb-1" />
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">Delivery Started</p>
                <p class="timeline-text-2">
                  {{ data?.deliveryStarted ? formatTime(data.deliveryStarted, 'MM/DD/YYYY, hh:mm A') : '-' }}
                </p>
              </div>
            </div>

            <!-- Progress Bar -->
            <div class="timeline-progress-connector"
              v-if="data?.status.includes('IN_PROGRESS') && data.deliveryStarted && data.expectedDeliveryTime">
              <div class="progress-line-container">
                <div class="progress-line-background"></div>
                <div class="progress-line-fill" :style="{ height: `${deliveryProgress}%` }"></div>
                <div class="progress-time-indicator">
                  {{ formatTimeRemaining(timeRemaining) }} remaining
                </div>
              </div>
            </div>

            <!-- Timeline Events -->
            <div v-for="(line, index) in data?.timeline" :key="line._id" class="timeline-item-1 align-items-center">
              <div class="timeline-item-1-thumb">
                <span :class="{
                  'timeline-item-1-dot': true,
                  'dot-active': index < activeTimelineIndex || data?.status.includes('DELIVERED'),
                  'dot-completed': data?.status.includes('DELIVERED')
                }"></span>
                <div class="timeline-connector"
                  v-if="index < (data?.timeline.length - 1) || data?.status.includes('IN_PROGRESS')" :class="{
                    'connector-active': index < activeTimelineIndex - 1 || data?.status.includes('DELIVERED'),
                    'connector-partial': index === activeTimelineIndex - 1 && !data?.status.includes('DELIVERED')
                  }"></div>
              </div>
              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">{{ line.title }}</p>
                <p class="timeline-text-2" v-if="line.timestamp">
                  {{ formatTime(line.timestamp, 'MM/DD/YYYY, hh:mm A') }}
                </p>
              </div>
            </div>

            <!-- Delivery End -->
            <div class="timeline-item-1">
              <div class="timeline-item-1-thumb">
                <img v-if="data?.status?.includes('DELIVERED')" src="/images/delivery-icon-green.svg" width="40"
                  height="40" alt="Delivered Icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="data?.status?.includes('PENDING')" src="/images/delivery-icon-gray.svg" width="40"
                  height="40" alt="Pending Icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="data?.status?.includes('PROGRESS')" src="/images/delivery-icon-orange.svg" width="40"
                  height="40" alt="In Progress Icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="data?.status?.includes('CANCELLED')" src="/images/cancelled-icon-2.svg" width="40"
                  height="40" alt="Cancelled Icon" class="mw-100 h-auto mb-1" />
                <img v-else src="/images/delivery-icon-gray.svg" width="40" height="40" alt="Default Icon"
                  class="mw-100 h-auto mb-1" />
              </div>

              <div class="timeline-item-1-cntnt">
                <p class="timeline-text-1">
                  {{ data?.status?.includes('CANCELLED')
                    ? data.status.replaceAll('_', ' ')
                    : data?.status?.includes('DELIVERED')
                      ? 'Delivered'
                      : 'Expected Delivery' }}
                </p>
                <p class="timeline-text-2">
                  {{
                    data?.status?.includes('DELIVERED') || data?.status?.includes('CANCELLED')
                      ? formatTime(data?.updatedAt || data?.expectedDeliveryTime, 'MM/DD/YYYY, hh:mm A')
                      : formatTime(data?.expectedDeliveryTime || data?.deliveredAt, 'MM/DD/YYYY, hh:mm A') || '-'
                  }}
                  <span v-if="data?.status.includes('IN_PROGRESS') && isOverdue"
                    class="text-danger ml-2">(Overdue)</span>
                </p>
              </div>
            </div>
          </div>

          <div class="mt-5">
            <cancel-order v-if="!data?.status.includes('CANCELLED') && !data?.status.includes('DELIVERED')"
              :id="data?._id" @update="afterCancelOrder" />
          </div>
        </div>
        <!-- {{ data?.status }} -->
        <driver-directions :key="renderMap" :mapId="`1_${data?._id}`" v-if="otherOrders && data?.driver" :driver="{
          lat: data?.driver?.location?.coordinates[1],
          lng: data?.driver?.location?.coordinates[0],
          name: data?.driver?.fullName,
          _id: data?.driver?._id,
          status: data?.status,
        }" :destinations="otherOrders" />
        <orders v-if="data?.driver" :driver="data?.driver?._id" @update="afterFindOtherOrders" :defaultQuery="`?driver=${data?.driver?._id}&createdAt[gte]=${moment().startOf(
          'day'
        )}&createdAt[lte]=${moment().endOf('day')}&sort=order`" />
        <create-order />
      </div>
    </v-navigation-drawer>
    <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
  </div>
</template>

<script>
import moment from "moment";
import { formatTime } from "~/utils/utils";

export default {
  props: {
    text: {
      type: Number,
      default: 0,
    },
    orderId: {
      type: String,
      default: "",
    },
    useSingleDrawer: {
      type: Boolean,
      default: false,
    },
    allDrivers: {
      type: Array,
      default: () => [],
    }
  },
  data() {
    return {
      formatTime,
      renderMap: 1,
      drawer: false,
      loading: false,
      data: undefined,
      drivers: [],
      selected: null,
      otherOrders: undefined,
      allowedState: [
        "PENDING_ORDER",
        "PENDING_COLLECTION",
        "PENDING_DELAY",
        "PENDING_ROLL_OVER",
        "ORDER_IN_PROGRESS",
        "IN_PROGRESS_COLLECTION",
        "IN_PROGRESS_DELAY",
        "IN_PROGRESS_ROLL_OVER",
      ],
    };
  },
  computed: {
    activeTimelineIndex() {
      if (!this.data?.timeline) return 0;

      // Find the last completed timeline item
      const now = new Date();
      for (let i = this.data.timeline.length - 1; i >= 0; i--) {
        if (this.data.timeline[i].timestamp && new Date(this.data.timeline[i].timestamp) <= now) {
          return i + 1; // +1 because we want the NEXT step to be active
        }
      }
      return 0;
    },

    deliveryProgress() {
      if (!this.data?.deliveryStarted || !this.data?.expectedDeliveryTime ||
        !this.data?.status.includes('IN_PROGRESS')) {
        return 0;
      }

      const now = new Date();
      const startTime = new Date(this.data.deliveryStarted);
      const expectedTime = new Date(this.data.expectedDeliveryTime);

      const totalDuration = expectedTime - startTime;
      const elapsedTime = now - startTime;

      // Calculate percentage (clamped between 0-100)
      return Math.min(Math.max((elapsedTime / totalDuration) * 100, 0), 100);
    },
    timeRemaining() {
      if (!this.data?.expectedDeliveryTime) return 0;
      const now = new Date();
      const expectedTime = new Date(this.data.expectedDeliveryTime);
      return Math.max(expectedTime - now, 0);
    },

    isOverdue() {
      if (!this.data?.expectedDeliveryTime) return false;
      return new Date() > new Date(this.data.expectedDeliveryTime);
    }
  },
  watch: {
    drawer(newVal) {
      if (newVal) {
        this.getData();
      } else if (this.useSingleDrawer) this.$emit("clearOrderId");
    },
    orderId(newVal) {
      this.getData()
    },
    allDrivers: {
      immediate: true,
      handler(newDrivers) {
        console.log("newDrivers", newDrivers)
        this.drivers = newDrivers.filter(d => d.activeOrder !== undefined);
        console.log(this.drivers)
        if (this.data?.driver?._id) {
          const foundDriver = newDrivers.find(d => d._id === this.data.driver._id);
          if (foundDriver) {
            this.selected = foundDriver._id;
          }
        }
      }
    },
    selected(newVal, oldVal) {
      if (newVal && newVal !== oldVal && this.data) {
        console.log("newVal", newVal, this.data)
        this.orderId = this.drivers.filter(d => d._id === newVal)[0]?.activeOrder;
        this.selected = newVal;
      }
    },
    data(newVal) {
      if (newVal) {
        this.renderMap += 1;
        this.text = newVal.orderId;
      }
    }
  },
  mounted() {
    if (this.useSingleDrawer) {
      this.drawer = true;
    }
  },
  methods: {
    formatTimeRemaining(milliseconds) {
      if (milliseconds <= 0) return '0m';

      const hours = Math.floor(milliseconds / (1000 * 60 * 60));
      const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));

      if (hours > 0) {
        return `${hours}h ${minutes}m`;
      }
      return `${minutes}m`;
    },
    formatTime(time, format) {
      if (format) {
        return moment(time).format(format);
      }
      return moment(time).format("hh:mm:ss A");
    },
    moment: moment,
    afterUpdate() {
      this.data.driver.hasAccess = false;
      this.$emit("update", true);
    },
    afterFindOtherOrders(e) {
      let o = [];
      e.map((order) => {
        if (this.allowedState.includes(order.status))
          o.push({
            lat: order.destinationLocation.coordinates[1],
            lng: order.destinationLocation.coordinates[0],
            name: order.address,
            icon: "car-icon-delivered.png",
            orderId: order.orderId,
            ETA: order.ETA,
            _id: order._id,
          });
      });
      this.otherOrders = o;
      this.renderMap += 1;
    },
    afterCancelOrder() {
      this.getData();
      this.$emit("update", true);
    },
    unsuspendDriver() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.data?.driver?._id}/un-suspend`,
        method: "patch",
        data: {
          reason: this.reason,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            this.data.driver.hasAccess = true;
            this.$root.Notification.success("Driver unsuspended successfully.");
            this.$emit("update", true);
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
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/${this.orderId}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.data = response.data.data;

            // Set selected driver if the order has one
            if (this.data?.driver?._id) {
              const foundDriver = this.drivers.find(d => d._id === this.data.driver._id);
              this.selected = foundDriver ? foundDriver._id : null;
            } else {
              this.selected = null;
            }
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message) {
            this.$root.Notification.error(e.response.data.message);
          }
        });
    },
  },
};
</script>