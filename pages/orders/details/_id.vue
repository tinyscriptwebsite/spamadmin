<template>
  <div>
    <loading-card v-if="loading" />
    <div v-else-if="data">
      <div class="row gx-3 align-items-center">
        <div class="col-5 mb-2 d-inline-flex align-items-center">
          <a @click="$router.go(-1)" class="text-decoration-none me-3 text-dark opacity-75 title-1"><i
              class="fas fa-long-arrow-left"></i></a>
          <div class="od-driver-card">
            <div class="od-driver-card-dp-holder">
              <img v-if="data?.client && data?.client?.avatar"
                :src="`http://api.spamadmin.cloud/files/${data?.client?.avatar}`" alt="Driver Name" width="54"
                height="54" class="object-fit-cover w-100 h-100" />
              <img v-else src="/images/user-placeholder.webp" alt="Driver Name" width="54" height="54"
                class="object-fit-cover w-100 h-100" />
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
                  data?.client.createdAt
                    ? new Date(data?.client.createdAt).toISOString().split("T")[0]
                    : "-"
                }}
              </p>
            </div>

          </div>
        </div>
        <!-- <div class="col-7 mb-2 text-end d-inline-flex justify-content-end">
          <complaint v-if="data?.client" :defaultQuery="`?people=${data?.client?._id}`" showingStyle="showWithText" />
          <a class="btn-blue-1 me-1 d-inline-block white--text" @click="showAverage = !showAverage">
            <img src="/images/orders-icon-1.webp" alt="order" width="16" height="18" class="mw-100 h-auto me-1" />
            {{ showAverage ? "Hide" : "View" }} Average Orders</a>
          <div class="mt-1">
            <datepicker-component @update="afterUpdateDate" />
          </div>
        </div> -->
      </div>
      <div class="row gx-3">
        <!-- <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#od-orders">
            <p class="card-header-text-1 text-dark mb-1">Total Orders</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">{{ state.totalOrders.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.totalOrders.growth)}`">
                  {{ state.totalOrders.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Orders" :data="list" calcKey="order"
                :headers="['Order Id', 'Quantity', '	Amount']" :keys="{
                  idKey: '_id',
                  firstKey: 'orderId',
                  secondKey: 'orderQuantity',
                  thirdKey: 'orderAmount'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#od-spending">
            <p class="card-header-text-1 text-dark mb-1">Total Spending</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.totalSpending.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.totalSpending.growth)}`">
                  {{ state.totalSpending.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Spending" :data="list" calcKey="orderAmount"
                :headers="['Product Name', 'Date & Time', '	Amount']" :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderAmount'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#od-qty">
            <p class="card-header-text-1 text-dark mb-1">Total Quantity</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">{{ state.totalQuantity.value / 1000 }}kg</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.totalQuantity.growth)}`">
                  {{ state.totalQuantity.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Quantity" :data="list" calcKey="orderQuantity"
                :headers="['Product Name', 'Date & Time', '	Quantity']" :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderQuantity'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#od-collection">
            <p class="card-header-text-1 text-dark mb-1">Unpaid Collection</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.unpaidCollection.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.unpaidCollection.growth)}`">
                  {{ state.unpaidCollection.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Unpaid Collections" :data="list" calcKey="unpaidCollection"
                :headers="['Product Name', 'Date & Time', '	Amount']" :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderAmount'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#pc-collection">
            <p class="card-header-text-1 text-dark mb-1">Paid Collection</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">${{ state.paidCollection.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.paidCollection.growth)}`">
                  {{ state.paidCollection.growth }}%</p>
              </div>
              <ReusableInventoryAnalytics title="Paid Collections" :data="list" calcKey="paidCollection"
                :headers="['Product Name', 'Date & Time', '	Amount']" :keys="{
                  idKey: '_id',
                  firstKey: 'name',
                  secondKey: 'createdAt',
                  thirdKey: 'orderAmount'
                }" />
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div class="card rounded-4 p-3 cursor-pointer od-analytics-opener" data-id="#cancelled-order-slider">
            <p class="card-header-text-1 text-dark mb-1">Cancelled Orders</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">{{ state.cancelOrders.value }}</p>
              </div>
              <div class="col-lg-4 text-end">
                <p :class="`card-header-text-2 ${getGrowthColor(state.cancelOrders.growth)}`">
                  {{ state.cancelOrders.growth }}%</p>
              </div>
              <ReusableAnalytics title="Cancelled Orders" :data="list" calcKey="cancelledCount" />
            </div>
          </div>
        </div> -->
        <!-- <div class="col-12 mb-3">
          <div class="card rounded-4 p-3">
            <nuxt-link v-if="data?.client" :to="`/clients/edit/${data?.client?._id}`" class="text-blue-1"
              title="Edit Client"><i class="fas fa-pencil"></i></nuxt-link>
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
        </div> -->
        <v-scale-transition hide-on-leave>
          <average-orders v-if="showAverage" :defaultQuery="`&client=${data?.client._id}`" />
        </v-scale-transition>
        <div class="col-12">
          <!-- <div class="card rounded-4 p-3 mb-3"> -->
          <div class="card rounded-4 p-4 mb-4 shadow-sm">
            <div class="row">
              <div class="col-md-5">
                <p class="cc-header-title-1">
                  <img v-if="data?.status.includes('PROGRESS')" src="/images/truck-icon-1.webp" width="36" height="36"
                    alt="Truck" class="mw-100 h-auto me-1" />
                  <img v-else-if="data?.status.includes('CANCELLED')" src="/images/truck-icon-3.webp" width="36"
                    height="36" alt="Truck" class="mw-100 h-auto me-1" />
                  <img v-else-if="data?.status.includes('PENDING')" src="/images/delivery-Bagde-1.svg" width="36"
                    height="36" alt="Truck" class="mw-100 h-auto me-1" />
                  <img v-else-if="data?.status.includes('DELIVERED')" src="/images/truck-icon-2.webp" width="36"
                    height="36" alt="Truck" class="mw-100 h-auto me-1" />
                  {{ data?.address }}
                </p>
              </div>
              <div class="col-md-7 text-end d-flex align-center justify-end">
                <chat-with-person v-if="data?.driver" :orderId="data?._id" :name="data?.driver.fullName" />

                <complaint :defaultQuery="`?order=${data?._id}`" />
                <RescheduleOrder :id="data?._id" :orderData="data" @rescheduleDate="onRescheduleDate" />
                <assign-for-collection :orderId="data?.orderId" :order="data" />
                <create-complaint :driver="data?.driver?._id" :creator="data?.creator?._id" :client="data?.client?._id"
                  :currentDriverName="data?.driver?.fullName" :orderId="data?.orderId" :order="data?._id" />

                <cancel-order v-if="
                  !data?.status.includes('CANCELLED') &&
                  !data?.status.includes('DELIVERED')
                " :id="data?._id" @update="afterCancelOrder" />
                <v-btn outlined large depressed v-if="data?.status.includes('PENDING_ORDER')"
                  class="btn-blue-bordered-1 d-inline-block co-slider-opener mx-1">Edit Order</v-btn>
                <reorder v-if="
                  data?.status.includes('DELIVERED') &&
                  data?.client &&
                  data?.product &&
                  data?.package
                " :payload="{
                  client: data?.client?._id,
                  product: data?.product?._id,
                  package: data?.package,
                  driver: data?.driver?._id,
                }" @update="afterReorder" />
              </div>
            </div>

            <div class="row">
              <nuxt-link v-if="data?.client" :to="`/clients/edit/${data?.client?._id}`" class="text-blue-1"
                title="Edit Client"><i class="fas fa-pencil"></i></nuxt-link>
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
            <span v-if="data?.status.includes('CANCELLED')"
              class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium">This order has been cancelled, {{
                data?.cancelReason }}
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
                        class="dt-type-numeric dt-orderable-asc dt-orderable-desc"
                        aria-label="Order ID: Activate to sort" tabindex="0">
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
                        <span class="dt-column-title" role="button">Order Amount</span><span
                          class="dt-column-order"></span>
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
                      <th v-if="data?.deliveryDate" data-dt-column="5" rowspan="1" colspan="1"
                        class="dt-orderable-asc dt-orderable-desc" aria-label="Reschedule Order: Activate to sort"
                        tabindex="0">
                        <span class="dt-column-title" role="button">Reschedule Order</span><span
                          class="dt-column-order"></span>
                      </th>

                      <th data-dt-column="6" rowspan="1" colspan="1" class="dt-orderable-asc dt-orderable-desc"
                        aria-label="ETA: Activate to sort" tabindex="0">
                        <span class="dt-column-title" role="button">ETA</span><span class="dt-column-order"></span>
                      </th>
                      <th data-dt-column="7" rowspan="1" colspan="1" class="dt-orderable-none"
                        aria-label="Order Status">
                        <span class="dt-column-title">Order Status</span><span class="dt-column-order"></span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="dt-type-numeric dtr-control">
                        <order-information :orderId="data?._id" :text="data?.orderId" @update="updateListIsRequired" />
                      </td>
                      <td>
                        <nuxt-link v-if="data?.driver" :to="'/staffs/drivers/details/' + data?.driver?._id"
                          class="text-decoration-none order-id-text-1 d-block">{{ data?.driver?.fullName }}</nuxt-link>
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
                      <td v-if="data?.deliveryDate">
                        {{ new Date(data?.deliveryDate).toDateString("ca") }} <br />
                      </td>
                      <td>Approximate Arrival<br />{{ data.expectedDeliveryTime ? formatTime(data.expectedDeliveryTime)
                        : "To be calculate" }}</td>
                      <td class="">
                        <span :class="{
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
                          ) || data?.status?.includes('RESCHEDULE'),
                        }">{{ data?.status?.replaceAll("_", " ") }}</span>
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
                <!-- <div class="de-h-timeline mt-2">
                  <div class="de-h-timeline-item">
                    <img v-if="data?.status.includes('DELIVERED')" src="/images/delivery-icon-1-green.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else-if="data?.status.includes('PENDING')" src="/images/delivery-icon-1-blue.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else src="/images/delivery-icon-1.svg" width="40" height="40" alt="icon"
                      class="mw-100 h-auto mb-1" />
                    <p class="timeline-text-1">{{ data?.status.includes("PENDING") ? "Pending"
                      : data?.status.includes("PROGRESS") ? "Delivery Started" : "Delivered" }}</p>
                    <p class="timeline-text-2">
                      {{ data?.deliveryStarted ? moment(new Date(data.deliveryStarted)).format("MM/DD/YYYY, hh:mm A") :
                        '-' }}
                    </p>
                  </div>
                  <div class="de-h-timeline-item" v-for="line in data?.timeline" :key="line._id">
                    <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                      <span :class="{
                        'timeline-item-1-ETA-dot': true,
                        green: data?.status.includes('DELIVERED'),
                        grey: data?.status.includes('PENDING'),
                      }"></span>
                    </div>
                    <p class="timeline-text-1">{{ line.title }}</p>
                  </div>

                  <div class="de-h-timeline-item text-end">
                    <img v-if="data?.status.includes('DELIVERED')" src="/images/delivery-icon-green.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else-if="data?.status.includes('PENDING')" src="/images/delivery-icon-gray.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else-if="data?.status.includes('PROGRESS')" src="/images/delivery-icon-orange.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else src="/images/delivery-icon-gray.svg" width="40" height="40" alt="icon"
                      class="mw-100 h-auto mb-1" />
                    <p class="timeline-text-1">Approximate Arrival</p>
                    <p class="timeline-text-2">{{ data.ETA }}</p>
                  </div>
                </div> -->
                <div class="de-h-timeline mt-2">
                  <div class="de-h-timeline-item">
                    <img v-if="data?.status.includes('DELIVERED')" src="/images/delivery-icon-1-green.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else-if="data?.status.includes('PENDING')" src="/images/delivery-icon-1-blue.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else-if="data?.status.includes('CANCELLED')" src="/images/delivery-icon-1-red.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />

                    <img v-else src="/images/delivery-icon-1.svg" width="40" height="40" alt="icon"
                      class="mw-100 h-auto mb-1" />



                    <p class="timeline-text-1">
                      {{
                        data?.status.includes("PENDING") || data?.status.includes("RESCHEDULE") ? "Pending"
                          : data?.status.includes("PROGRESS") ? "Delivery Started"
                            : data?.status.includes("DELIVERED") ? "Delivery Started"
                              : data?.status.includes("CANCELLED") ? "Delivery Started"
                                : "Unknown Status"
                      }}
                    </p>

                    <p class="timeline-text-2">
                      {{ data?.deliveryStarted ? formatTime(data.deliveryStarted, 'MM/DD/YYYY, hh:mm A') :
                        '-' }}
                    </p>
                  </div>
                  <div class="de-h-timeline-item" v-for="line in data?.timeline" :key="line._id">
                    <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                      <span :class="{
                        'timeline-item-1-ETA-dot': true,
                        green: data?.status.includes('DELIVERED'),
                        grey: data?.status.includes('PENDING'),
                      }"></span>
                    </div>
                    <p class="timeline-text-1">{{ line.title }}</p>
                  </div>

                  <div class="de-h-timeline-item text-end">
                    <img v-if="data?.status.includes('DELIVERED')" src="/images/delivery-icon-green.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else-if="data?.status.includes('PENDING')" src="/images/delivery-icon-gray.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else-if="data?.status.includes('PROGRESS')" src="/images/delivery-icon-orange.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else-if="data?.status.includes('CANCELLED')" src="/images/cancelled-icon-2.svg" width="40"
                      height="40" alt="icon" class="mw-100 h-auto mb-1" />
                    <img v-else src="/images/delivery-icon-gray.svg" width="40" height="40" alt="icon"
                      class="mw-100 h-auto mb-1" />

                    <p class="timeline-text-1">
                      {{ data?.status.includes("CANCELLED")
                        ? data?.status?.replaceAll("_", " ")
                        : data?.status.includes("DELIVERED")
                          ? "Delivered"
                          : "Approximate Arrival" }}
                    </p>
                    <p class="timeline-text-2">
                      {{ data?.status.includes("DELIVERED") || data?.status.includes("CANCELLED")
                        ? formatTime(data.expectedDeliveryTime, 'MM/DD/YYYY, hh:mm A')
                        : formatTime(data.expectedDeliveryTime || data.updatedAt, 'MM/DD/YYYY, hh:mm A') || '-' }}
                    </p>
                  </div>
                </div>
                <show-marker-in-map v-if="data.destinationLocation.coordinates.length" :locations="[
                  {
                    lat: data.destinationLocation.coordinates[1],
                    lng: data.destinationLocation.coordinates[0],
                    name: data.address,
                  },
                ]" />
              </div>
            </div>
          </div>
        </div>

        <!-- <orders-list @order-lists="getOrdersList" v-if="data && data?.client && this.start && this.end"
          :defaultQuery="`&client=${data?.client?._id}&createdAt[gte]=${start}&createdAt[lte]=${end}`" :start="start"
          :end="end" :originalStart="originalStart" :originalEnd="originalEnd" /> -->
        <!-- <v-divider /> -->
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
import moment from 'moment';
import Reschedule from '~/components/Reschedule.vue';
import RescheduleOrder from '~/components/RescheduleOrder.vue';
import { calculateGrowth, growthColor, sumByKey } from '~/utils/utils';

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
      search: "",

      showAverage: false,
      start: null,
      end: null,
      originalStart: null,
      originalEnd: null,
      assignForCollection: false,
      body: {
        payingCollection: 0
      },
      state: {
        totalOrders: {
          value: 0,
          growth: ""
        },
        totalSpending: {
          value: 0,
          growth: ""
        },
        totalQuantity: {
          value: 0,
          growth: ""
        },
        unpaidCollection: {
          value: 0,
          growth: ""
        },
        paidCollection: {
          value: 0,
          growth: ""
        },
        cancelOrders: {
          value: 0,
          growth: ""
        }
      }
    };
  },
  created() {
    this.loadData();
  },
  methods: {
    onRescheduleDate(newDate) {
      this.data.deliveryDate = newDate;
    },
    formatTime(time, format) {
      if (format) {
        return moment(time).format(format);
      }
      return moment(time).format("hh:mm:ss A");
    },
    getGrowthColor(value) {
      return growthColor(value);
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
          name: item?.product.name.map(value => value.name).join(", "),
          cancelledCount: isCancelled ? 1 : 0
        }
      })
      const totalOrders = current.length
      const totalSpending = sumByKey("orderAmount", current)
      const totalQuantity = sumByKey("orderQuantity", current)
      const unpaidCollection = sumByKey("unpaidCollection", current)
      const paidCollection = sumByKey("paidCollection", current)
      const cancelOrders = current.filter((order) => order.status.includes("CANCELLED")).length

      const preTotalOrders = prev.length
      const preTotalSpending = sumByKey("orderAmount", prev)
      const preTotalQuantity = sumByKey("orderQuantity", prev)
      const preUnpaidCollection = sumByKey("unpaidCollection", prev)
      const prePaidCollection = sumByKey("paidCollection", prev)
      const preCancelOrders = prev.filter((order) => order.status.includes("CANCELLED")).length


      const totalOrdersGrowth = calculateGrowth(totalOrders, preTotalOrders);
      const totalSpendingGrowth = calculateGrowth(totalSpending, preTotalSpending);
      const totalQuantityGrowth = calculateGrowth(totalQuantity, preTotalQuantity);
      const unpaidCollectionGrowth = calculateGrowth(unpaidCollection, preUnpaidCollection);
      const paidCollectionGrowth = calculateGrowth(paidCollection, prePaidCollection);
      const cancelOrdersGrowth = calculateGrowth(cancelOrders, preCancelOrders);

      this.state = {
        totalOrders: {
          value: totalOrders,
          growth: totalOrdersGrowth
        },
        totalSpending: {
          value: totalSpending,
          growth: totalSpendingGrowth
        },
        totalQuantity: {
          value: totalQuantity,
          growth: totalQuantityGrowth
        },
        unpaidCollection: {
          value: unpaidCollection,
          growth: unpaidCollectionGrowth
        },
        paidCollection: {
          value: paidCollection,
          growth: paidCollectionGrowth
        },
        cancelOrders: {
          value: cancelOrders,
          growth: cancelOrdersGrowth
        }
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
