<template>
  <div class="row gx-3">
    <v-divider />
    <div v-if="showFilter" class="col-12 mb-3">
      <div class="row align-items-center g-3">
        <div class="col-md-9">
          <div class="form-group position-relative search-input-group h-100">
            <v-text-field
              outlined
              type="text"
              label="Search"
              persistent-placeholder
              class="rounded-lg"
              background-color="white"
              hide-details
              dense
              prefix="🔍"
              placeholder="..."
              v-model="search"
            />
          </div>
        </div>
        <div class="col-md-3">
          <all-order-status-selector @update="afterSelectOrderStatus" />
        </div>
      </div>
    </div>

    <div class="col-12">
      <v-scale-transition hide-on-leave>
        <v-progress-linear
          indeterminate
          v-if="loading"
          height="10"
          color="amber"
          rounded
        />
      </v-scale-transition>
      <div
        v-for="item in filteredList"
        :key="item._id"
        class="card rounded-4 p-3 mb-3"
      >
        <div class="row">
          <div class="col-md-5">
            <p class="cc-header-title-1">
              <img
                v-if="item.status.includes('PROGRESS')"
                src="/images/truck-icon-1.webp"
                width="36"
                height="36"
                alt="Truck"
                class="mw-100 h-auto me-1"
              />
              <img
                v-else-if="item.status.includes('CANCELLED')"
                src="/images/truck-icon-3.webp"
                width="36"
                height="36"
                alt="Truck"
                class="mw-100 h-auto me-1"
              />
              <img
                v-else-if="
                  item.status.includes('PENDING') ||
                  item.status.includes('RESCHEDULE')
                "
                src="/images/delivery-Bagde-1.svg"
                width="36"
                height="36"
                alt="Truck"
                class="mw-100 h-auto me-1"
              />
              <img
                v-else-if="item.status.includes('RESCHEDULE_REQUEST')"
                src="/images/delivery-Bagde-5.svg"
                width="36"
                height="36"
                alt="Truck"
                class="mw-100 h-auto me-1"
              />
              <img
                v-else-if="item.status.includes('DELIVERED')"
                src="/images/truck-icon-2.webp"
                width="36"
                height="36"
                alt="Truck"
                class="mw-100 h-auto me-1"
              />
              {{ item.address }}
            </p>
          </div>
          <div class="col-md-7 text-end d-flex align-center justify-end">
            <chat-with-person
              v-if="item.driver"
              :orderId="item._id"
              :name="item.driver.fullName"
            />

            <complaint :defaultQuery="`?order=${item._id}`" />
            <assign-for-collection
              v-if="item.unpaidCollection > 0"
              @update="afterEditOrder"
              :orderId="item?.orderId"
              :order="item"
            />
            <!-- <v-btn v-if="item.unpaidCollection > 0"  depressed large
              class="blue white--text rounded-lg font-weight-bold mr-1">Assign for
              Collection</v-btn> -->

            <create-complaint
              :driver="item.driver?._id"
              :creator="item.creator?._id"
              :client="item.client?._id"
              :currentDriverName="item.driver?.fullName"
              :orderId="item.orderId"
              :order="item._id"
            />

            <cancel-order
              v-if="
                !item.status.includes('CANCELLED') &&
                !item.status.includes('DELIVERED')
              "
              :id="item._id"
              @update="afterCancelOrder"
            />
            <EditOrder
              v-if="
                item.status.includes('PENDING_ORDER') ||
                item.status.includes('RESCHEDULE')
              "
              :id="item._id"
            >
              <template #trigger="{ openDrawer }">
                <v-btn
                  @click="openDrawer"
                  outlined
                  large
                  v-if="
                    item.status.includes('PENDING_ORDER') ||
                    item.status.includes('RESCHEDULE')
                  "
                  class="btn-blue-bordered-1 d-inline-block co-slider-opener mx-1"
                  >Edit Order</v-btn
                >
              </template>
            </EditOrder>
            <reorder
              v-if="
                item.status.includes('DELIVERED') &&
                item.client &&
                item.product &&
                item.package
              "
              :payload="{
                clientDocument: {
                  fullName: client?.fullName,
                  lastName: client?.lastName,
                  phone: client?.phone,
                  address: client?.address,
                  city: client?.city,
                  postalCode: client?.postalCode,
                  country: client?.country,
                  province: client?.province,
                },
                product: item.product._id,
                package: item.package.map((value) => value.name),
                driver: item.driver._id,
              }"
              @update="afterReorder"
            />
          </div>
        </div>
        <p
          v-if="item.status.includes('RESCHEDULE')"
          class="line-height-1 text-start mt-4 badge badge-blue-1"
        >
          Reason: {{ item.rescheduleReason }}
        </p>
        <span
          v-if="item.status.includes('CANCELLED')"
          class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium"
          >This order has been cancelled, {{ item.cancelReason }}
        </span>
        <div class="dt-layout-row dt-layout-table my-5">
          <div class="dt-layout-cell dt-layout-full">
            <table
              class="display nowrap orders-table cuotable dataTable dtr-inline"
              id="DataTables_Table_0"
              style="width: 100%"
            >
              <colgroup>
                <col data-dt-column="0" style="width: 149.461px" />
                <col data-dt-column="1" style="width: 285px" />
                <col data-dt-column="2" style="width: 144.07px" />
                <col data-dt-column="3" style="width: 212.953px" />
                <col data-dt-column="4" style="width: 217.617px" />
                <col data-dt-column="5" style="width: 208.781px" />
                <col data-dt-column="6" style="width: 239.297px" />
                <col data-dt-column="7" style="width: 219.352px" />
              </colgroup>
              <thead>
                <tr role="row">
                  <th
                    data-dt-column="0"
                    rowspan="1"
                    colspan="1"
                    class="dt-type-numeric dt-orderable-asc dt-orderable-desc"
                    aria-label="Order ID: Activate to sort"
                    tabindex="0"
                  >
                    <span class="dt-column-title" role="button">Order ID</span
                    ><span class="dt-column-order"></span>
                  </th>
                  <th
                    data-dt-column="1"
                    rowspan="1"
                    colspan="1"
                    class="dt-orderable-asc dt-orderable-desc"
                    aria-label="Driver: Activate to sort"
                    tabindex="0"
                  >
                    <span class="dt-column-title" role="button">Driver</span
                    ><span class="dt-column-order"></span>
                  </th>
                  <th
                    data-dt-column="2"
                    rowspan="1"
                    colspan="1"
                    class="dt-orderable-asc dt-orderable-desc"
                    aria-label="Product: Activate to sort"
                    tabindex="0"
                  >
                    <span class="dt-column-title" role="button">Product</span
                    ><span class="dt-column-order"></span>
                  </th>
                  <th
                    data-dt-column="3"
                    rowspan="1"
                    colspan="1"
                    class="dt-type-numeric dt-orderable-asc dt-orderable-desc"
                    aria-label="Order Amount: Activate to sort"
                    tabindex="0"
                  >
                    <span class="dt-column-title" role="button"
                      >Order Amount</span
                    ><span class="dt-column-order"></span>
                  </th>
                  <th
                    data-dt-column="4"
                    rowspan="1"
                    colspan="1"
                    class="dt-orderable-asc dt-orderable-desc"
                    aria-label="Order Quantity: Activate to sort"
                    tabindex="0"
                  >
                    <span class="dt-column-title" role="button"
                      >Order Quantity</span
                    ><span class="dt-column-order"></span>
                  </th>
                  <th
                    data-dt-column="5"
                    rowspan="1"
                    colspan="1"
                    class="dt-orderable-asc dt-orderable-desc"
                    aria-label="Order Created: Activate to sort"
                    tabindex="0"
                  >
                    <span class="dt-column-title" role="button"
                      >Order Created</span
                    ><span class="dt-column-order"></span>
                  </th>
                  <th
                    data-dt-column="6"
                    rowspan="1"
                    colspan="1"
                    class="dt-orderable-asc dt-orderable-desc"
                    aria-label="ETA: Activate to sort"
                    tabindex="0"
                  >
                    <span class="dt-column-title" role="button">ETA</span
                    ><span class="dt-column-order"></span>
                  </th>
                  <th
                    data-dt-column="7"
                    rowspan="1"
                    colspan="1"
                    class="dt-orderable-none"
                    aria-label="Order Status"
                  >
                    <span class="dt-column-title">Order Status</span
                    ><span class="dt-column-order"></span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="dt-type-numeric dtr-control">
                    <order-information
                      :driverId="item.driver._id"
                      :value="item.driver._id"
                      :driversList="[item.driver]"
                      :id="item._id"
                      :text="item.orderId"
                      @update="updateListIsRequired"
                    />
                  </td>
                  <td>
                    <nuxt-link
                      v-if="item.driver"
                      :to="'/staffs/drivers/details/' + item.driver?._id"
                      class="text-decoration-none order-id-text-1 d-block"
                      >{{ item.driver?.fullName }}</nuxt-link
                    >
                    <a
                      v-if="item.driver.blocked"
                      class="badge badge-red-2 text-decoration-none mt-1 red white--text"
                      data-id="#blocked-list"
                      ><i class="fas fa-ban me-1"></i> Blocked</a
                    >
                  </td>
                  <td>{{ productName(item.product) }}</td>
                  <td class="dt-type-numeric">${{ item.orderAmount }}</td>
                  <td>{{ formatWeight(item.orderQuantity) }}</td>
                  <td>
                    {{ new Date(item.createdAt).toDateString() }} <br />
                    {{ $timeAgo.format(new Date(item.createdAt)) }}
                  </td>
                  <td>
                    Approximate Arrival<br />{{
                      item.expectedDeliveryTime
                        ? formatTime(item.expectedDeliveryTime)
                        : "To be calculate"
                    }}
                  </td>
                  <td class="">
                    <span
                      :class="{
                        'badge badge-red-1 fw-semibold':
                          item.status?.includes('CANCELLED'),
                        'badge badge-purple-1 fw-semibold':
                          item.status?.includes('RESCHEDULE_REQUEST'),
                        'badge badge-yellow-1 fw-semibold':
                          item.status?.includes('PROGRESS'),
                        'badge badge-green-1 fw-semibold':
                          item.status?.includes('DELIVERED'),
                        'badge badge-blue-1 fw-semibold':
                          item.status?.includes('PENDING') ||
                          item.status?.includes('RESCHEDULED'),
                      }"
                      >{{ item.status?.replaceAll("_", " ") }}</span
                    >
                  </td>
                </tr>
              </tbody>
              <tfoot></tfoot>
            </table>
          </div>
        </div>
        <div class="od-del-details">
          <div class="od-del-details-right flex-grow-1 p-0 mw-100">
            <div class="row g-2 mt-0">
              <div class="col-3">
                <div class="card shadow-none border-light-2 py-2 px-3">
                  <p class="card-header-text-1 fw-medium">Sold Quantity</p>
                  <p class="card-header-text-2">
                    {{ formatWeight(item.orderQuantity) }}
                  </p>
                </div>
              </div>
              <div class="col-3">
                <div class="card shadow-none border-light-2 py-2 px-3">
                  <p class="card-header-text-1 fw-medium">Received Amount</p>
                  <p class="card-header-text-2">${{ item.receivedAmount }}</p>
                </div>
              </div>
              <div class="col-3">
                <div class="card shadow-none border-light-2 py-2 px-3">
                  <p class="card-header-text-1 fw-medium">Unpaid Collection</p>
                  <p class="card-header-text-2">${{ item.unpaidCollection }}</p>
                </div>
              </div>
              <div class="col-3">
                <div class="card shadow-none border-light-2 py-2 px-3">
                  <p class="card-header-text-1 fw-medium">Paid Collection</p>
                  <p class="card-header-text-2">${{ item.paidCollection }}</p>
                </div>
              </div>
            </div>
            <div class="de-h-timeline mt-2 position-relative">
              <div class="progress-line">
                <div
                  class="progress-fill"
                  :style="{
                    width: progressPercentage(item) + '%',
                    backgroundColor: item?.status.includes('DELIVERED')
                      ? '#4CAF50'
                      : item?.status.includes('PROGRESS')
                      ? '#FF9800'
                      : '#9E9E9E',
                  }"
                ></div>
                <div
                  v-if="item?.status.includes('PROGRESS')"
                  :style="{
                    position: 'absolute',
                    whiteSpace: 'nowrap',
                    left: 0,
                    width: 100 + '%',
                    marginTop: '1.5rem',
                    textAlign: 'center',
                  }"
                >
                  <p class="timeline-text-1">
                    {{ progressPercentage(item).toFixed(0) }}% Complete
                    <span
                      v-if="
                        lastRemainingMinutesMap[item?.orderId] !== undefined
                      "
                    >
                      (ETA:
                      {{
                        formatTimeRemaining(
                          lastRemainingMinutesMap[item.orderId]
                        )
                      }}
                      remaining)
                      {{
                        item.ETADelay
                          ? "(Late by " + calculateLateTime(item.ETADelay) + ")"
                          : ""
                      }}
                    </span>
                  </p>
                </div>
                <div
                  v-else-if="item?.status.includes('DELIVERED')"
                  :style="{
                    position: 'absolute',
                    whiteSpace: 'nowrap',
                    left: 0,
                    width: 100 + '%',
                    marginTop: '1.5rem',
                    textAlign: 'center',
                  }"
                >
                  <p class="timeline-text-1">
                    Delivered in {{ calculateDeliveryTime(item) || "-" }}
                    {{
                      item.ETADelay
                        ? "(Late by " + calculateLateTime(item.ETADelay) + ")"
                        : ""
                    }}
                  </p>
                </div>
              </div>
              <div class="de-h-timeline-item">
                <img
                  v-if="item?.status.includes('DELIVERED')"
                  src="/images/delivery-icon-1-green.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="
                    item?.status.includes('PENDING') ||
                    item?.status.includes('RESCHEDULE')
                  "
                  src="/images/delivery-icon-1-blue.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="item?.status.includes('CANCELLED')"
                  src="/images/delivery-icon-1-red.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />

                <img
                  v-else
                  src="/images/delivery-icon-1.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />

                <p class="timeline-text-1">
                  {{
                    item?.status.includes("PENDING") ||
                    item?.status.includes("RESCHEDULE")
                      ? "Pending"
                      : item?.status.includes("PROGRESS")
                      ? "Delivery Started"
                      : item?.status.includes("DELIVERED")
                      ? "Delivery Started"
                      : item?.status.includes("CANCELLED")
                      ? "Delivery Started"
                      : "Unknown Status"
                  }}
                </p>

                <p class="timeline-text-2">
                  {{
                    item?.status.includes("PENDING") ||
                    item?.status.includes("RESCHEDULE")
                      ? item?.createdAt
                        ? formatTime(item.createdAt, "MM/DD/YYYY, hh:mm A")
                        : "-"
                      : item?.deliveryStarted
                      ? formatTime(item.deliveryStarted, "MM/DD/YYYY, hh:mm A")
                      : "-"
                  }}
                </p>
              </div>

              <div class="de-h-timeline-item text-end">
                <img
                  v-if="item?.status.includes('DELIVERED')"
                  src="/images/delivery-icon-green.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="
                    item?.status.includes('PENDING') ||
                    item?.status.includes('RESCHEDULE')
                  "
                  src="/images/delivery-icon-gray.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="item?.status.includes('PROGRESS')"
                  src="/images/delivery-icon-orange.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else-if="item?.status.includes('CANCELLED')"
                  src="/images/cancelled-icon-2.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />
                <img
                  v-else
                  src="/images/delivery-icon-gray.svg"
                  width="40"
                  height="40"
                  alt="icon"
                  class="mw-100 h-auto mb-1"
                />

                <p class="timeline-text-1">
                  {{
                    item?.status.includes("CANCELLED")
                      ? item?.status?.replaceAll("_", " ")
                      : item?.status.includes("DELIVERED")
                      ? "Delivered"
                      : "Approximate Arrival"
                  }}
                </p>
                <p class="timeline-text-2">
                  {{ getFormattedDeliveryTime(item) }}
                </p>
              </div>
            </div>
            <show-marker-in-map
              v-if="item.destinationLocation.coordinates.length"
              :locations="[
                {
                  lat: item.destinationLocation.coordinates[1],
                  lng: item.destinationLocation.coordinates[0],
                  name: item.address,
                },
              ]"
              :driverLocation="
                item?.status.includes('DELIVERED')
                  ? item?.driverPointHistory &&
                    item?.driverPointHistory.length > 0
                    ? item?.driverPointHistory
                    : [
                        {
                          lat: item?.driver?.location?.coordinates[1],
                          lng: item?.driver?.location?.coordinates[0],
                        },
                      ]
                  : [
                      {
                        lat: item?.driver?.location?.coordinates[1],
                        lng: item?.driver?.location?.coordinates[0],
                      },
                    ]
              "
            />
          </div>
        </div>
      </div>
      <p v-if="!loading && list.length === 0">
        There is no item to show yet ...
      </p>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import {
  formatTime,
  formatWeight,
  productName,
  calculateLateTime,
} from "~/utils/utils";

export default {
  props: {
    showFilter: {
      type: Boolean,
      default: true,
    },
    defaultQuery: {
      type: String,
      default: "",
    },
    originalEnd: {
      type: Date,
    },
    originalStart: {
      type: Date,
    },
    driverId: {
      type: String,
    },
    start: {
      type: Date,
    },
    end: {
      type: Date,
    },
    client: {
      type: Object,
    },
  },
  data() {
    return {
      formatTime,
      productName,
      formatWeight,
      calculateLateTime,
      loading: false,
      lastTotalMinutesMap: {},
      lastRemainingMinutesMap: {},
      orderStatusQuery: "",
      list: [],
      allList: [],
      historyList: [],
      historyAllList: [],
      search: "",
    };
  },
  watch: {
    defaultQuery(newVal) {
      this.getData();
    },
  },
  computed: {
    filteredList() {
      return this.list.filter(
        (item) =>
          item.address.toLowerCase().includes(this.search.toLowerCase()) ||
          item?.driver?.fullName
            ?.toLowerCase()
            ?.includes(this.search.toLowerCase())
      );
    },
  },
  mounted() {
    this.getData();
  },
  methods: {
    getFormattedDeliveryTime(data) {
      const format = "MM/DD/YYYY, hh:mm A";

      if (
        data?.status?.includes("DELIVERED") ||
        data?.status?.includes("CANCELLED")
      ) {
        return this.formatTime(
          data?.deliveredAt || data?.expectedDeliveryTime,
          format
        );
      }

      if (data?.status?.includes("PROGRESS")) {
        const minutes = data.updatedTotalMinutes || Math.floor(data.ETAValue);
        const deliveryDate = new Date(
          new Date(data.deliveryStarted).getTime() + minutes * 60000
        );
        return this.formatTime(deliveryDate, format);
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
    progressPercentage(order) {
      if (
        order?.status?.includes("PROGRESS") &&
        order.deliveryStarted &&
        order.ETAValue
      ) {
        this.lastTotalMinutesMap[order.orderId] = order.updatedTotalMinutes;
        let totalMinutes =
          this.lastTotalMinutesMap[order.orderId] || Math.floor(order.ETAValue);
        let remainingMinutes = order.remainingMinutes;

        // Fallback to last known remainingMinutes if current is invalid
        if (
          remainingMinutes === null ||
          remainingMinutes === undefined ||
          remainingMinutes <= 0 ||
          isNaN(remainingMinutes)
        ) {
          remainingMinutes =
            this.lastRemainingMinutesMap[order.orderId] || totalMinutes;
        } else {
          this.lastRemainingMinutesMap[order.orderId] = remainingMinutes;
        }
        // If remaining minutes exceed total minutes, update total minutes
        if (remainingMinutes > totalMinutes) {
          totalMinutes = remainingMinutes;
        }

        // Store both values in state for next iteration
        this.lastRemainingMinutesMap[order.orderId] = remainingMinutes;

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

    getLineProgress(index, item) {
      const totalSteps = item?.timeline?.length || 1;
      return (index / totalSteps) * 100;
    },
    formatTimeRemaining(minutes) {
      if (minutes <= 0) return "0m";

      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;

      if (hours > 0) {
        return `${hours}h ${mins}m`;
      }
      return `${mins}m`;
    },
    afterReorder() {
      this.getData();
    },
    updateListIsRequired() {
      this.getData();
    },
    afterCancelOrder() {
      this.getData();
    },
    afterSelectOrderStatus(newVal) {
      if (newVal === "") {
        this.orderStatusQuery = "";
      } else this.orderStatusQuery = `&status=${newVal}`;
      this.getData();
    },
    async getData() {
      this.loading = true;
      try {
        const requests = [
          this.$axios.get(
            `/api/v1/order?deleted=false${this.orderStatusQuery}${this.defaultQuery}`
          ),
        ];

        if (this.driverId) {
          requests.push(
            this.$axios.post(
              `/api/v1/order/get-driver-history?driver=${this.driverId}`,
              {
                start: moment(this.start).format("YYYY-MM-DD"),
                end: moment(this.end).format("YYYY-MM-DD"),
              }
            )
          );
        }

        // Run both API calls in parallel
        const [orderRes, historyRes] = await Promise.all(requests);

        // Process order list
        this.allList = orderRes?.data?.status ? orderRes.data.data : [];

        // Process driver history (if present)
        this.historyAllList = historyRes?.data?.status
          ? historyRes.data.data?.history || []
          : [];

        const filterByRange = (list, start, end) => {
          return list.filter((item) => {
            const createdAt = new Date(item.createdAt);
            return createdAt >= start && createdAt <= end;
          });
        };

        const originalStart = new Date(this.originalStart);
        const originalEnd = new Date(this.originalEnd);
        originalStart.setHours(0, 0, 0, 0);
        originalEnd.setHours(23, 59, 59, 999);

        const daysDiff = (originalEnd - originalStart) / (1000 * 60 * 60 * 24);
        const prevStart = new Date(originalStart);
        const prevEnd = new Date(originalStart);
        prevStart.setDate(prevStart.getDate() - daysDiff);
        prevStart.setHours(0, 0, 0, 0);
        prevEnd.setDate(prevEnd.getDate() - 1);
        prevEnd.setHours(23, 59, 59, 999);

        // Filter lists
        this.list = filterByRange(this.allList, originalStart, originalEnd);
        const previousOrders = filterByRange(this.allList, prevStart, prevEnd);

        this.historyList = filterByRange(
          this.historyAllList,
          originalStart,
          originalEnd
        );
        const previousHistory = filterByRange(
          this.historyAllList,
          prevStart,
          prevEnd
        );
        this.$emit("order-lists", {
          order: {
            current: this.list,
            all: this.allList,
            prev: previousOrders,
          },
          history: {
            current: this.historyList,
            all: this.historyAllList,
            prev: previousHistory,
          },
        });
      } catch (e) {
        this.$root.Notification.error(
          e?.response?.data?.message || "Something went wrong."
        );
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style>
.de-h-timeline {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  padding: 0 10px;
}

.de-h-timeline::before {
  background-image: unset;
}

.progress-line {
  position: absolute;
  top: 20px;
  left: 40px;
  right: 40px;
  height: 4px;
  background-color: #e0e0e0;
  z-index: 1;
  border-radius: 2px;
}

.progress-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.5s ease-in-out;
}
</style>
