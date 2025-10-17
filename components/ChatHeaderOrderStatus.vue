<template>
  <div>
    <v-progress-circular v-if="loading" indeterminate />
    <div v-else-if="data" class="mcph-right">
      <p class="mcph-right-text-1">
        <order-information
          :driverId="data.driver._id"
          :value="data.driver._id"
          :driversList="[data.driver]"
          :id="data._id"
          :text="data.orderId"
          @update="afterUpdate"
        />
        <span
          :class="`${
            data.status.includes('PROGRESS') ? 'text-orange-1' : ''
          } ms-1`"
          >{{
            isDelayed(data) &&
            data.status === EOrderStatus?.PENDING_ORDER
              ? "PENDING DELAY"
              : data?.status?.replaceAll("_", " ")
          }}</span
        >
      </p>
      <p class="mcph-right-text-1 opacity-75">
        ETA: {{ formatTime(data?.expectedDeliveryTime) || "-" }}
      </p>
    </div>
  </div>
</template>

<script>
import { EOrderStatus } from "~/utils/tyeps";
import { formatTime, isDelayed } from "~/utils/utils";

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
      isDelayed,
      loading: false,
      data: undefined,
      EOrderStatus,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    afterUpdate() {
      this.getData();
    },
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
