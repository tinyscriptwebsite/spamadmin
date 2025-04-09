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
                v-if="data?.client && data?.client?.avatar"
                :src="`http://api.spamadmin.cloud/files/${data?.client?.avatar}`"
                alt="Driver Name"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
              <img
                v-else
                src="/images/no.jpeg"
                alt="Driver Name"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
            </div>
            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-status-1 line-height-1">Customer</p>
              <p class="od-driver-card-name">
                {{ data?.client?.fullName }} (#{{ data?.orderId }})
              </p>
              <p class="od-driver-card-status-1 line-height-1">
                Added by {{ data?.client?.creator?.fullName || "-" }} on
                {{
                  data?.client.createdAt
                    ? new Date(data?.client.createdAt).toISOString().split("T")[0]
                    : "-"
                }}
              </p>
            </div>
          </div>
        </div>
        <div class="col-7 mb-2 text-end d-inline-flex justify-content-end">
          <complaint
            v-if="data?.client"
            :defaultQuery="`?people=${data?.client?._id}`"
            showingStyle="showWithText"
          />
          <a
            class="btn-blue-1 me-1 d-inline-block white--text"
            @click="showAverage = !showAverage"
            ><img
              src="/images/orders-icon-1.webp"
              alt="order"
              width="16"
              height="18"
              class="mw-100 h-auto me-1"
            />
            {{ showAverage ? "Hide" : "View" }} Average Orders</a
          >
          <div class="form-group">
            <datepicker-component />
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
                <p class="title-1">825</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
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
                <p class="title-1">$9,825</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-red-1">- 22%</p>
              </div>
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
                <p class="title-1">85kg</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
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
                <p class="title-1">$903</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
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
                <p class="title-1">$9,903</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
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
                <p class="title-1">13</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 mb-3">
          <div class="card rounded-4 p-3">
            <nuxt-link
              v-if="data?.client"
              :to="`/clients/edit/${data?.client?._id}`"
              class="text-blue-1"
              title="Edit Client"
              ><i class="fas fa-pencil"></i
            ></nuxt-link>
            <div class="row">
              <div class="col-md-3">
                <p class="text-1 opacity-50 mb-1">Full Name</p>
                <p class="text-2">{{ data?.client?.fullName || "-" }}</p>
              </div>
              <div class="col-md-3">
                <p class="text-1 opacity-50 mb-1">Phone Number</p>
                <p class="text-2">{{ data?.client?.phone || "-" }}</p>
              </div>
              <div class="col-md-6">
                <p class="text-1 opacity-50 mb-1">Address</p>
                <p class="text-2">{{ data?.client?.address || "-" }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 mb-3 d-none" id="averageordersection">
          <div class="card rounded-4 p-3 h-100">
            <div class="row align-items-center">
              <div class="col-9 justify-content-start">
                <p class="cc-header-title-1">Average Orders</p>
              </div>
              <div class="col-3">
                <div class="form-group h-100">
                  <div
                    id="headdtpicker2"
                    class="head-dtp-dropdown bg-white form-select h-100"
                  >
                    <i class="fa fa-calendar-alt"></i>&nbsp;
                    <span>Mar 16, 2025 - Mar 16, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="cc-body-1 ad-to-table-holder">
              <div id="avorderschart1" class="mt-3" style="min-height: 465px">
                <div
                  id="apexcharts87il7u8t"
                  class="apexcharts-canvas apexcharts87il7u8t"
                  style="width: 0px; height: 450px"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    version="1.1"
                    xmlns:xlink="http://www.w3.org/1999/xlink"
                    class="apexcharts-svg"
                    xmlns:data="ApexChartsNS"
                    transform="translate(0, 0)"
                    width="0"
                    height="450"
                  >
                    <foreignObject x="0" y="0" width="0" height="450"
                      ><div
                        class="apexcharts-legend"
                        xmlns="http://www.w3.org/1999/xhtml"
                      ></div
                    ></foreignObject>
                    <g class="apexcharts-inner apexcharts-graphical"><defs></defs></g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <v-scale-transition hide-on-leave>
          <average-orders v-if="showAverage" :defaultQuery="`&client=${data?._id}`" />
        </v-scale-transition>
        <div class="col-12">
          <div class="card rounded-4 p-3 mb-3">
            <div class="row">
              <div class="col-md-5">
                <p class="cc-header-title-1">
                  <img
                    v-if="data?.status.includes('PROGRESS')"
                    src="/images/truck-icon-1.webp"
                    width="36"
                    height="36"
                    alt="Truck"
                    class="mw-100 h-auto me-1"
                  />
                  <img
                    v-else-if="data?.status.includes('CANCELLED')"
                    src="/images/truck-icon-3.webp"
                    width="36"
                    height="36"
                    alt="Truck"
                    class="mw-100 h-auto me-1"
                  />
                  <img
                    v-else-if="data?.status.includes('PENDING')"
                    src="/images/delivery-Bagde-1.svg"
                    width="36"
                    height="36"
                    alt="Truck"
                    class="mw-100 h-auto me-1"
                  />
                  <img
                    v-else-if="data?.status.includes('DELIVERED')"
                    src="/images/truck-icon-2.webp"
                    width="36"
                    height="36"
                    alt="Truck"
                    class="mw-100 h-auto me-1"
                  />
                  {{ data?.address }}
                </p>
              </div>
              <div class="col-md-7 text-end d-flex align-center justify-end">
                <chat-with-person
                  v-if="data?.driver"
                  :orderId="data?._id"
                  :name="data?.driver.fullName"
                />

                <complaint :defaultQuery="`?order=${data?._id}`" />
                <v-btn
                  depressed
                  large
                  class="blue white--text rounded-lg font-weight-bold mr-1"
                  disabled
                  >Assign for Collection</v-btn
                >

                <create-complaint
                  :driver="data?.driver?._id"
                  :creator="data?.creator?._id"
                  :client="data?.client?._id"
                  :currentDriverName="data?.driver?.fullName"
                  :orderId="data?.orderId"
                  :order="data?._id"
                />

                <cancel-order
                  v-if="
                    !data?.status.includes('CANCELLED') &&
                    !data?.status.includes('DELIVERED')
                  "
                  :id="data?._id"
                  @update="afterCancelOrder"
                />
                <v-btn
                  outlined
                  large
                  disabled
                  depressed
                  v-if="data?.status.includes('PENDING_ORDER')"
                  class="btn-blue-bordered-1 d-inline-block co-slider-opener mx-1"
                  >Edit Order</v-btn
                >
                <reorder
                  v-if="
                    data?.status.includes('DELIVERED') &&
                    data?.client &&
                    data?.product &&
                    data?.package
                  "
                  :payload="{
                    client: data?.client?._id,
                    product: data?.product?._id,
                    package: data?.package,
                    driver: data?.driver?._id,
                  }"
                  @update="afterReorder"
                />
              </div>
            </div>
            <span
              v-if="data?.status.includes('CANCELLED')"
              class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium"
              >This order has been cancelled, {{ data?.cancelReason }}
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
                        <span class="dt-column-title" role="button">Order Amount</span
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
                        <span class="dt-column-title" role="button">Order Quantity</span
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
                        <span class="dt-column-title" role="button">Order Created</span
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
                          :orderId="data?._id"
                          :text="data?.orderId"
                          @update="updateListIsRequired"
                        />
                      </td>
                      <td>
                        <nuxt-link
                          v-if="data?.driver"
                          :to="'/staffs/drivers/details/' + data?.driver?._id"
                          class="text-decoration-none order-id-text-1 d-block"
                          >{{ data?.driver?.fullName }}</nuxt-link
                        >
                        <!-- <a
                          class="badge badge-red-2 text-decoration-none mt-1 red white--text"
                          data-id="#blocked-list"
                          ><i class="fas fa-ban me-1"></i> Blocked</a
                        > -->
                      </td>
                      <td>{{ data?.product?.name }}</td>
                      <td class="dt-type-numeric">${{ data?.orderAmount }}</td>
                      <td>{{ data?.orderQuantity }}gm</td>
                      <td>
                        {{ new Date(data?.createdAt).toDateString("ca") }} <br />
                        {{ $timeAgo.format(new Date(data?.createdAt)) }}
                      </td>
                      <td>Approximate Arrival<br />{{ data?.ETA }}</td>
                      <td class="">
                        <span
                          :class="{
                            'badge badge-red-1 fw-semibold': data?.status?.includes(
                              'CANCELLED'
                            ),
                            'badge badge-yellow-1 fw-semibold': data?.status?.includes(
                              'PROGRESS'
                            ),
                            'badge badge-green-1 fw-semibold': data?.status?.includes(
                              'DELIVERED'
                            ),
                            'badge badge-blue-1 fw-semibold': data?.status?.includes(
                              'PENDING'
                            ),
                          }"
                          >{{ data?.status?.replaceAll("_", " ") }}</span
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
                      <p class="card-header-text-1 fw-medium">Order Quantity</p>
                      <p class="card-header-text-2">{{ data.orderQuantity }}gm</p>
                    </div>
                  </div>
                  <div class="col-3">
                    <div class="card shadow-none border-light-2 py-2 px-3">
                      <p class="card-header-text-1 fw-medium">Received Amount</p>
                      <p class="card-header-text-2">${{ data.receivedAmount }}</p>
                    </div>
                  </div>
                  <div class="col-3">
                    <div class="card shadow-none border-light-2 py-2 px-3">
                      <p class="card-header-text-1 fw-medium">Unpaid Collection</p>
                      <p class="card-header-text-2">${{ data.unpaidCollection }}</p>
                    </div>
                  </div>
                  <div class="col-3">
                    <div class="card shadow-none border-light-2 py-2 px-3">
                      <p class="card-header-text-1 fw-medium">Paid Collection</p>
                      <p class="card-header-text-2">${{ data.paidCollection }}</p>
                    </div>
                  </div>
                </div>
                <div class="de-h-timeline mt-2">
                  <div class="de-h-timeline-item">
                    <img
                      src="/images/delivery-icon-1.svg"
                      width="40"
                      height="40"
                      alt="icon"
                      class="mw-100 h-auto mb-1"
                    />
                    <p class="timeline-text-1">Delivery Started</p>
                    <p class="timeline-text-2">{{ data.deliveryStarted || "-" }}</p>
                  </div>
                  <div class="de-h-timeline-item">
                    <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                      <span class="timeline-item-1-ETA-dot"></span>
                    </div>
                    <p class="timeline-text-1">ETA 8 Min</p>
                  </div>
                  <div class="de-h-timeline-item">
                    <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                      <span class="timeline-item-1-ETA-dot"></span>
                    </div>
                    <p class="timeline-text-1">ETA 5 Min</p>
                  </div>
                  <div class="de-h-timeline-item text-end">
                    <img
                      src="/images/delivery-icon-orange.svg"
                      width="40"
                      height="40"
                      alt="icon"
                      class="mw-100 h-auto mb-1"
                    />
                    <p class="timeline-text-1">Approximate Arrival</p>
                    <p class="timeline-text-2">{{ data.ETA }}</p>
                  </div>
                </div>
                <!-- "destinationLocation": {
                "type": "Point",
                "coordinates": [
                    -79.5668412,
                    43.5696565
                ]
            }, -->
                <show-marker-in-map
                  v-if="data.destinationLocation.coordinates.length"
                  :locations="[
                    {
                      lat: data.destinationLocation.coordinates[1],
                      lng: data.destinationLocation.coordinates[0],
                      name: data.address,
                    },
                  ]"
                />
              </div>
            </div>
          </div>
        </div>

        <orders-list
          v-if="data && data?.client"
          :defaultQuery="`&client=${data?.client?._id}`"
        />
        <v-divider />
        <div class="col-12">
          <p class="text-center mt-3 line-height-1">
            <small>Copyright @ 2025 SpamFolder</small>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Order / Details");
  },
  data() {
    return {
      loading: false,
      data: null,
      search: "",
      showAverage: false,
    };
  },
  created() {
    this.loadData();
  },
  methods: {
    afterReorder() {
      this.loadData();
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
        url: `/api/v1/order/${this.$route.params.id}`,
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
