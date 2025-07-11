<!-- <template>
  <div>
    <div v-if="loading" class="d-flex align-center justify-center">
      <v-progress-circular indeterminate />
    </div>
    <div class="d-flex align-center justify-space-between my-5">
      <h3>
        Orders
        <span class="text-subtitle-1">({{ items.length }})</span>
      </h3>
      <!-- <reschedule :driver="driver" :defaultQuery="defaultQuery" @update="afterUpdateSchedule" /> -->
    </div>
    <div v-for="item in items" :key="item._id" :class="{ 'blink-active': hoveredOrder === item._id }">
      <div v-for="item in items" :key="item._id" class="pd-item-1 text-left"
        :class="{ 'blink-active': hoveredOrder === item._id }">
        <v-card :to="'/orders/details/' + item._id" flat class="pd-item-opener ml-4" title="Click for More Info">
          <div style="
        position: absolute;
        left: -19px;
        top: 10px;
        z-index: 10;
        width: 16px;
        height: 16px;
        display: flex;
        padding: 2px;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        border-width: 1px;
        border-style: solid;
        font-size: 12px;
        font-weight: 600;
      " :style="{
        'border-color': item.status.includes('DELIVERED') ? '#10B981' :
          item.status.includes('PENDING') ? '#3B82F6' :
            item.status.includes('PROGRESS') ? '#F59E0B' : '#9CA3AF',
        // 'background-color': item.status.includes('DELIVERED') ? '#D1FAE5' :
        //   item.status.includes('PENDING') ? '#DBEAFE' :
        //     item.status.includes('PROGRESS') ? '#FEF3C7' : '#F3F4F6',
        'color': item.status.includes('DELIVERED') ? '#047857' :
          item.status.includes('PENDING') ? '#1E40AF' :
            item.status.includes('PROGRESS') ? '#92400E' : '#6B7280'
      }">
            {{ item.orderSequence }}
          </div>
          <div v-if="index !== items.length - 1" style="
        position: absolute;
        left: -12px;
        top: 20px;
        height: calc(100% - 9px);
        width: 2px;
        border: 1px dotted #e5e7eb;
        z-index: 0;
      "></div>
          <div class="pd-item-icon-holder">
            <img v-if="item.status.includes('DELIVERED')" src="/images/delivery-Bagde-3.svg" width="36" height="36"
              alt="Delivery Truck Icon" />
            <img v-else-if="item.status.includes('PENDING') || item.status.includes('RESCHEDULE')"
              src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
            <img v-else-if="item.status.includes('PROGRESS')" src="/images/delivery-Bagde-2.svg" width="36" height="36"
              alt="Delivery Truck Icon" />
            <img v-else="item.status.includes('CANCELLED')" src="/images/delivery-Bagde-4.svg" width="36" height="36"
              alt="Delivery Truck Icon" />
          </div>
          <div class="pd-item-cntnt-holder">
            <p class="pd-title-1">
              #{{ item.orderId }} {{ item.status?.replaceAll("_", " ") + " " +
                (item?.status.includes("ROLL_OVER") ?
                  "(Late Deliveries)" : "") }}
            </p>
            <p class="pd-text-1">{{ item.address }}</p>
            <p class="pd-text-2">ETA: {{ formatTime(item.expectedDeliveryTime || item.updatedAt, "MM/DD/YYYY, hh:mm A")
              || "-" }}</p>
          </div>
        </v-card>
        <chat-with-person :orderId="item._id" />
      </div>
    </div>
  </div>
</template> -->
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
      <reschedule :driver="driver" :defaultQuery="defaultQuery" @update="afterUpdateSchedule" />
    </div>

    <!-- Single v-for loop with blink class on the main container -->
    <div v-for="(item, index) in items" :key="item._id" class="pd-item-1 text-left"
      :class="{ 'blink-active': hoveredOrder === item._id }">
      <v-card :to="'/orders/details/' + item._id" flat class="pd-item-opener ml-4" title="Click for More Info">
        <!-- Your existing card content -->
        <div style="
          position: absolute;
          left: -19px;
          top: 10px;
          z-index: 10;
          width: 16px;
          height: 16px;
          display: flex;
          padding: 2px;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border-width: 1px;
          border-style: solid;
          font-size: 12px;
          font-weight: 600;
        " :style="{
          'border-color': item.status.includes('DELIVERED') ? '#10B981' :
            item.status.includes('PENDING') ? '#3B82F6' :
              item.status.includes('PROGRESS') ? '#F59E0B' : '#9CA3AF',
          'color': item.status.includes('DELIVERED') ? '#047857' :
            item.status.includes('PENDING') ? '#1E40AF' :
              item.status.includes('PROGRESS') ? '#92400E' : '#6B7280'
        }">
          {{ item.orderSequence }}
        </div>
        <div v-if="index !== items.length - 1" style="
          position: absolute;
          left: -12px;
          top: 20px;
          height: calc(100% - 9px);
          width: 2px;
          border: 1px dotted #e5e7eb;
          z-index: 0;
        "></div>
        <div class="pd-item-icon-holder">
          <img v-if="item.status.includes('DELIVERED')" src="/images/delivery-Bagde-3.svg" width="36" height="36"
            alt="Delivery Truck Icon" />
          <img v-else-if="item.status.includes('PENDING') || item.status.includes('RESCHEDULE')"
            src="/images/delivery-Bagde-1.svg" width="36" height="36" alt="Delivery Truck Icon" />
          <img v-else-if="item.status.includes('PROGRESS')" src="/images/delivery-Bagde-2.svg" width="36" height="36"
            alt="Delivery Truck Icon" />
          <img v-else="item.status.includes('CANCELLED')" src="/images/delivery-Bagde-4.svg" width="36" height="36"
            alt="Delivery Truck Icon" />
        </div>
        <div class="pd-item-cntnt-holder">
          <p class="pd-title-1">
            #{{ item.orderId }} {{ item.status?.replaceAll("_", " ") + " " +
              (item?.status.includes("ROLL_OVER") ?
                "(Late Deliveries)" : "") }}
          </p>
          <p class="pd-text-1">{{ item.address }}</p>
          <p class="pd-text-2">ETA: {{ formatTime(item.expectedDeliveryTime || item.updatedAt, "MM/DD/YYYY, hh:mm A")
            || "-" }}</p>
        </div>
      </v-card>
      <chat-with-person :orderId="item._id" />
    </div>
  </div>
</template>
<script>
import { formatTime } from "~/utils/utils";

export default {
  props: {
    driver: {
      type: String,
      default: "",
    },
    defaultQuery: {
      type: String,
      default: "",
    },
    hoveredOrder: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      formatTime,
      loading: false,
      items: [],
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    afterUpdateSchedule() {
      this.getData();
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order${this.defaultQuery}&orderSequence=true`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.items = response.data.data.sort((a, b) => a.orderSequence - b.orderSequence);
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