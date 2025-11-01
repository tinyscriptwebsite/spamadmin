<template>
  <div>
    <a class="text-link-2 text-black me-4 d-table" @click="drawer = true"
      ><i class="fas fa-eye me-1"></i> Contact info</a
    >
    <v-navigation-drawer v-model="drawer" fixed right width="400" app>
      <div class="pa-4">
        <div class="charts-header mb-3">
          <p class="charts-title-1">Contact Info</p>
          <nuxt-link
            :to="`/staffs/drivers/edit/${driver?._id}`"
            class="text-black-1 ms-auto me-3 dis-edit-opener"
            title="Edit"
            ><i class="fas fa-pencil"></i
          ></nuxt-link>
          <a @click="drawer = false" class="slider-1-closer" title="Close"
            ><i class="fas fa-times"></i
          ></a>
        </div>
        <p class="opacity-75 fw-medium mb-1">Phone Number</p>
        <p class="fw-medium mb-2">{{ driver?.phone || "-" }}</p>
        <p class="opacity-75 fw-medium mb-1">Email Address</p>
        <p class="fw-medium mb-2">{{ driver?.email || "-" }}</p>
        <p class="opacity-75 fw-medium mb-1">Driving License No.</p>
        <p class="fw-medium mb-2">{{ driver?.driverLicenseNumber || "-" }}</p>
        <p class="opacity-75 fw-medium mb-1">Age</p>
        <p class="fw-medium mb-2">-</p>
        <p class="opacity-75 fw-medium mb-1">Working Time</p>
        <div v-if="driver">
          <p
            v-for="schedule in driver?.workingSchedule"
            :key="schedule._id"
            class="fw-medium mb-2"
          >
            {{ convertTime(schedule.start) }} to
            {{ convertTime(schedule.end) }} ({{ schedule.dayOfWeek }})
          </p>
        </div>
        <p v-else class="fw-medium mb-2">-</p>
        <p class="opacity-75 fw-medium mb-1">Address</p>
        <p class="fw-medium mb-2">
          {{ driver?.address || "-" }}
        </p>
        <p class="opacity-75 fw-medium mb-1">Area Code</p>
        <p class="fw-medium mb-2">{{ driver?.workingArea?.join(",") }}</p>
        <!-- <p class="opacity-75 fw-medium mb-1">Selected City for Delivery</p>
        <p class="fw-medium mb-2">City 1, City 2, City3 --!</p> -->
        <p class="opacity-75 fw-medium mb-1">
          Added by {{ driver?.creator?.fullName || "-" }}
        </p>
        <p class="fw-medium mb-2">
          {{
            driver?.createdAt
              ? new Date(driver?.createdAt).toDateString("ca")
              : "-"
          }}
        </p>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  props: {
    driver: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      drawer: false,
    };
  },
  methods: {
    convertTime(time) {
      let timeStr = time.toString().padStart(4, "0");
      let hours = timeStr.substring(0, 2);
      let minutes = timeStr.substring(2);
      // Create a Date object assuming UTC time
      let utcDate = new Date();
      utcDate.setUTCHours(hours, minutes, 0, 0);

      // Convert to local time
      let localHours = utcDate.getHours().toString().padStart(2, "0");
      let localMinutes = utcDate.getMinutes().toString().padStart(2, "0");

      return `${localHours}:${localMinutes}`;
    },
  },
};
</script>
