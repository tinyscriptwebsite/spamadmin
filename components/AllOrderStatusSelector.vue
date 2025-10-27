<template>
  <v-select
    label="Order Status"
    v-model="selectedOrderStatus"
    class="w-100 rounded-lg pa-0 ma-0"
    outlined
    hide-details
    dense
    background-color="white"
    item-value="value"
    item-text="name"
    :items="orderStatusList"
    :menu-props="{
      nudgeBottom: 10 + 'px',
      zIndex: 999,
      rounded: 'lg',
    }"
  >
  </v-select>
</template>
<script>
export default {
  data() {
    return {
      selectedOrderStatus: "",
      orderStatusList: [
        {
          name: "All Order Status",
          value: "",
        },
        {
          name: "Order In-progress",
          value: "ORDER_IN_PROGRESS",
        },
        {
          name: "In-progress Collection",
          value: "IN_PROGRESS_COLLECTION",
        },
        {
          name: "In-progress Delay",
          value: "IN_PROGRESS_DELAY",
        },
        {
          name: "In-progress Reschedule",
          value: "IN_PROGRESS_RESCHEDULE",
        },
        {
          name: "Pending Order",
          value: "PENDING_ORDER",
        },
        {
          name: "Pending Collection",
          value: "PENDING_COLLECTION",
        },
        {
          name: "Pending Delay",
          value: "PENDING_DELAY",
        },
        {
          name: "Reschedule",
          value: "RESCHEDULED",
        },
        {
          name: "Reschedule Request",
          value: "RESCHEDULE_REQUEST",
        },
        {
          name: "Delivered On-time",
          value: "DELIVERED_ON_TIME",
        },
        {
          name: "Delivered Delayed",
          value: "DELIVERED_DELAYED",
        },
        {
          name: "Delivered Collection",
          value: "DELIVERED_COLLECTION",
        },
        {
          name: "Delivered Reschedule",
          value: "DELIVERED_RESCHEDULE",
        },
        {
          name: "Cancelled by Driver",
          value: "CANCELLED_BY_DRIVER",
        },
        {
          name: "Cancelled by Dispatcher",
          value: "CANCELLED_BY_DISPATCHER",
        },
        {
          name: "Cancelled by Client",
          value: "CANCELLED_BY_CLIENT",
        },
      ],
    };
  },
  watch: {
    selectedOrderStatus(newVal) {
      this.$emit("update", newVal);
    },
  },
};
</script>
