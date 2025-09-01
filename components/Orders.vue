<template>
  <div>
    <div v-if="loading" class="d-flex align-center justify-center">
      <v-progress-circular indeterminate />
    </div>
    <div class="d-flex align-center justify-space-between my-5">
      <h3>
        Orders
        <span class="text-subtitle-1">({{ items.length }})</span>
      </h3>
    </div>

    <!-- Single v-for loop with blink class on the main container -->
    <div
      v-for="(item, index) in items"
      :key="item._id"
      class="pd-item-1 text-left"
      :class="{
        'blink-active':
          hoveredOrder === item._id || (isBlink && item._id === items[0]?._id),
      }"
    >
      <v-card
        :to="'/orders/details/' + item._id"
        flat
        class="pd-item-opener ml-4"
        title="Click for More Info"
      >
        <!-- Your existing card content -->
        <!-- Blue filled circle for RESCHEDULED -->
        <div
          v-if="
            item.status === 'RESCHEDULE_REQUEST' || item.status === 'PROGRESS'
          "
          style="
            position: absolute;
            left: -19px;
            top: 10px;
            z-index: 10;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background-color: #e5e7eb; /* fill */
          "
        ></div>

        <div
          v-else
          style="
            position: absolute;
            left: -19px;
            top: 10px;
            z-index: 10;
            width: 16px;
            height: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: 600;
            border: 1px solid;
            border-radius: 50%;
          "
          :style="{
            borderColor: item.status.includes('DELIVERED')
              ? '#10B981'
              : item.status.includes('PENDING')
              ? '#3B82F6'
              : item.status.includes('PROGRESS')
              ? '#F59E0B'
              : item.status.includes('CANCELLED')
              ? '#EF4444'
              : item.status.includes('RESCHEDULE_REQUEST')
              ? '#EF4444'
              : item.status.includes('RESCHEDULED')
              ? '#17bcb9'
              : '#9CA3AF',
            color: item.status.includes('DELIVERED')
              ? '#047857'
              : item.status.includes('PENDING')
              ? '#1E40AF'
              : item.status.includes('PROGRESS')
              ? '#92400E'
              : item.status.includes('CANCELLED')
              ? '#EF4444'
              : item.status.includes('RESCHEDULE_REQUEST')
              ? '#9c27b0'
              : item.status.includes('RESCHEDULED')
              ? '#17bcb9'
              : '#6B7280',
          }"
        >
          {{ !item?.status?.includes("PROGRESS") ? item.orderSequence : "" }}
        </div>

        <div
          v-if="index !== items.length - 1"
          style="
            position: absolute;
            left: -12px;
            top: 20px;
            height: calc(100% - 9px);
            width: 2px;
            border: 1px dotted #e5e7eb;
            z-index: 0;
          "
        ></div>

        <div class="pd-item-icon-holder">
          <img
            v-if="item.status.includes('DELIVERED')"
            :src="getDeliveryBadgeIcon(item.status)"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
          <img
            v-else-if="item.status.includes('PENDING')"
            :src="getDeliveryBadgeIcon(item.status)"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
          <img
            v-else-if="item.status.includes('RESCHEDULED')"
            :src="getDeliveryBadgeIcon(item.status)"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
          <img
            v-else-if="item.status.includes('RESCHEDULE_REQUEST')"
            :src="getDeliveryBadgeIcon(item.status)"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
          <img
            v-else-if="item.status.includes('PROGRESS')"
            :src="getDeliveryBadgeIcon(item.status)"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
          <img
            v-else="item.status.includes('CANCELLED')"
            :src="getDeliveryBadgeIcon(item.status)"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
        </div>
        <div class="pd-item-cntnt-holder">
          <p class="pd-title-1">
            #{{ item.orderId }}
            {{
              item.status?.replaceAll("_", " ") +
              " " +
              (item?.status.includes("ROLL_OVER") ? "(Late Deliveries)" : "")
            }}
            <span v-if="isDelayed(item)">
              (Late by {{ formatDelay(item, items) }})
            </span>
          </p>
          <p class="pd-text-1">{{ item.address }}</p>
          <p class="pd-text-2">
            ETA:
            {{
              item.expectedDeliveryTime
                ? formatTime(item.expectedDeliveryTime, "MM/DD/YYYY, hh:mm A")
                : formatTime(item.updatedAt, "MM/DD/YYYY, hh:mm A")
            }}
            <span
              class="pd-text-2"
              v-if="item.isScheduled === true && item.deliveryDate"
            >
              (Rescheduled: {{ formatTime(item.deliveryDate, "hh:mm A") }})
            </span>
          </p>
        </div>
      </v-card>
      <!-- <chat-with-person :orderId="item._id" /> -->
      <a
        @click="onChatClick(item)"
        class="me-1 d-inline-block"
        title="Chat with Driver"
        ><img
          src="/images/chat-icon.svg"
          alt="complaint"
          width="24"
          height="24"
          class="mw-100 h-auto"
      /></a>
    </div>
  </div>
</template>
<script>
import {
  formatTime,
  getPriority,
  calculateLateTime,
  isDelayed,
  formatDelay,
  purpleColor,
  getDeliveryBadgeIcon,
} from "~/utils/utils";

export default {
  props: {
    driver: {
      type: String,
      default: "",
    },
    isBlink: {
      type: Boolean,
      default: false,
    },
    defaultQuery: {
      type: String,
      default: "",
    },
    hoveredOrder: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      formatTime,
      calculateLateTime,
      getDeliveryBadgeIcon,
      formatDelay,
      isDelayed,
      loading: false,
      items: [],
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    onChatClick(item) {
      this.$emit("open-chat", item);
    },
    afterUpdateSchedule() {
      this.getData();
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order${this.defaultQuery}&orderSequence=true&deleted=false`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            const sortedByStatus = response.data.data.sort((a, b) => {
              return getPriority(a.status) - getPriority(b.status);
            });

            const progressOrders = sortedByStatus.filter((item) =>
              item.status.includes("PROGRESS")
            );
            const pendingAndRescheduleOrders = sortedByStatus.filter(
              (item) =>
                item.status.includes("PENDING") || item.status === "RESCHEDULED"
            );
            const RescheduleRequestOrders = sortedByStatus.filter(
              (item) => item.status === "RESCHEDULE_REQUEST"
            );
            const deliveredAndCancelledOrders = sortedByStatus
              .filter(
                (item) =>
                  item.status.includes("DELIVERED") ||
                  item.status.includes("CANCELLED")
              )
              .sort((a, b) => a.orderSequence - b.orderSequence);
            const pendingAndRescheduleOrdersSortedAccordingToEta =
              pendingAndRescheduleOrders.sort(
                (a, b) => a.orderSequence - b.orderSequence
              );
            this.items = [
              ...progressOrders,
              ...pendingAndRescheduleOrdersSortedAccordingToEta,
              ...RescheduleRequestOrders,
              ...deliveredAndCancelledOrders,
            ];

            this.$emit("update", this.items);
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          // this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>
<style>
/* Blinking animation */
@keyframes blink {
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.6;
    box-shadow: 0 0 10px rgba(255, 200, 0, 0.7);
  }

  100% {
    opacity: 1;
  }
}

.blink-active {
  animation: blink 1s ease-in-out infinite;
  transition: all 0.3s ease;
  background-color: rgba(255, 236, 174, 0.3) !important;
}
</style>
