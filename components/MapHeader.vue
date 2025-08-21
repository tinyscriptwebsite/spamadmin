<template>
  <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0 mr-2">
    <div class="row gx-2 align-center justify-end">
      <div class="col-2" v-for="(label, status) in statusMap" :key="status">
        <v-card
          rounded="lg"
          class="py-1 px-3 d-flex align-center justify-space-between"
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
    <v-dialog v-model="dialog" max-width="1100">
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
                  <th class="text-center font-weight-bold">Duration</th>
                  <th class="text-center font-weight-bold">Delivery Time</th>
                  <th class="text-center font-weight-bold">Driver</th>
                  <th class="text-center font-weight-bold">ETA</th>
                  <th class="text-center font-weight-bold">Late by</th>
                  <th class="text-center font-weight-bold">Destination</th>
                  <th class="text-center font-weight-bold">Status</th>
                  <th class="text-center font-weight-bold">Details</th>
                  <th class="text-center font-weight-bold">View Route</th>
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
                  <!-- <td class="fw-medium text-no-wrap">{{ item.distance }}</td> -->
                  <td class="fw-medium text-no-wrap">{{ item.ETADuration }}</td>
                  <td class="fw-medium text-no-wrap">
                    {{ calculateDeliveryTime(item) || "-" }}
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <nuxt-link
                      :to="`/staffs/drivers/details/${item?.driver?._id}`"
                    >
                      {{ item?.driver?.fullName }}
                    </nuxt-link>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    {{ formatTime(item.expectedDeliveryTime) }}
                  </td>
                  <td
                    class="fw-medium text-no-wrap"
                    v-if="isDelayed(item) && formatDelay(item)"
                  >
                    {{ isDelayed(item) && formatDelay(item) }}
                  </td>
                  <td class="fw-medium text-no-wrap" v-else>-</td>
                  <!-- <td class="fw-medium text-no-wrap">{{ item.address }}</td> -->
                  <td class="fw-medium text-no-wrap">{{ item.destination }}</td>
                  <td class="fw-medium text-no-wrap">
                    <span
                      v-if="item.status !== 'RESCHEDULE_REQUEST'"
                      :class="{
                        'badge badge-red-1': item.status?.includes('CANCELLED'),
                        'badge badge-purple-1':
                          item.status?.includes('RESCHEDULE_REQUEST'),
                        'badge badge-yellow-1':
                          item.status?.includes('PROGRESS'),
                        'badge badge-green-1':
                          item.status?.includes('DELIVERED'),
                        'badge badge-blue-1':
                          item.status?.includes('PENDING') ||
                          item.status?.includes('RESCHEDULED'),
                      }"
                    >
                      {{ item.status?.replaceAll("_", " ") }}</span
                    >
                    <v-tooltip v-if="item.status === 'RESCHEDULE_REQUEST'" top>
                      <template v-slot:activator="{ on, attrs }">
                        <span
                          style="max-width: 100%"
                          v-bind="attrs"
                          v-on="on"
                          :class="{
                            'badge badge-purple-1':
                              item.status?.includes('RESCHEDULE_REQUEST'),
                          }"
                          >{{ item?.status?.replaceAll("_", " ") }}
                        </span>
                      </template>
                      <span class="d-inline-block text-truncate">
                        {{ item?.rescheduleReason }}
                      </span>
                    </v-tooltip>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <i
                      v-if="item.status !== 'RESCHEDULE_REQUEST'"
                      @click="showOrderInfo(item)"
                      class="fa-solid fa-up-right-from-square"
                    ></i>
                    <nuxt-link
                      v-else
                      to="/orders/rescheduling-requests"
                      class="text-black"
                      ><i class="fa-solid fa-up-right-from-square"></i
                    ></nuxt-link>
                  </td>
                  <td class="fw-medium text-no-wrap">
                    <v-btn small @click="viewETA(item)" color="primary"
                      >View Route</v-btn
                    >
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
import { mdiClose } from "@mdi/js";
import { formatTime } from "~/utils/utils";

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
      mdiClose,
      selectedStatus: null,
      totalMinutesMap: this.lastTotalMinutesMap,
      statusMap: {
        RESCHEDULE_REQUEST: {
          title: "Request",
          color: "purple-1",
          key: "rescheduleRequest",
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
    isDelayed(order) {
      return (
        order.status === "IN_PROGRESS_DELAY" ||
        order.status === "DELIVERED_DELAYED"
      );
    },
    formatDelay(item) {
      if (!item) return "";

      if (
        item.status === "DELIVERED_DELAYED" &&
        item.deliveredAt &&
        item.expectedDeliveryTime
      ) {
        const diffMs =
          new Date(item.deliveredAt) - new Date(item.expectedDeliveryTime);
        if (diffMs <= 0) return "0 min";

        const totalMinutes = Math.floor(diffMs / 60000);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;

        let result = "";
        if (hours > 0) result += `${hours} hr `;
        if (minutes > 0) result += `${minutes} min`;
        return result.trim();
      }

      if (item.status === "IN_PROGRESS_DELAY" && item.ETADelay) {
        return item.ETADelay + " min";
      }

      return ""; // fallback
    },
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
        this.$emit("refresh-data", status);
        this.openDialogWithFilteredData(status);
      }
    },
    openDialogWithFilteredData(status) {
      const filtered = this.orders.filter((order) =>
        status === "PENDING"
          ? order.status.includes("PENDING") ||
            order.status.includes("RESCHEDULED")
          : order.status.includes(status)
      );
      this.dialogData = filtered;
      if (!filtered.length) return;
      this.dialog = true;
      this.$emit("update", status);
      this.dialogData = filtered;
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
