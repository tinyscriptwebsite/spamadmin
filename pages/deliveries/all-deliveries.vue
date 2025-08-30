LazyHydrate
<template>
  <div>
    <div class="row">
      <div class="col-2 mb-4">
        <div class="form-group h-100">
          <LazyHydrate when-idle>
            <DatePickerMap :defaultItem="0" @update="afterUpdateDate" />
          </LazyHydrate>
        </div>
      </div>
      <div class="col-2 mb-4">
        <div class="form-group h-100">
          <LazyHydrate when-idle>
            <CitySelector @update="afterSelectCity" />
          </LazyHydrate>
        </div>
      </div>
      <div class="col-2 mb-4">
        <div class="form-group h-100">
          <LazyHydrate when-idle>
            <PostalCodeListSelector @update="afterSelectPostalCode" />
          </LazyHydrate>
        </div>
      </div>
      <div class="col-2 mb-4">
        <div class="form-group h-100">
          <LazyHydrate when-idle>
            <UserSelector label="Drivers" @update="afterSelectDriver" />
          </LazyHydrate>
        </div>
      </div>
      <div class="col-2 mb-4">
        <div class="form-group h-100">
          <LazyHydrate when-idle>
            <ClientSelector label="Clients" @update="afterSelectClient" />
          </LazyHydrate>
        </div>
      </div>
      <div class="col-2 mb-4">
        <div class="form-group h-100">
          <LazyHydrate when-idle>
            <OrderSelector
              label="Order ID"
              @update="afterSelectOrder"
              :orderList="this.list"
            />
          </LazyHydrate>
        </div>
      </div>
      <!-- <div class="col-3 mb-4">
        <div class="form-group h-100">
          <LazyHydrate when-idle>
            <DeliveriesMapSearchbar label="Drivers" @update="afterSelectDriverFilter" @driversList="setAllDrivers" /> 
          </LazyHydrate>
        </div>
      </div> -->

      <EventCompiler v-if="socketIsConnected" @update="handleSocketEvent" />
      <!-- MAP -->
      <all-deliveries-map-v1
        :socketEvent="socketEventTimestamp"
        :client="client"
        :id="id"
        :orderId="orderId"
        :orders="list"
        v-if="date"
        :driver="driver"
        :postalCode="postalCodes"
        :date="date"
        :city="city"
        :dateFilter="getDateFilterString()"
        :updateMapContent="updateMapContent"
        @openChat="openChat"
        @openOrder="openOrder"
        :showDriver="date.showDriver"
        @driversList="afterDriversList"
        @refresh-data="handleRefreshData"
      />
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-3">
              <p class="cc-header-title-1">Recent Orders</p>
            </div>
            <div class="cc-header-1-col col-2 mt-2">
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
            <div class="cc-header-1-col col-2 mt-2">
              <all-order-status-selector @update="afterSelectOrderStatus" />
            </div>
            <div class="cc-header-1-col col-5">
              <v-card outlined rounded="lg" class="pa-1">
                <v-tabs
                  v-model="querySwitch"
                  hide-slider
                  fixed-tabs
                  height="35"
                  :show-arrows="false"
                  active-class="blue white--text rounded-lg"
                  class="primary--text"
                >
                  <v-tab v-for="item in tabs" :key="item">{{ item }}</v-tab>
                </v-tabs>
              </v-card>
            </div>
          </div>
          <div class="table-responsive">
            <v-data-table
              :headers="headers"
              multi-sort
              :page.sync="page"
              hide-default-footer
              :items="list"
              :items-per-page="10"
              :mobile-breakpoint="0"
              class="elevation-0"
              :search="search"
              :loading="loading"
              item-key="_id"
              @page-count="pageCount = $event"
              :item-class="(item) => shouldBlinkRow(item) ? 'blink-row' : ''"
            >
              <template #[`item.status`]="{ item }">
                <span
                  :class="{
                    'badge badge-red-1': item.status.includes('CANCELLED'),
                    'badge badge-yellow-1': item.status.includes('PROGRESS'),
                    'badge badge-purple-1':
                      item.status.includes('RESCHEDULE_REQUEST'),
                    'badge badge-green-1': item.status.includes('DELIVERED'),
                    'badge badge-blue-1':
                      item.status.includes('PENDING') ||
                      item.status.includes('RESCHEDULED'),
                  }"
                >
                  {{ item.status.replaceAll("_", " ") }}
                </span>
              </template>
              <template #[`item.driver.isOnline`]="{ item }">
                <span
                  v-if="item.driver?.isOnline"
                  class="badge badge-green-1"
                  >{{ item?.driver?.isOnline ? "Online" : "Offline" }}</span
                >
                <span v-else class="badge badge-red-1">{{
                  item?.driver?.isOnline ? "Online" : "Offline"
                }}</span>
              </template>
              <template #[`item.orderQuantity`]="{ item }">
                {{ formatWeight(item.orderQuantity) }}
              </template>
              <template #[`item.orderAmount`]="{ item }">
                ${{ item.orderAmount }}
              </template>
              <template #[`item.expectedDeliveryTime`]="{ item }">
                <div>
                  <p>Approximate Arrival</p>
                  {{
                    item.expectedDeliveryTime
                      ? formatTime(item.expectedDeliveryTime)
                      : "To be calculate"
                  }}
                  <p v-if="item.status.includes('PROGRESS')">
                    {{ calculateLateTime(item.remainingMinutes) + " remaining" }}
                  </p>
                </div>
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
                  >{{ formatDelay(item, list) }}</span
                >
                <span v-else>-</span>
              </template>
              <template #[`item.actions`]="{ item }">
                <div class="list-actions">
                  <nuxt-link
                    :to="'/orders/details/' + item._id"
                    class="di-opener list-action-1"
                    title="View"
                    ><i class="fas fa-eye"></i
                  ></nuxt-link>
                  <delete-order
                    :id="item._id"
                    @update="getData"
                    :reloadRequired="false"
                  />
                </div>
              </template>
              <template #[`item.orderInformation`]="{ item }">
                <div>
                  <nuxt-link
                    :to="`/orders/details/${item._id}`"
                    class="text-black fw-semibold text-decoration-underline"
                    >#{{ item.orderId }}</nuxt-link
                  >
                  <br />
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
                  <br />
                  {{ new Date(item.createdAt).toDateString("ca") }} <br />
                  {{ $timeAgo.format(new Date(item.createdAt)) }}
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
    <LazyHydrate when-idle>
      <OrderInformation
        v-if="id && !isChatOpen"
        :driverId="driverChatId"
        :useSingleDrawer="true"
        :lastTotalMinutes="totalMinutesMap[orderNumber]"
        :id="id"
        :text="orderNumber"
        :driversList="driversList"
        @update="updateMapIsRequired"
        @clearOrderId="
          (e) => {
            id = undefined;
            orderNumber = undefined;
            showExternalChat = false;
          }
        "
        @open-chat="OpenExternalChat"
      />
    </LazyHydrate>
    <ExternalChat v-model="showExternalChat" :orderId="currentChatOrderId" />
    <LazyHydrate when-idle>
      <ChatWithPerson
        :useSingleDrawer="true"
        v-if="id && !orderNumber && isChatOpen"
        :orderId="id"
        @clearOrderId="
          (e) => {
            id = undefined;
            isChatOpen = false;
          }
        "
      />
    </LazyHydrate>
  </div>
</template>
<script>
import LazyHydrate from "vue-lazy-hydration";
import moment from "moment";
import {
  calculateLateTime,
  formatDelay,
  formatTime,
  formatWeight,
  getPriority,
} from "~/utils/utils";
export default {
  layout: "dashboard",
  components: {
    LazyHydrate,
    EventCompiler: () => import("~/components/EventCompiler.vue"),
    DeliveriesMapSearchbar: () =>
      import("~/components/DeliveriesMapSearchbar.vue"),
    DatePickerMap: () => import("~/components/DatePickerMap.vue"),
    CitySelector: () => import("~/components/CitySelector.vue"),
    PostalCodeListSelector: () =>
      import("~/components/PostalCodeListSelector.vue"),
    UserSelector: () => import("~/components/UserSelector.vue"),
    OrderInformation: () => import("~/components/OrderInformation.vue"),
    ChatWithPerson: () => import("~/components/ChatWithPerson.vue"),
    OrderSelector: () => import("~/components/OrderSelector.vue"),
    ClientSelector: () => import("~/components/ClientSelector.vue"),
  },
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Deliveries / All Deliveries");
  },
  head() {
    return {
      title: "All Deliveries",
      script: [],
    };
  },

  data() {
    return {
      updateMapContent: 1,
      calculateLateTime,
      formatDelay,
      formatTime,
      formatWeight,
      orderId: undefined,
      id: undefined,
      orderNumber: undefined,
      driverChatId: undefined,
      tabs: ["All", "Online", "Offline"],
      querySwitch: 0,
      driversList: [],
      socketEventTimestamp: 0,
      query: "",
      search: "",
      loading: false,
      pageCount: 0,
      page: 1,
      limit: 500,
      orderStatusQuery: "",

      headers: [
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
          text: "Device",
          value: "driver.device",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Order",
          value: "orderInformation",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Quantity",
          value: "orderQuantity",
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
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Order Status",
          value: "status",
          align: "center",
          sortable: true,
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Driver Status",
          value: "driver.isOnline",
          filter: (value) => {
            if (this.querySwitch === 0) {
              // نمایش همه
              return true;
            } else if (this.querySwitch === 1) {
              // نمایش راننده‌های آنلاین
              return value === true;
            } else if (this.querySwitch === 2) {
              // نمایش راننده‌های آفلاین
              return value === false;
            }
            return true;
          },
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 mx-0 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-0"],
        },
        {
          text: "ETA",
          value: "expectedDeliveryTime",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Late by",
          value: "ETADelay",
          sortable: true,
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: true,
          filterable: true,
          cellClass: ["text-no-wrap px-1"],
        },
        {
          text: "Actions",
          value: "actions",
          align: "center",
          class: "text-no-wrap subtitle-1 px-0",
          groupable: false,
          filterable: false,
          cellClass: ["text-no-wrap px-1"],
        },
      ],
      list: [],
      date: null,
      driver: null,
      city: null,
      isChatOpen: false,
      client: null,
      postalCodes: null,
      totalMinutesMap: {},
      showExternalChat: false,
      currentChatOrderId: "",
      currentChatDriverName: "",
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
  computed: {
    socketIsConnected() {
      return this.$store.state.socket.isEnabled;
    },
  },
  methods: {
    OpenExternalChat(payload) {
      this.currentChatOrderId = payload?._id;
      this.showExternalChat = true;
    },
    handleSocketEvent(e) {
      if (e?.type === "City") {
        this.city = undefined;
        this.afterSelectCity(e.value === "" ? null : e.value);
      } else if (e?.type === "Postal Code") {
        this.afterSelectPostalCode(e.value === "" ? null : e.value);
        this.postalCodes = undefined;
      } else if (e?.type2 === "driver") {
        this.driver = undefined;
        this.afterSelectDriver(e.value === "" ? null : e.value);
      } else if (e?.type === "order") {
        this.getData();
        // Update socket event timestamp to trigger map refresh
        this.socketEventTimestamp = Date.now();
        // Don't call getData() here as it might interfere with map refresh
        // The map component will handle the refresh based on the timestamp change
      }
    },
    afterDriversList(drivers) {
      this.driversList = drivers;
    },
    updateMapIsRequired() {
      this.updateMapContent += 1;
    },
    openChat(e) {
      this.isChatOpen = true;
      this.id = e;
    },
    openOrder(e) {
      this.totalMinutesMap[e.orderNumber] = e.lastTotalMinutes;
      this.id = e?.orderId || "-";
      if (e.driverChatId) this.driverChatId = e.driverChatId;
      if (e.orderNumber) this.orderNumber = e.orderNumber;
    },
    afterSelectOrderStatus(newVal) {
      if (newVal === "") {
        this.orderStatusQuery = "";
      } else this.orderStatusQuery = `&status=${newVal}`;
      this.getData();
    },
    afterSelectCity(e) {
      this.city = e;
      this.getData();
    },
    afterSelectClient(e) {
      this.client = e?._id;
      this.getData();
    },
    afterSelectOrder(e) {
      this.orderId = e?.orderId;
      this.getData();
    },
    afterSelectDriver(e) {
      this.driver = e?._id ? e._id : e;
      this.getData();
    },
    afterUpdateDate(e) {
      this.date = e;
      this.getData();
    },
    afterSelectPostalCode(e) {
      this.postalCodes = e;
      this.getData();
    },
    async getData() {
      if (this.loading) return;
      this.list = [];
      this.loading = true;

      // DatePickerMap now returns UTC ISO strings directly
      let dateFilter = "";
      if (this.date && this.date.start && this.date.end) {
        dateFilter = `&createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}`;
      }

      let url = `/api/v1/order?page=1&limit=${this.limit}&deleted=false${this.orderStatusQuery}${dateFilter}`;
      if (this.driver) url += `&driver=${this.driver}`;
      if (this.city) url += `&city=${this.city}`;
      if (this.id) url += `&_id=${this.id}`;
      if (this.orderId) url += `&orderId=${this.orderId}`;
      if (this.client) url += `&client=${this.client}`;
      if (this.postalCodes) url += `&destination=${this.postalCodes}`;

      try {
        const response = await this.$axios({
          url,
          method: "get",
        });

        if (response.data.status) {
          this.list = response.data.data.sort((a, b) => {
            return getPriority(a?.status) - getPriority(b?.status);
          });
        } else if (response.data.message) {
          this.$root.Notification.error(response.data.message);
        }
      } catch (e) {
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        } else {
          this.$root.Notification.error("An unexpected error occurred.");
        }
      } finally {
        this.loading = false;
      }
    },
    getDateFilterString() {
      if (!this.date || !this.date.start || !this.date.end) {
        return "";
      }
      // DatePickerMap now returns UTC ISO strings directly
      return `&createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}`;
    },
    handleRefreshData(status, callback) {
      this.getData();
      this.$nextTick(() => {
        if (callback) {
          callback();
        }
      });
    },
    shouldBlinkRow(item) {
      console.log('Checking blink for item:', item.orderId, 'Status:', item.status, 'Remaining minutes:', item.remainingMinutes);
      const shouldBlink = item.status.includes('PROGRESS') && item.remainingMinutes < 7;
      console.log('Should blink:', shouldBlink);
      return shouldBlink;
    },
  },
};
</script>

<style>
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

/* Blinking animation for urgent orders */
@keyframes blink {
  0% { 
    background-color: #27ca0f !important; 
    box-shadow: none;
  }
  25% { 
    background-color: #3b1f8a !important;
    box-shadow: 0 0 10px rgb(196, 196, 196);
  }
  50% { 
    background-color: #441b1b !important; 
    box-shadow: 0 0 10px rgb(93, 93, 93);
  }
  75% { 
    background-color: #3b1f8a !important;
    box-shadow: 0 0 10px rgb(161, 161, 161);
  }
  100% { 
    background-color: #27ca0f !important; 
    box-shadow: none;
  }
}

/* Ensure the animation works with Vuetify data table */
.v-data-table tbody tr.blink-row {
  animation: blink 1s infinite !important;
}

.v-data-table tbody tr.blink-row td,
.v-data-table tbody tr.blink-row th {
  animation: blink 1s infinite !important;
  background-color: transparent !important;
  background: transparent !important;
}

/* More specific selectors to override Vuetify */
.v-data-table tbody tr.blink-row:hover,
.v-data-table tbody tr.blink-row:hover td,
.v-data-table tbody tr.blink-row:hover th {
  animation: none !important;
  background-color: rgba(128, 128, 128, 0.2) !important;
  box-shadow: 0 0 15px rgba(128, 128, 128, 0.4) !important;
}

/* Force the animation to work */
.blink-row {
  animation: blink 1s infinite !important;
}

/* Additional specificity to override Vuetify */
.v-data-table .v-data-table__wrapper table tbody tr.blink-row {
  animation: blink 1s infinite !important;
}

.blink-row:hover {
  animation: none !important;
  box-shadow: 0 0 15px rgba(255, 193, 7, 0.4) !important;
}
</style>
