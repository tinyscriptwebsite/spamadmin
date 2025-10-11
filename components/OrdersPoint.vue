<template></template>

<script>
export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
    driver: {
      type: String,
      default: "",
    },
    postalCode: {
      type: String,
      default: "",
    },
    city: {
      type: String,
      default: "",
    },
    id: {
      type: String,
      default: "",
    },
    orderId: {
      type: Number,
      default: null,
    },
    client: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      items: [],
      page: 1,
      limit: 100,
    };
  },
  fetch() {
    this.getData();
  },
  watch: {
    defaultQuery(newVal) {
      this.page = 1;
      this.getData();
    },
    driver(newVal) {
      this.page = 1;
      this.getData();
    },
    city(newVal) {
      this.page = 1;
      this.getData();
    },
    postalCode(newVal) {
      this.page = 1;
      this.getData();
    },
    client(newVal) {
      this.page = 1;
      this.getData();
    },
    orderId(newVal) {
      this.page = 1;
      this.getData();
    },
  },
  methods: {
    async getData() {
      try {
        let url = `/api/v1/order?${this.defaultQuery}&deleted=false&orderSequence=true&page=${this.page}&limit=${this.limit}&sort=createdAt&fields=expectedDeliveryTime,assignForCollectionAt,rescheduledAt,startingDelay,destinationLocation,status,destination,order,orderSequence,orderId,address,ETA,ETADuration,ETAValue,ETADelay,createdAt,driverPointHistory,deliveredAt,deliveryStarted,city,remainingMinutes,orderQuantity`;
        if (this.driver?.length > 0) url += `&driver=${this.driver}`;
        if (this.city?.length > 0) url += `&city=${this.city}`;
        if (this.postalCode?.length > 0)
          url += `&destination=${this.postalCode}`;
        if (this.client?.length > 0) url += `&client=${this.client}`;
        if (this.orderId !== null) url += `&orderId=${this.orderId}`;
        if (this.id?.length > 0 && this.id !== "-") url += `&_id=${this.id}`;

        const { data } = await this.$axios({
          url,
          method: "get",
          timeout: 10000,
        });
        if (data.status) {
          this.$emit(
            "points",
            data.data.sort((a, b) => b.ETAValue - a.ETAValue)
          );
          if (data.data.length === this.limit)
            setTimeout(() => {
              this.nextPage();
            }, 1000);
          else this.$emit("complete", true);
        } else if (data.message) this.$root.Notification.error(data.message);
      } catch (e) {
        if (e?.response?.data?.message) {
          console.error(e?.response?.data?.message);
        } else {
          console.error(e);
        }
      }
    },
    nextPage() {
      this.page += 1;
      this.getData();
    },
  },
};
</script>
