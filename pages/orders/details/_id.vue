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
                src="/images/user-placeholder.webp"
                alt="Driver Name"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
            </div>

            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-status-1 line-height-1">Customer</p>
              <router-link :to="`/clients/details/${data?.client?._id}`">
                <p class="od-driver-card-name">
                  {{ data?.client?.fullName }} (#{{ data?.orderId }})
                </p>
              </router-link>
              <p class="od-driver-card-status-1 line-height-1">
                Added by {{ data?.creator?.fullName || "-" }} on
                {{
                  data?.client?.createdAt
                    ? new Date(data?.client?.createdAt)
                        .toISOString()
                        .split("T")[0]
                    : "-"
                }}
              </p>
            </div>
          </div>
        </div>
      </div>
      <v-scale-transition hide-on-leave> </v-scale-transition>
      <div class="col-12 row">
        <div class="card rounded-4 p-4 mb-4 shadow-sm">
          <div class="row">
            <div class="col-md-5">
              <p class="cc-header-title-1">
                <img
                  :src="getDeliveryBadgeIcon(data?.status)"
                  width="36"
                  height="36"
                  alt="Truck"
                  class="mw-100 h-auto me-1"
                />
                {{ data?.address }}
              </p>
            </div>
            <div class="col-md-7 text-end gap-2 d-flex align-start justify-end">
              <chat-with-person
                v-if="data?.driver"
                :orderId="data?._id"
                :name="data?.driver.fullName + ' ' + data?.driver.lastName"
              />
              <complaint
                @update="afterEditOrder"
                :data="data"
                :defaultQuery="`?order=${data?._id}`"
              />
              <RescheduleOrder
                v-if="
                  !data?.status.includes('CANCELLED') &&
                  !data?.status.includes('DELIVERED')
                "
                @update="afterEditOrder"
                :id="data?._id"
                :orderData="data"
                @rescheduleDate="onRescheduleDate"
              />
              <assign-for-collection
                v-if="
                  data?.status?.includes('DELIVERED') &&
                  data.unpaidCollection > 0
                "
                @update="afterEditOrder"
                :orderId="data?.orderId"
                :order="data"
              />
              <cancel-order
                v-if="
                  !data?.status.includes('CANCELLED') &&
                  !data?.status.includes('DELIVERED')
                "
                :id="data?._id"
                @update="afterCancelOrder"
              />

              <div
                v-if="
                  data?.status.includes('PENDING') ||
                  data?.status.includes('PROGRESS') ||
                  data?.status.includes('RESCHEDULE')
                "
              >
                <EditOrder :orderData="data" @update="afterEditOrder" />
              </div>
              <reorder
                v-if="
                  data?.driver.isOnline &&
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
          </div>

          <div class="row">
            <div class="col-md-3">
              <p class="text-1 opacity-50 mb-1">Client Name</p>
              <p class="text-2">{{ data?.client?.fullName || "-" }}</p>
            </div>
            <div class="col-md-3">
              <p class="text-1 opacity-50 mb-1">Phone Number</p>
              <p class="text-2">{{ data?.client?.phone || "-" }}</p>
            </div>
            <div class="col-md-3">
              <p class="text-1 opacity-50 mb-1">Address</p>
              <p class="text-2">{{ data?.client?.address || "-" }}</p>
            </div>
          </div>
          <p
            v-if="data.status.includes('RESCHEDULE')"
            :class="`line-height-1 text-start mt-4 badge ${
              data.status.includes('RESCHEDULED')
                ? 'badge-cyan-1'
                : 'badge-blue-1'
            }`"
          >
            Reason: {{ data.rescheduleReason }}
          </p>
          <span
            v-if="data?.status.includes('CANCELLED')"
            class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium"
            >This order has been cancelled, {{ data?.cancelReason }}
          </span>
          <!-- <div class="dt-layout-row dt-layout-table my-5">
            <div class="dt-layout-cell dt-layout-full">
              <table
                class="display nowrap orders-table cuotable dataTable dtr-inline"
                id="DataTables_Table_0"
                style="width: 100%"
              >
                <colgroup>
                  <col data-dt-column="0" style="width: 95.461px" />
                  <col data-dt-column="1" style="width: 200px" />
                  <col data-dt-column="2" style="width: 90.07px" />
                  <col data-dt-column="3" style="width: 250.953px" />
                  <col data-dt-column="4" style="width: 150.617px" />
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
                      v-if="data?.deliveryDate"
                      data-dt-column="5"
                      rowspan="1"
                      colspan="1"
                      class="dt-orderable-asc dt-orderable-desc"
                      aria-label="Reschedule Order: Activate to sort"
                      tabindex="0"
                    >
                      <span class="dt-column-title" role="button"
                        >Reschedule Order</span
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
                        :driverId="data?.driver?._id"
                        :value="data.driver._id"
                        :driversList="[data.driver]"
                        :id="data?._id"
                        :text="data?.orderId"
                        @update="updateListIsRequired"
                      />
                    </td>
                    <td>
                      <nuxt-link
                        v-if="
                          data?.driver && $auth.user.data.role === ERole.ADMIN
                        "
                        :to="'/staffs/drivers/details/' + data?.driver?._id"
                        class="order-id-text-1 d-block text-decoration-underline"
                        >{{ data?.driver?.fullName }}
                        {{ data?.driver?.lastName }}</nuxt-link
                      >
                      <p v-else class="order-id-text-1 d-block text-black">
                        {{ data?.driver?.fullName }}
                        {{ data?.driver?.lastName }}
                      </p>
                    </td>
                    <td>
                      {{ data?.product?.map((item) => data.name).join(", ") }}
                    </td>
                    <td class="dt-type-numeric">
                      ${{ data?.orderAmount }} <br />
                      {{ getExtraAmount(data) }}
                    </td>
                    <td>{{ formatWeight(data?.orderQuantity) }}</td>
                    <td>
                      {{ new Date(data?.createdAt).toDateString("ca") }} <br />
                      {{ $timeAgo.format(new Date(data?.createdAt)) }}
                    </td>
                    <td v-if="data?.deliveryDate">
                      {{ new Date(data?.deliveryDate).toDateString("ca") }}
                      <br />
                    </td>
                    <td>
                      Approximate Arrival<br />{{
                        data.expectedDeliveryTime
                          ? formatTime(
                              data.status.includes("RESCHEDULED")
                                ? data.deliveryDate
                                : data.expectedDeliveryTime
                            )
                          : "To be calculate"
                      }}
                    </td>
                    <td class="">
                      <span
                        :class="{
                          'badge badge-red-1 fw-semibold':
                            data?.status?.includes('CANCELLED'),
                          'badge badge-purple-1 fw-semibold':
                            data?.status?.includes('RESCHEDULE_REQUEST'),
                          'badge badge-yellow-1 fw-semibold':
                            data?.status?.includes('PROGRESS'),
                          'badge badge-green-1 fw-semibold':
                            data?.status?.includes('DELIVERED'),
                          'badge badge-blue-1 fw-semibold':
                            data?.status?.includes('PENDING'),
                          'badge badge-cyan-1 fw-semibold':
                            data?.status?.includes('RESCHEDULED'),
                        }"
                        >{{ data?.status?.replaceAll("_", " ") }}</span
                      >
                    </td>
                  </tr>
                </tbody>
                <tfoot></tfoot>
              </table>
            </div>
          </div> -->

          <div class="dt-layout-row dt-layout-table my-5">
            <div class="dt-layout-cell dt-layout-full">
              <table
                class="display nowrap orders-table cuotable dataTable dtr-inline"
                id="DataTables_Table_0"
                style="width: 100%"
              >
                <colgroup>
                  <col data-dt-column="0" style="width: 130.461px" />
                  <col data-dt-column="1" style="width: 200px" />
                  <col data-dt-column="2" style="width: 100.07px" />
                  <col data-dt-column="3" style="width: 250.953px" />
                  <col data-dt-column="4" style="width: 217.617px" />
                  <col data-dt-column="5" style="width: 180.781px" />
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
                        :driverId="data.driver._id"
                        :value="data.driver._id"
                        :driversList="[data.driver]"
                        :id="data._id"
                        :text="data.orderId"
                        @update="updateListIsRequired"
                      />
                    </td>
                    <td>
                      <nuxt-link
                        v-if="data.driver"
                        :to="'/staffs/drivers/details/' + data.driver?._id"
                        class="order-id-text-1 d-block text-decoration-underline"
                        >{{ data.driver?.fullName }}
                        {{ data.driver?.lastName }}</nuxt-link
                      >
                      <a
                        v-if="!data.driver?.hasAccess"
                        class="badge badge-red-2 text-decoration-none mt-1 red white--text"
                        data-id="#blocked-list"
                        ><i class="fas fa-ban me-1"></i> Blocked</a
                      >
                    </td>
                    <td>{{ productName(data.product) }}</td>
                    <td class="dt-type-numeric">
                      ${{ data.orderAmount }} <br />
                      {{ getExtraAmount(item) }}
                    </td>
                    <td>{{ formatWeight(data.orderQuantity) }}</td>
                    <td>
                      {{ new Date(data.createdAt).toDateString() }} <br />
                      {{ $timeAgo.format(new Date(data.createdAt)) }}
                    </td>
                    <td>
                      Approximate Arrival<br />{{
                        data.expectedDeliveryTime
                          ? formatTime(
                              data.status.includes("RESCHEDULED")
                                ? data.deliveryDate
                                : data.expectedDeliveryTime
                            )
                          : "To be calculate"
                      }}
                    </td>
                    <td class="">
                      <span
                        :class="{
                          'badge badge-red-1 fw-semibold':
                            data.status?.includes('CANCELLED'),
                          'badge badge-purple-1 fw-semibold':
                            data.status?.includes('RESCHEDULE_REQUEST'),
                          'badge badge-yellow-1 fw-semibold':
                            data.status?.includes('PROGRESS'),
                          'badge badge-green-1 fw-semibold':
                            data.status?.includes('DELIVERED'),
                          'badge badge-blue-1 fw-semibold':
                            data.status?.includes('PENDING'),
                          'badge badge-cyan-1 fw-semibold':
                            data.status?.includes('RESCHEDULED'),
                        }"
                        >{{
                          isDelayed(data) &&
                          data?.status === EOrderStatus?.PENDING_ORDER
                            ? "PENDING DELAY"
                            : data.status?.replaceAll("_", " ")
                        }}</span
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
                    <p class="card-header-text-2">
                      {{ formatWeight(data.orderQuantity) }}
                    </p>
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
                    <p class="card-header-text-1 fw-medium">
                      Unpaid Collection
                    </p>
                    <p class="card-header-text-2">
                      ${{ data.unpaidCollection }}
                    </p>
                  </div>
                </div>
                <div class="col-3">
                  <div class="card shadow-none border-light-2 py-2 px-3">
                    <p class="card-header-text-1 fw-medium">Paid Collection</p>
                    <p class="card-header-text-2">${{ data.paidCollection }}</p>
                  </div>
                </div>
              </div>
              <div class="de-h-timeline mt-2 position-relative">
                <div class="progress-line">
                  <div
                    class="progress-fill whitespace-nowrap"
                    :style="{
                      width: progressPercentage + '%',
                      backgroundColor: data?.status.includes('DELIVERED')
                        ? '#4CAF50'
                        : data?.status.includes('CANCELLED')
                        ? '#F44336'
                        : data?.status.includes('PROGRESS')
                        ? '#FF9800'
                        : '#9E9E9E',
                    }"
                  ></div>
                  <div
                    v-if="data?.status.includes('PROGRESS')"
                    :style="{
                      position: 'absolute',
                      whiteSpace: 'nowrap',
                      left: 0,
                      width: 100 + '%',
                      textAlign: 'center',
                      top: '23px',
                    }"
                  >
                    <p class="timeline-text-1">
                      {{ progressPercentage.toFixed(0) }}% Complete
                      <span v-if="data?.remainingMinutes !== undefined">
                        (ETA:
                        {{ formatTimeRemaining(remainingMinutes) }} remaining)
                        {{
                          data.ETADelay > 0
                            ? "(Late by " +
                              calculateLateTime(data.ETADelay) +
                              ")"
                            : ""
                        }}
                      </span>
                    </p>
                  </div>
                  <div
                    v-else-if="data?.status.includes('DELIVERED')"
                    :style="{
                      position: 'absolute',
                      whiteSpace: 'nowrap',
                      left: 0,
                      width: 100 + '%',
                      textAlign: 'center',
                      top: '23px',
                    }"
                  >
                    <p class="timeline-text-1">
                      Delivered in {{ deliveryTime }}
                      {{
                        data.ETADelay > 0
                          ? "(Late by " + calculateLateTime(data.ETADelay) + ")"
                          : ""
                      }}
                    </p>
                  </div>
                </div>
                <div class="de-h-timeline-item">
                  <img
                    :src="getParcleIcon(data?.status)"
                    width="40"
                    height="40"
                    alt="icon"
                    class="mw-100 h-auto mb-1"
                  />

                  <p class="timeline-text-1">
                    {{
                      data?.status.includes("PENDING") ||
                      data?.status.includes("RESCHEDULE")
                        ? "Pending"
                        : data?.status.includes("PROGRESS")
                        ? "Delivery Started"
                        : data?.status.includes("DELIVERED")
                        ? "Delivery Started"
                        : data?.status.includes("CANCELLED")
                        ? "Delivery Started"
                        : "Unknown Status"
                    }}
                  </p>

                  <p class="timeline-text-2">
                    {{
                      data?.status.includes("PENDING") ||
                      data?.status.includes("RESCHEDULE")
                        ? data?.createdAt
                          ? formatTime(data?.createdAt, "MM/DD/YYYY, hh:mm A")
                          : "-"
                        : data?.deliveryStarted
                        ? formatTime(
                            data.deliveryStarted,
                            "MM/DD/YYYY, hh:mm A"
                          )
                        : "-"
                    }}
                  </p>
                </div>

                <div class="de-h-timeline-item text-end">
                  <img
                    v-if="data?.status.includes('DELIVERED')"
                    src="/images/delivery-icon-green.svg"
                    width="40"
                    height="40"
                    alt="icon"
                    class="mw-100 h-auto mb-1"
                  />
                  <img
                    v-else-if="
                      data?.status.includes('PENDING') ||
                      data?.status.includes('RESCHEDULE')
                    "
                    src="/images/delivery-icon-gray.svg"
                    width="40"
                    height="40"
                    alt="icon"
                    class="mw-100 h-auto mb-1"
                  />
                  <img
                    v-else-if="data?.status.includes('PROGRESS')"
                    src="/images/delivery-icon-orange.svg"
                    width="40"
                    height="40"
                    alt="icon"
                    class="mw-100 h-auto mb-1"
                  />
                  <img
                    v-else-if="data?.status.includes('CANCELLED')"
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
                      data?.status.includes("CANCELLED")
                        ? data?.status?.replaceAll("_", " ")
                        : data?.status.includes("DELIVERED")
                        ? "Delivered"
                        : "Approximate Arrival"
                    }}
                  </p>
                  <p class="timeline-text-2">
                    {{ getFormattedDeliveryTime(data) }}
                  </p>
                </div>
              </div>
              <show-marker-in-map
                v-if="data.destinationLocation.coordinates.length"
                :locations="[
                  {
                    lat: data.destinationLocation.coordinates[1],
                    lng: data.destinationLocation.coordinates[0],
                    name: data.address,
                  },
                ]"
                :driverLocation="
                  data?.status.includes('DELIVERED')
                    ? data?.driverPointHistory &&
                      data?.driverPointHistory.length > 0
                      ? data?.driverPointHistory
                      : [
                          {
                            lat: data?.driver?.location?.coordinates[1],
                            lng: data?.driver?.location?.coordinates[0],
                          },
                        ]
                    : [
                        {
                          lat: data?.driver?.location?.coordinates[1],
                          lng: data?.driver?.location?.coordinates[0],
                        },
                      ]
                "
                :orderStatus="data?.status"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 row">
        <p class="text-center mt-3 line-height-1">
          <small>Copyright @ 2025 SpamFolder</small>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { ERole } from "~/utils/tyeps";
import {
  calculateGrowth,
  growthColor,
  sumByKey,
  calculateLateTime,
  getDeliveryBadgeIcon,
  getParcleIcon,
  formatWeight,
  getExtraAmount,
  productName,
  isDelayed,
  formatTime,
} from "~/utils/utils";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Order / Order Details");
  },
  data() {
    return {
      loading: false,
      data: null,
      list: [],
      formatWeight,
      search: "",
      getExtraAmount,
      calculateLateTime,
      productName,
      isDelayed,
      formatTime,
      getParcleIcon,
      ERole,
      getDeliveryBadgeIcon,
      start: null,
      end: null,
      originalStart: null,
      lastRemainingMinutes: null,
      remainingMinutes: null,
      originalEnd: null,
      assignForCollection: false,
      body: {
        payingCollection: 0,
      },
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
      },
    };
  },
  created() {
    this.loadData();
  },
  computed: {
    deliveryTime() {
      const deliveryTime =
        new Date(this.data.deliveryStarted).getTime() / 60000;
      const deliveredAt = new Date(this.data.deliveredAt).getTime() / 60000;

      const totalMinutes = Math.floor(deliveredAt - deliveryTime);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;

      let result = "";
      if (hours > 0) result += `${hours}h `;
      if (minutes > 0 || hours === 0)
        result += `${minutes === 0 ? 1 : minutes} min`;

      return result.trim();
    },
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
          remainingMinutes = this.lastRemainingMinutes ?? totalMinutes;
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
        `${this.formatTime(
          data?.expectedDeliveryTime || data?.updatedAt,
          format
        )} ${
          (data?.isScheduled === true &&
            "(Rescheduled: " + this.formatTime(data?.deliveryDate) + ")") ||
          ""
        }` ||
        this.formatTime(
          data?.expectedDeliveryTime || data?.updatedAt,
          format
        ) ||
        "-"
      );
    },
    getLineProgress(index) {
      const totalSteps = this.data?.timeline?.length || 1;
      return (index / totalSteps) * 100;
    },
    formatTime(time, format) {
      if (!time) return "-";
      if (format) {
        return moment(time).format(format);
      }
      return moment(time).format("hh:mm A");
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
    onRescheduleDate(newDate) {
      this.data.deliveryDate = newDate;
    },
    formatTime(time, format) {
      if (!time) return "-";
      if (format) {
        return moment(time).format(format);
      }
      return moment(time).format("hh:mm A");
    },
    getGrowthColor(value) {
      return growthColor(value);
    },
    afterEditOrder() {
      this.loadData();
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
    getOrdersList({ current, all, prev }) {
      this.list = all.map((item) => {
        const isCancelled = item?.status?.includes("CANCELLED");
        return {
          ...item,
          name: item?.product.name.map((value) => value.name).join(", "),
          cancelledCount: isCancelled ? 1 : 0,
        };
      });
      const totalOrders = current.length;
      const totalSpending = sumByKey("orderAmount", current);
      const totalQuantity = sumByKey("orderQuantity", current);
      const unpaidCollection = sumByKey("unpaidCollection", current);
      const paidCollection = sumByKey("paidCollection", current);
      const cancelOrders = current.filter((order) =>
        order.status.includes("CANCELLED")
      ).length;

      const preTotalOrders = prev.length;
      const preTotalSpending = sumByKey("orderAmount", prev);
      const preTotalQuantity = sumByKey("orderQuantity", prev);
      const preUnpaidCollection = sumByKey("unpaidCollection", prev);
      const prePaidCollection = sumByKey("paidCollection", prev);
      const preCancelOrders = prev.filter((order) =>
        order.status.includes("CANCELLED")
      ).length;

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
        },
        paidCollection: {
          value: paidCollection,
          growth: paidCollectionGrowth,
        },
        cancelOrders: {
          value: cancelOrders,
          growth: cancelOrdersGrowth,
        },
      };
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
