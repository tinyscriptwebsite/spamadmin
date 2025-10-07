<template>
  <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0 mr-2">
    <div class="row gx-2 align-center justify-end">
      <div class="col-2" v-for="(label, status) in statusMap" :key="status">
        <v-card
          rounded="lg"
          class="py-1 px-3 d-flex align-center justify-space-between user-select-none"
          flat
          :class="{
            'bg-grey-lighten-3': selectedStatus === status,
            [`text-${label.color}`]: true,
          }"
          @click="toggleStatus(status)"
        >
          <p class="fw-semibold">{{ label.title }}</p>
          <p class="title-1">{{ total?.[label.key] || 0 }}</p>
        </v-card>
      </div>
    </div>
    <v-dialog v-model="dialog" max-width="1300">
      <v-card>
        <div class="d-flex align-center justify-space-between">
          <v-card-title
            >Destination Info ({{ dialogData?.length }})</v-card-title
          >
          <v-btn icon @click="closeDialog" class="mr-2">
            <v-icon>{{ mdiClose }}</v-icon>
          </v-btn>
        </div>
        <v-list>
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-center font-weight-bold">Order</th>
                  <th class="text-center font-weight-bold">Driver</th>
                  <th class="text-center font-weight-bold">Stop</th>
                  <th class="text-center font-weight-bold">Destination</th>
                  <th class="text-center font-weight-bold">Quantity</th>
                  <th class="text-center font-weight-bold">Phone</th>
                  <th class="text-center font-weight-bold">ETA</th>
                  <th class="text-center font-weight-bold">Delay</th>
                  <th class="text-center font-weight-bold">Status</th>
                  <th class="text-center font-weight-bold">Trip Time</th>
                  <th class="text-center font-weight-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="item in dialogData"
                  :key="item._id"
                  class="text-center"
                >
                  <td class="fw-medium">
                    <nuxt-link
                      :to="`/orders/details/${item._id}`"
                      class="text-black fw-semibold text-decoration-underline"
                      >#{{ item.orderId }}</nuxt-link
                    >
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <nuxt-link
                      :to="`/staffs/drivers/details/${item?.driver?._id}`"
                    >
                      {{ item?.driver?.fullName }} {{ item?.driver?.lastName }}
                    </nuxt-link>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <span v-if="item.status !== 'RESCHEDULE_REQUEST'">
                      {{ item.orderSequence }} of {{ item.outOf }}
                    </span>
                    <span v-else>N/A</span>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <v-tooltip top>
                      <template v-slot:activator="{ on, attrs }">
                        <span v-bind="attrs" v-on="on">
                          {{ formatAddress(item.address).line1 }}<br />
                          {{ formatAddress(item.address).line2 }}
                        </span>
                      </template>
                      {{ item?.address }}
                    </v-tooltip>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    {{ formatWeight(item.orderQuantity) }}
                  </td>
                  <td class="fw-medium text-no-wrap">
                    {{ item.client.phone }}
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <span v-if="item.status !== 'RESCHEDULE_REQUEST'">
                      {{ formatTime(item.expectedDeliveryTime, "hh:mm A") }}
                      <br />
                      {{
                        !item.status.includes("DELIVERED")
                          ? "(in " + item.remainingMinutes + " min)"
                          : ""
                      }}
                    </span>
                    <span v-else>N/A</span>
                  </td>
                  <td
                    class="fw-medium text-no-wrap"
                    v-if="
                      isDelayed(item).isDelay && item.status !== 'RESCHEDULE_REQUEST'
                    "
                  >
                    {{ item.status ? "🔴" : "" }}
                    {{ formatDelay(item) }} <br />
                    {{ item.status ? "Late" : "" }}
                  </td>
                  <td v-else-if="item.status === 'RESCHEDULE_REQUEST'">N/A</td>
                  <td class="fw-medium text-no-wrap" v-else>🟢 On Time</td>
                  <td class="fw-medium text-no-wrap">
                    <template v-if="item.status !== 'RESCHEDULE_REQUEST'">
                      <span
                        :class="{
                          'badge badge-red-1':
                            item.status?.includes('CANCELLED'),
                          'badge badge-yellow-1':
                            item.status?.includes('PROGRESS'),
                          'badge badge-green-1':
                            item.status?.includes('DELIVERED'),
                          'badge badge-blue-1':
                            item.status?.includes('PENDING'),
                          'badge badge-cyan-1':
                            item.status?.includes('RESCHEDULED'),
                        }"
                      >
                        {{  isDelayed(item).isDelay &&
                        item.status === EOrderStatus?.PENDING_ORDER
                          ? "PENDING DELAY"
                          : item.status?.replaceAll("_", " ") }}
                      </span>
                    </template>

                    <template v-else>
                      <reschedule-order
                        @update="closeDialog"
                        :id="item?._id"
                        :orderData="item"
                        @rescheduleDate="closeDialog"
                        :showDefaultButton="false"
                      >
                        <template #trigger="{ open }">
                          <v-tooltip top>
                            <template
                              v-slot:activator="{
                                on: tooltipOn,
                                attrs: tooltipAttrs,
                              }"
                            >
                              <span
                                v-bind="tooltipAttrs"
                                v-on="tooltipOn"
                                class="badge badge-purple-1 clickable-badge"
                                style="cursor: pointer; max-width: 100%"
                                @click="open"
                              >
                                {{ item?.status?.replaceAll("_", " ") }}
                              </span>
                            </template>
                            <span>{{
                              item?.rescheduleReason ||
                              "Click to handle reschedule request"
                            }}</span>
                          </v-tooltip>
                        </template>
                      </reschedule-order>
                    </template>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <span v-if="item.status.includes('DELIVERED')">
                      {{ calculateDeliveryTime(item) || "N/A" }} <br />
                      (Arrived
                      {{ formatTime(item?.deliveredAt, "hh:mm A") || "N/A" }})
                    </span>
                    <span v-else>N/A</span>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <v-btn
                      icon
                      style="cursor: pointer"
                      v-if="item.status !== 'RESCHEDULE_REQUEST'"
                      @click="showOrderInfo(item)"
                    >
                      <i class="fa-solid fa-up-right-from-square"></i>
                    </v-btn>
                    <v-btn icon style="cursor: pointer" v-else>
                      <nuxt-link
                        to="/orders/rescheduling-requests"
                        style="cursor: pointer"
                        ><i
                          class="fa-solid fa-up-right-from-square"
                          style="color: gray"
                        ></i
                      ></nuxt-link>
                    </v-btn>
                    <v-btn icon style="cursor: pointer" @click="viewETA(item)">
                      <i class="fa-solid fa-map"></i>
                    </v-btn>
                    <v-btn icon style="cursor: pointer">
                      <i class="fa-solid fa-phone"></i>
                    </v-btn>
                  </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
        </v-list>
      </v-card>
    </v-dialog>
    <OrderInformation
      v-if="orderInfo !== null && orderInfo?._id && orderInfo?.orderId"
      :key="orderInfo?._id"
      :useSingleDrawer="true"
      :id="orderInfo?._id"
      :text="orderInfo.orderId"
      @close="clearOrderInfo"
      :driversList="driversList"
      :driverId="orderInfo?.driver?._id"
      :lastTotalMinutes="totalMinutesMap[orderInfo.orderId]"
      @open-chat="OpenExternalChat"
    />

    <ExternalChat
      v-model="showExternalChat"
      :orderId="currentChatOrderId"
      :driverName="currentChatDriverName"
    />
  </div>
</template>

<script>
import { mdiClose, mdiMap } from "@mdi/js";
import { EOrderStatus } from "~/utils/tyeps";
import {
  formatAddress,
  formatDelay,
  formatTime,
  formatWeight,
  isDelayed,
} from "~/utils/utils";

export default {
  props: {
    total: {
      type: Object,
      default: () => ({}),
    },
    orders: {
      type: Array,
      default: () => [],
    },
    driversList: {
      type: Array,
      default: () => [],
    },
    lastTotalMinutesMap: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      dialog: false,
      dialogData: [],
      orderInfo: null,
      formatTime,
      formatDelay,
      EOrderStatus,
      formatAddress,
      isDelayed,
      formatWeight,
      mdiClose,
      mdiMap,
      selectedStatus: null,
      totalMinutesMap: this.lastTotalMinutesMap,
      statusMap: {
        RESCHEDULE_REQUEST: {
          title: "Request",
          color: "purple-1",
          key: "rescheduleRequest",
        },
        RESCHEDULED: {
          title: "Rescheduled",
          color: "cyan-1",
          key: "rescheduled",
        },
        PENDING: { title: "Pending", color: "blue-1", key: "pending" },
        PROGRESS: {
          title: "In-Progress",
          color: "orange-1",
          key: "inProgress",
        },
        DELIVERED: { title: "Delivered", color: "green-1", key: "delivered" },
        CANCELLED: { title: "Cancelled", color: "red-1", key: "cancelled" },
      },
      showExternalChat: false,
      currentChatOrderId: "",
      currentChatDriverName: "",
    };
  },
  watch: {
    dialog(val) {
      if (!val) {
        this.selectedStatus = null;
        this.dialogData = [];
        this.$emit("update", null);
      }
    },
  },
  methods: {
    viewETA(payload) {
      this.dialog = false;
      this.$emit("open-map", payload);
    },
    OpenExternalChat(payload) {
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
      if (minutes > 0 || hours === 0) result += `${minutes} min`;

      return result.trim();
    },
    showOrderInfo(item) {
      this.orderInfo = {
        ...item,
        lastTotalMinutes: this.lastTotalMinutesMap[item.orderId] || 0,
      };
      this.dialogData = null;
      this.dialog = false;
    },
    onRescheduleDate(rescheduleData) {
      // Handle the reschedule date event
      console.log("Reschedule date selected:", rescheduleData);
    },
    clearOrderInfo(item) {
      this.orderInfo = null;
      this.dialogData = null;
      this.dialog = false;
      this.showExternalChat = false;
    },
    toggleStatus(status) {
      if (this.selectedStatus === status) {
        this.selectedStatus = null;
        this.dialog = false;
        this.dialogData = [];
        this.$emit("update", null);
      } else {
        this.selectedStatus = status;
        this.openDialogWithFilteredData(status);
      }
    },
    openDialogWithFilteredData(status) {
      const filtered = this.orders.filter((order) =>
        status === "RESCHEDULED"
          ? order.status === status
          : order.status.includes(status)
      );
      // Step 3: add `outOf` field for each driver
      const withOutOf = filtered.map((order) => {
        // count all pending + rescheduled orders of this driver
        const outOf = this.orders.filter(
          (o) =>
            o.driver?._id === order.driver?._id &&
            o.status !== "RESCHEDULE_REQUEST"
        ).length;

        return {
          ...order,
          outOf,
        };
      });
      if (!filtered.length) return;
      this.dialog = true;
      this.$emit("update", status);
      this.dialogData = withOutOf;
    },
    closeDialog() {
      this.selectedStatus = null;
      this.dialog = false;
      this.dialogData = [];
      this.$emit("update", null);
    },
  },
};
</script>
