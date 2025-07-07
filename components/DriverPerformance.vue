<template>
  <v-card flat class="rounded-4 p-3 h-100">
    <div class="card-header-1 row align-items-center">
      <div class="col-8">
        <p class="title-2">Driver Performance</p>
      </div>
      <div class="col-4">
        <nuxt-link to="/staffs/drivers"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0">View All</nuxt-link>
      </div>
    </div>
    <div class="cc-body-1 mt-3 msa-table-holder">
      <nuxt-link v-for="item in items" :key="item.driverId" :to="`/staffs/drivers/details/${item?.driverId}`"
        class="drper-item">
        <div class="drper-item-dp-holder">
          <img v-if="item.driver?.avatar" :src="`http://api.spamadmin.cloud/files/${item.driver?.avatar}`"
            :alt="item?.driver?.fullName" width="54" height="54" class="object-fit-cover w-100 h-100" />
          <img v-else src="/images/user-placeholder.webp" :alt="item?.driver?.fullName" width="54" height="54"
            class="object-fit-cover w-100 h-100" />
        </div>
        <div class="drper-item-cntnt-holder-1">
          <p class="text-3 drper-item-title-1">{{ item?.driver?.fullName }}</p>
          <p class="drper-item-title-2">
            {{ formatTimeWithMoment(item.taskTimeInSeconds) }} online
          </p>
        </div>
        <div class="drper-item-cntnt-holder-2 text-end">
          <p class="text-3 text-end">{{ item.delivered }} deliveries</p>
          <p class="drper-item-title-2">${{ item.collected }} collected</p>
        </div>
      </nuxt-link>
    </div>
  </v-card>
</template>

<script>
import moment from "moment";
export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
    originalStart: {
      type: String,
      default: "",
    },
    originalEnd: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      items: [],
      allItems: [],
    };
  },

  mounted() {
    this.getData();
  },
  watch: {
    defaultQuery(newVal) {
      this.getData();
    },
  },
  methods: {
    formatTimeWithMoment(seconds) {
      const duration = moment.duration(seconds, "seconds"); // تبدیل ثانیه به duration

      const hours = String(Math.floor(duration.asHours())).padStart(2, '0'); // گرفتن ساعت‌ها
      const minutes = String(duration.minutes()).padStart(2, '0'); // گرفتن دقیقه‌ها
      const remainingSeconds = String(duration.seconds()).padStart(2, '0'); // گرفتن ثانیه‌ها

      return `${hours}:${minutes}:${remainingSeconds}`;
    },
    async getData() {
      this.items = [];
      this.loading = true;
      try {
        const { data } = await this.$axios({
          url: `/api/v1/dashboard/driver-performance${this.defaultQuery}`,
          method: "get",
        });

        this.loading = false;
        if (data.status) {
          const allItems = data.data;

          // Group by driverId + created date
          const groupedMap = {};

          allItems.forEach(entry => {
            const dateKey = new Date(entry.createdAt).toISOString().split('T')[0]; // e.g., '2025-07-03'
            const groupKey = `${entry.driverId}-${dateKey}`;

            if (!groupedMap[groupKey]) {
              groupedMap[groupKey] = {
                driverId: entry.driverId,
                driver: entry.driver,
                date: dateKey,
                delivered: 0,
                collected: 0,
                taskTimeInSeconds: 0,
              };
            }

            groupedMap[groupKey].delivered += entry.delivered || 0;
            groupedMap[groupKey].collected += entry.collected || 0;
            groupedMap[groupKey].taskTimeInSeconds += entry.taskTimeInSeconds || 0;
          });

          // Filter by originalStart / originalEnd
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          originalStart.setHours(0, 0, 0, 0);
          originalEnd.setHours(23, 59, 59, 999);

          const filtered = Object.values(groupedMap).filter(item => {
            const itemDate = new Date(item.date);
            return itemDate >= originalStart && itemDate <= originalEnd;
          });

          this.items = filtered;

        } else if (data.message) {
          this.$root.Notification.error(data.message);
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    }

    // async getData() {
    //   this.items = [];
    //   this.loading = true;
    //   try {
    //     const { data } = await this.$axios({
    //       url: `/api/v1/dashboard/driver-performance${this.defaultQuery}`,
    //       method: "get",
    //     });
    //     this.loading = false;
    //     if (data.status) {
    //       this.allItems = data.data;
    //       const originalStart = new Date(this.originalStart);
    //       const originalEnd = new Date(this.originalEnd);
    //       originalStart.setHours(0, 0, 0, 0);
    //       originalEnd.setHours(23, 59, 59, 999);
    //       this.items = this.allItems.filter(order => {

    //         const createdAt = new Date(order.createdAt);
    //         return createdAt >= originalStart && createdAt <= originalEnd;
    //       });
    //       console.log("this.items", this.items);
    //       const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);
    //       // this.items = this.items.map(item => ({
    //       //   ...item,
    //       //   collected: sumByKey("collected", item || []),
    //       //   delivered: sumByKey("delivered", item || []),
    //       //   taskTimeInSeconds: sumByKey("taskTimeInSeconds", item || []),
    //       // }));
    //       console.log("12", this.items);




    //       this.items = data.data;
    //     } else if (data.message) this.$root.Notification.error(response.data.message);
    //   } catch (e) {
    //     this.loading = false;
    //     if (e?.response?.data?.message)
    //       this.$root.Notification.error(e.response.data.message);
    //   }
    // },
  },
};
</script>
