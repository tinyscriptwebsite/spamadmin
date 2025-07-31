<template>
  <v-card flat class="transparent d-flex align-center justify-center" min-height="150">
    <v-progress-circular v-if="loading" indeterminate color="amber" />
    <div v-else class="chat-order-infos pb-3 mb-3 border-bottom">
      <div class="order-status-bar d-flex justify-content-between">
        <p class="order-status-text-1">ETA: {{ formatTime(data?.expectedDeliveryTime) }}</p>
        <!-- <p :class="{
          'order-status-text-2': true,
          'blue--text': data?.status?.includes('PENDING'),
          'orange--text': data?.status?.includes('PROGRESS'),
          'green--text': data?.status?.includes('DELIVERED'),
          'red--text': data?.status?.includes('CANCELLED'),
        }">
          {{ data?.status?.replaceAll("_", " ") }}
        </p> -->
      </div>
      <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Driver Name 1" aria-valuenow="25"
        aria-valuemin="0" aria-valuemax="100" style="height: 8px">
        <div v-if="data?.status?.includes('PENDING') || data?.status?.includes('RESCHEDULE')" class="progress-bar rounded-4" style="width: 0%"></div>
        <div v-else-if="data?.status?.includes('PROGRESS')" :class="['progress-bar', 'rounded-4', 'bg-orange-1']"
          :style="{ width: progressPercentage }"></div>
        <div v-else-if="data?.status?.includes('DELIVERED')" class="progress-bar rounded-4 bg-green-1"
          style="width: 100%"></div>
        <div v-else-if="data?.status?.includes('CANCELLED')" class="progress-bar rounded-4 bg-red-1"
          style="width: 100%"></div>
      </div>
      <p class="order-status-text-1 opacity-50 mt-1">
        {{ data?.address }}
      </p>
      <div class="di-quick-stats row g-2 mt-1">
        <div class="col-6">
          <div class="di-quick-stat-col bg-white">
            <p class="di-qs-title-1">Order Quantity</p>
            <p class="di-qs-text-1">{{ data?.orderQuantity }}gm</p>
          </div>
        </div>
        <div class="col-6">
          <div class="di-quick-stat-col bg-white">
            <p class="di-qs-title-1">Order Amount</p>
            <p class="di-qs-text-1">${{ data?.orderAmount }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="di-quick-stat-col bg-white">
            <p class="di-qs-title-1">Received Amount</p>
            <p class="di-qs-text-1">{{ data?.receivedAmount }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="di-quick-stat-col bg-white">
            <p class="di-qs-title-1">Unpaid Collection</p>
            <p class="di-qs-text-1">{{ data?.unpaidCollection }}</p>
          </div>
        </div>
        <div class="col-12">
          <div class="di-quick-stat-col bg-white">
            <p class="di-qs-title-1">Paid Collection</p>
            <p class="di-qs-text-1">{{ data?.paidCollection }}</p>
          </div>
        </div>
      </div>
    </div>
  </v-card>
</template>

<script>
import { formatTime } from '~/utils/utils';

export default {
  props: {
    orderId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      formatTime,
      loading: false,
      data: undefined,
    };
  },
  mounted() {
    this.getData();
  },
  computed: {
    progressWidth() {
      const totalMinutes = Math.floor(data.ETAValue / 60);
      const remainingMinutes = data.remainingMinutes || 0;
      const elapsedMinutes = totalMinutes - remainingMinutes;
      // Avoid divide-by-zero
      progressPercentage = totalMinutes > 0
        ? Math.min(Math.max((elapsedMinutes / totalMinutes) * 100, 0), 100)
        : 0;
      return progressPercentage
    }
  },
  methods: {
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/${this.orderId}`,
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
