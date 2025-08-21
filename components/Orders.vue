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
          v-if="item.status === 'RESCHEDULE_REQUEST'"
          style="
            position: absolute;
            left: -19px;
            top: 10px;
            z-index: 10;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background-color: #3b82f6; /* fill */
            border: 1px solid #3b82f6; /* same colour border */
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
              : item.status.includes('PENDING') ||
                item.status.includes('RESCHEDULED')
              ? '#3B82F6'
              : item.status.includes('PROGRESS')
              ? '#F59E0B'
              : item.status.includes('CANCELLED')
              ? '#EF4444'
              : item.status.includes('RESCHEDULE_REQUEST')
              ? '#EF4444'
              : '#9CA3AF',
            color: item.status.includes('DELIVERED')
              ? '#047857'
              : item.status.includes('PENDING') ||
                item.status.includes('RESCHEDULED')
              ? '#1E40AF'
              : item.status.includes('PROGRESS')
              ? '#92400E'
              : item.status.includes('CANCELLED')
              ? '#EF4444'
              : item.status.includes('RESCHEDULE_REQUEST')
              ? purpleColor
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
            src="/images/delivery-Bagde-3.svg"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
          <img
            v-else-if="
              item.status.includes('PENDING') ||
              item.status.includes('RESCHEDULE')
            "
            src="/images/delivery-Bagde-1.svg"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
          <img
            v-else-if="item.status.includes('PROGRESS')"
            src="/images/delivery-Bagde-2.svg"
            width="36"
            height="36"
            alt="Delivery Truck Icon"
          />
          <img
            v-else="item.status.includes('CANCELLED')"
            src="/images/delivery-Bagde-4.svg"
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
            <span v-if="isDelayed(item) && formatDelay(item)">
              (Late by {{ formatDelay(item) }})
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
import { formatTime, getPriority, calculateLateTime } from "~/utils/utils";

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
      loading: false,
      items: [],
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    isDelayed(order) {
      return (
        order.status === "IN_PROGRESS_DELAY" ||
        order.status === "DELIVERED_DELAYED" ||
        order.ETADelay > 0 ||
        new Date(order.driver.blinkingDate).getTime() + 5 * 60 * 1000 <
          new Date().getTime()
      );
    },
    formatDelay(item) {
      if (!item) return "";
      else if (
        (item.status === "DELIVERED_DELAYED" || item.ETADelay > 0) &&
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
      } else if (item.status === "IN_PROGRESS_DELAY" || item.ETADelay) {
        return this.calculateLateTime(item.ETADelay) + " min";
      } else if (
        item.status.includes("PENDING") ||
        item.status === "RESCHEDULED"
      ) {
        if (item?.driver?.blinkingDate) {
          const diffMs =
            new Date().getTime() -
            new Date(item.driver.blinkingDate).getTime() +
            5 * 60 * 1000;
          if (diffMs <= 0) return "";
          const totalMinutes = Math.floor(diffMs / 60000);
          const hours = Math.floor(totalMinutes / 60);
          const minutes = totalMinutes % 60;
          let result = "";
          if (hours > 0) result += `${hours} hr `;
          if (minutes > 0) result += `${minutes} min`;
          return result.trim();
        }
        return "";
      }

      return ""; // fallback
    },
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
