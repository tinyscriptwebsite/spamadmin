<template>
  <div class="row gx-3">
    <v-divider />
    <div v-if="showFilter" class="col-12 mb-3">
      <div class="row align-items-center g-3">
        <div class="col-md-9">
          <div class="form-group position-relative search-input-group h-100">
            <v-text-field outlined type="text" label="Search" persistent-placeholder class="rounded-lg"
              background-color="white" hide-details dense prefix="🔍" placeholder="..." v-model="search" />
          </div>
        </div>
        <div class="col-md-3">
          <all-order-status-selector @update="afterSelectOrderStatus" />
        </div>
      </div>
    </div>

    <div class="col-12">
      <v-scale-transition hide-on-leave>
        <v-progress-linear indeterminate v-if="loading" height="10" color="amber" rounded />
      </v-scale-transition>
      <div v-for="item in filteredList" :key="item._id" class="card rounded-4 p-3 mb-3">
        <div class="row">
          <div class="col-md-5">
            <p class="cc-header-title-1">
              <img v-if="item.status.includes('PROGRESS')" src="/images/truck-icon-1.webp" width="36" height="36"
                alt="Truck" class="mw-100 h-auto me-1" />
              <img v-else-if="item.status.includes('CANCELLED')" src="/images/truck-icon-3.webp" width="36" height="36"
                alt="Truck" class="mw-100 h-auto me-1" />
              <img v-else-if="item.status.includes('PENDING')" src="/images/delivery-Bagde-1.svg" width="36" height="36"
                alt="Truck" class="mw-100 h-auto me-1" />
              <img v-else-if="item.status.includes('DELIVERED')" src="/images/truck-icon-2.webp" width="36" height="36"
                alt="Truck" class="mw-100 h-auto me-1" />
              {{ item.address }}
            </p>
          </div>
          <div class="col-md-7 text-end d-flex align-center justify-end">
            <chat-with-person v-if="item.driver" :orderId="item._id" :name="item.driver.fullName" />

            <complaint :defaultQuery="`?order=${item._id}`" />
            <v-btn depressed large class="blue white--text rounded-lg font-weight-bold mr-1">Assign for
              Collection</v-btn>

            <create-complaint :driver="item.driver?._id" :creator="item.creator?._id" :client="item.client?._id"
              :currentDriverName="item.driver?.fullName" :orderId="item.orderId" :order="item._id" />

            <cancel-order v-if="
              !item.status.includes('CANCELLED') && !item.status.includes('DELIVERED')
            " :id="item._id" @update="afterCancelOrder" />
            <EditOrder v-if="item.status.includes('PENDING_ORDER')" :id="item._id">
              <template #trigger="{ openDrawer }">
                <v-btn @click="openDrawer" outlined large v-if="item.status.includes('PENDING_ORDER')"
                  class="btn-blue-bordered-1 d-inline-block co-slider-opener mx-1">Edit Order</v-btn>
              </template>
            </EditOrder>
            <reorder v-if="
              item.status.includes('DELIVERED') &&
              item.client &&
              item.product &&
              item.package
            " :payload="{ clientDocument: { fullName: client?.fullName, lastName: client?.lastName, phone: client?.phone, address: client?.address, city: client?.city, postalCode: client?.postalCode, country: client?.country, province: client?.province }, product: item.product._id, package: item.package.map(value => value.name), driver: item.driver._id }"
              @update="afterReorder" />
          </div>
        </div>
        <span v-if="item.status.includes('CANCELLED')"
          class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium">This order has been cancelled, {{
            item.cancelReason }}
        </span>
        <div class="dt-layout-row dt-layout-table my-5">
          <div class="dt-layout-cell dt-layout-full">
            <table class="display nowrap orders-table cuotable dataTable dtr-inline" id="DataTables_Table_0"
              style="width: 100%">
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
                  <th data-dt-column="0" rowspan="1" colspan="1"
                    class="dt-type-numeric dt-orderable-asc dt-orderable-desc" aria-label="Order ID: Activate to sort"
                    tabindex="0">
                    <span class="dt-column-title" role="button">Order ID</span><span class="dt-column-order"></span>
                  </th>
                  <th data-dt-column="1" rowspan="1" colspan="1" class="dt-orderable-asc dt-orderable-desc"
                    aria-label="Driver: Activate to sort" tabindex="0">
                    <span class="dt-column-title" role="button">Driver</span><span class="dt-column-order"></span>
                  </th>
                  <th data-dt-column="2" rowspan="1" colspan="1" class="dt-orderable-asc dt-orderable-desc"
                    aria-label="Product: Activate to sort" tabindex="0">
                    <span class="dt-column-title" role="button">Product</span><span class="dt-column-order"></span>
                  </th>
                  <th data-dt-column="3" rowspan="1" colspan="1"
                    class="dt-type-numeric dt-orderable-asc dt-orderable-desc"
                    aria-label="Order Amount: Activate to sort" tabindex="0">
                    <span class="dt-column-title" role="button">Order Amount</span><span class="dt-column-order"></span>
                  </th>
                  <th data-dt-column="4" rowspan="1" colspan="1" class="dt-orderable-asc dt-orderable-desc"
                    aria-label="Order Quantity: Activate to sort" tabindex="0">
                    <span class="dt-column-title" role="button">Order Quantity</span><span
                      class="dt-column-order"></span>
                  </th>
                  <th data-dt-column="5" rowspan="1" colspan="1" class="dt-orderable-asc dt-orderable-desc"
                    aria-label="Order Created: Activate to sort" tabindex="0">
                    <span class="dt-column-title" role="button">Order Created</span><span
                      class="dt-column-order"></span>
                  </th>
                  <th data-dt-column="6" rowspan="1" colspan="1" class="dt-orderable-asc dt-orderable-desc"
                    aria-label="ETA: Activate to sort" tabindex="0">
                    <span class="dt-column-title" role="button">ETA</span><span class="dt-column-order"></span>
                  </th>
                  <th data-dt-column="7" rowspan="1" colspan="1" class="dt-orderable-none" aria-label="Order Status">
                    <span class="dt-column-title">Order Status</span><span class="dt-column-order"></span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="dt-type-numeric dtr-control">
                    <order-information :orderId="item._id" :text="item.orderId" @update="updateListIsRequired" />
                  </td>
                  <td>
                    <nuxt-link v-if="item.driver" :to="'/staffs/drivers/details/' + item.driver?._id"
                      class="text-decoration-none order-id-text-1 d-block">{{ item.driver?.fullName }}</nuxt-link>
                    <a v-if="item.driver.blocked" class="badge badge-red-2 text-decoration-none mt-1 red white--text"
                      data-id="#blocked-list"><i class="fas fa-ban me-1"></i> Blocked</a>
                  </td>
                  <td>{{ item.product?.name }}</td>
                  <td class="dt-type-numeric">${{ item.orderAmount }}</td>
                  <td>{{ item.orderQuantity }}gm</td>
                  <td>
                    {{ new Date(item.createdAt).toDateString() }} <br />
                    {{ $timeAgo.format(new Date(item.createdAt)) }}
                  </td>
                  <td>Approximate Arrival<br />{{ item.expectedDeliveryTime ? formatTime(item.expectedDeliveryTime) :
                    "To be calculate" }}</td>
                  <td class="">
                    <span :class="{
                      'badge badge-red-1 fw-semibold': item.status?.includes(
                        'CANCELLED'
                      ),
                      'badge badge-yellow-1 fw-semibold': item.status?.includes(
                        'PROGRESS'
                      ),
                      'badge badge-green-1 fw-semibold': item.status?.includes(
                        'DELIVERED'
                      ),
                      'badge badge-blue-1 fw-semibold': item.status?.includes(
                        'PENDING'
                      ),
                    }">{{ item.status?.replaceAll("_", " ") }}</span>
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
                  <p class="card-header-text-2">{{ item.orderQuantity }}gm</p>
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
            <div class="de-h-timeline mt-2">
              <div class="de-h-timeline-item">
                <img v-if="item?.status.includes('DELIVERED')" src="/images/delivery-icon-1-green.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="item?.status.includes('PENDING')" src="/images/delivery-icon-1-blue.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="item?.status.includes('CANCELLED')" src="/images/delivery-icon-1-red.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else src="/images/delivery-icon-1.svg" width="40" height="40" alt="icon"
                  class="mw-100 h-auto mb-1" />

                <p class="timeline-text-1">
                  {{
                    item?.status.includes("PENDING") || item?.status.includes("RESCHEDULE") ? "Pending"
                      : item?.status.includes("PROGRESS") ? "Delivery Started"
                        : item?.status.includes("DELIVERED") ? "Delivery Started"
                          : item?.status.includes("CANCELLED") ? "Delivery Started"
                            : "Unknown Status"
                  }}
                </p>


                <p class="timeline-text-2">
                  {{ item?.deliveryStarted ? formatTime(new Date(item.deliveryStarted), 'MM/DD/YYYY, hh:mm A') :
                    '-' }}
                </p>
              </div>
              <div v-for="line in item.timeline" :key="line._id" class="de-h-timeline-item">
                <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                  <span :class="{
                    'timeline-item-1-ETA-dot': true,
                    green: item?.status.includes('DELIVERED'),
                  }"></span>
                </div>
                <p class="timeline-text-1">{{ line.title }}</p>
              </div>

              <div class="de-h-timeline-item text-end">
                <img v-if="item?.status.includes('DELIVERED')" src="/images/delivery-icon-green.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="item?.status.includes('PENDING')" src="/images/delivery-icon-gray.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="item?.status.includes('PROGRESS')" src="/images/delivery-icon-orange.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else-if="item?.status.includes('CANCELLED')" src="/images/cancelled-icon-2.svg" width="40"
                  height="40" alt="icon" class="mw-100 h-auto mb-1" />
                <img v-else src="/images/delivery-icon-gray.svg" width="40" height="40" alt="icon"
                  class="mw-100 h-auto mb-1" />
                <p class="timeline-text-1">
                  {{ item?.status.includes("CANCELLED")
                    ? item?.status?.replaceAll("_", " ")
                    : item?.status.includes("DELIVERED")
                      ? "Delivered"
                      : "Approximate Arrival" }}
                </p>
                <p class="timeline-text-2">
                  {{ item?.status.includes("DELIVERED") || item?.status.includes("CANCELLED")
                    ? formatTime(item.expectedDeliveryTime, 'MM/DD/YYYY, hh:mm A')
                    : formatTime(item.updatedAt, 'MM/DD/YYYY, hh:mm A') || '-' }}
                </p>
              </div>
            </div>
            <!-- "destinationLocation": {
            "type": "Point",
            "coordinates": [
            -79.5668412,
            43.5696565
            ]
            }, -->
            <show-marker-in-map v-if="item.destinationLocation.coordinates.length" :locations="[
              {
                lat: item.destinationLocation.coordinates[1],
                lng: item.destinationLocation.coordinates[0],
                name: item.address,
              },
            ]" />
          </div>
        </div>
      </div>
      <p v-if="!loading && list.length === 0">There is no item to show yet ...</p>
    </div>
  </div>
</template>

<script>
import moment from 'moment';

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
      type: String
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
      loading: false,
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
          item?.driver?.fullName?.toLowerCase()?.includes(this.search.toLowerCase())
      );
    },
  },
  mounted() {
    this.getData();
  },
  methods: {
    formatTime(time, format) {
      if (format) {
        return moment(time).format(format);
      }
      return moment(time).format("hh:mm:ss A");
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
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order?deleted=false${this.orderStatusQuery}${this.defaultQuery}`,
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

            this.list = this.allList.filter(order => {
              const createdAt = new Date(order.createdAt);
              return createdAt >= originalStart && createdAt <= originalEnd;
            });
            // Filter data for the previous same-sized range
            const previousStart = new Date(originalStart);
            previousStart.setDate(originalStart.getDate() - (originalEnd - originalStart) / (1000 * 60 * 60 * 24));

            const previousEnd = new Date(originalStart);
            previousEnd.setDate(originalStart.getDate() - 1);

            previousStart.setHours(0, 0, 0, 0);
            previousEnd.setHours(23, 59, 59, 999);
            const previousPeriodOrders = this.allList.filter(order => {
              const createdAt = new Date(order.createdAt);
              return createdAt >= previousStart && createdAt <= previousEnd;
            });
            this.$emit('order-lists', { current: this.list, prev: previousPeriodOrders, all: this.allList, });
            this.getOrderHistory()
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
    getOrderHistory() {
      if (this.driverId) {
        const payload = {
          start: moment(new Date(this.start)).format("YYYY-MM-DD"),
          end: moment(new Date(this.end)).format("YYYY-MM-DD"),
        };

        this.$axios
          .post(`/api/v1/order/get-driver-history?driver=${this.driverId}`, payload)
          .then((response) => {
            if (response.data.status) {
              this.historyAllList = response.data.data;
              const originalStart = new Date(this.originalStart);
              const originalEnd = new Date(this.originalEnd);
              originalStart.setHours(0, 0, 0, 0);
              originalEnd.setHours(23, 59, 59, 999);
              this.historyList = this.historyAllList?.history.filter(order => {
                const createdAt = new Date(order.createdAt);
                return createdAt >= originalStart && createdAt <= originalEnd;
              });
              // Filter data for the previous same-sized range
              const previousStart = new Date(originalStart);
              previousStart.setDate(originalStart.getDate() - (originalEnd - originalStart) / (1000 * 60 * 60 * 24));

              const previousEnd = new Date(originalStart);
              previousEnd.setDate(originalStart.getDate() - 1);

              previousStart.setHours(0, 0, 0, 0);
              previousEnd.setHours(23, 59, 59, 999);
              const previousPeriodOrders = this.historyAllList?.history.filter(order => {
                const createdAt = new Date(order.createdAt);
                return createdAt >= previousStart && createdAt <= previousEnd;
              });

              this.$emit('order-history', { current: this.historyList, prev: previousPeriodOrders, all: this.historyAllList, })

              // this.$emit("order-history", response.data.data);
            } else {
              this.$root.Notification.error(response.data.message);
            }
          })
          .catch((error) => {
            this.$root.Notification.error(
              error?.response?.data?.message || "Error fetching history."
            );
          });
      }
    }
  },
};
</script>
