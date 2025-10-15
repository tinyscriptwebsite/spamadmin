<template>
  <div>
    <!-- Custom button slot or default button -->
    <slot name="trigger" :open="open" :orderData="orderData">
      <v-btn
        v-if="
          showDefaultButton &&
          orderData &&
          (!orderData?.status?.includes('CANCELLED') ||
            !orderData?.status?.includes('DELIVERED'))
        "
        style="border: 1px solid black !important"
        color="transparent"
        class="black--text transparent border-black border rounded-lg font-weight-bold !w-fit mr-1 py-5"
        depressed
        @click="open"
        title="Reschedule Order"
      >
        <i class="fa-solid fa-clock-rotate-left fa-xl"></i>
        <!-- <span class="font-weight-medium"> Reschedule</span> -->
      </v-btn>
    </slot>
    <v-dialog v-model="dialog" max-width="500">
      <v-card>
        <div class="d-flex align-center justify-space-between">
          <v-card-title>
            <h5 class="modal-title fw-semibold">Reschedule Order</h5>
          </v-card-title>
          <v-btn text color="red" @click="bookedRange = {}" class="ma-4"
            >Reset</v-btn
          >
        </div>
        <v-card-text>
          <v-text-field
            v-model="date"
            label="Select Date"
            type="date"
          ></v-text-field>
          <!-- TIME PICKER -->
          <v-menu
            ref="menu"
            v-model="timeMenu"
            :close-on-content-click="false"
            transition="scale-transition"
            offset-y
            max-width="290px"
            min-width="290px"
          >
            <template #activator="{ on, attrs }">
              <v-text-field
                v-model="time"
                label="Select Time"
                readonly
                v-bind="attrs"
                v-on="on"
              ></v-text-field>
            </template>
            <v-time-picker
              v-model="time"
              full-width
              format="24hr"
              :allowed-minutes="allowedMinutes"
              :allowed-hours="allowedHours"
            >
              <v-spacer></v-spacer>
              <v-btn text color="primary" @click="timeMenu = false">OK</v-btn>
            </v-time-picker>
          </v-menu>
          <p
            v-if="orderData?.status.includes('RESCHEDULE')"
            class="line-height-4 text-1 text-start"
          >
            Request Reason:
          </p>
          <span class="text-red font-weight-medium">{{
            orderData?.rescheduleReason
          }}</span>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="dialog = false">Cancel</v-btn>
          <v-btn color="primary" @click="submit">Confirm</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import {
  utcToLocalDateString,
  utcToLocalTimeString,
  localToUtcISOString,
} from "~/utils/utils.js";
import {} from "@mdi/js";

export default {
  props: {
    id: {
      type: String,
      default: "",
    },
    orderData: {
      type: Object,
    },
    showDefaultButton: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      allBlockedTimes: [],
      dialog: false,
      date: null,
      time: null,
      timeMenu: false,
      bookedRange: {
        start: null,
        end: null,
      },
    };
  },
  watch: {
    date(newDate) {
      if (newDate) {
        const selectedDate = new Date(newDate);

        // Get UTC start and end of the day
        const utcStart = new Date(
          Date.UTC(
            selectedDate.getFullYear(),
            selectedDate.getMonth(),
            selectedDate.getDate(),
            0,
            0,
            0,
            0
          )
        ).toISOString();

        const utcEnd = new Date(
          Date.UTC(
            selectedDate.getFullYear(),
            selectedDate.getMonth(),
            selectedDate.getDate(),
            23,
            59,
            59,
            999
          )
        ).toISOString();

        this.$axios({
          url: `/api/v1/order/slot?createdAt[gte]=${utcStart}&createdAt[lte]=${utcEnd}`,
          method: "post",
          data: { driver: this.orderData?.driver?._id },
        })
          .then((response) => {
            if (response.data.status && response.data.data) {
              this.allBlockedTimes = response.data.data.allBlockedTimes.map(
                (range) => ({
                  start: new Date(range.startTime),
                  end: new Date(
                    new Date(range.endTime).getTime() +
                      this.orderData.ETAValue * 60 * 1000
                  ),
                })
              );
            }
          })
          .catch((e) => {
            if (e?.response?.data?.message)
              this.$root.Notification.error(e.response.data.message);
          });
      }
    },
  },
  methods: {
    open() {
      this.dialog = true;
      const rescheduleTime = this.orderData?.rescheduleTime;
      if (rescheduleTime) {
        // Convert UTC rescheduleTime to local date and time
        this.date = utcToLocalDateString(rescheduleTime);
        this.time = utcToLocalTimeString(rescheduleTime);
      }
    },
    allowedHours(hour) {
      // Allow all 24 hours so user can open any hour
      return Array.from({ length: 24 }, (_, i) => i);
    },
    allowedMinutes(minute) {
      if (!this.date || this.time === null || !this.allBlockedTimes.length)
        return true;

      // Extract hour from current selection
      const [hourStr] = this.time.split(":");
      const hour = parseInt(hourStr);

      const selectedDateTime = new Date(this.date);
      selectedDateTime.setHours(hour, minute, 0, 0);

      // Check if this minute is blocked in any blocked range
      const isBlocked = this.allBlockedTimes.some((block) => {
        return selectedDateTime >= block.start && selectedDateTime < block.end;
      });

      return !isBlocked;
    },
    submit() {
      this.loading = true;
      if (!this.date || !this.time) {
        this.$root.Notification.error("Please select both date and time.");
        return;
      }

      // Convert local date and time to UTC ISO string
      const deliveryDate = localToUtcISOString(this.date, this.time);
      this.body = { createdAt: deliveryDate };
      this.$axios({
        url: `/api/v1/order/reschedule/${this.id}`,
        method: "patch",
        data: this.body,
      })
        .then((response) => {
          if (response.data.status) {
            this.$emit("update");
            this.$root.Notification.success("Rescheduled successfully!");
            this.$emit("rescheduleDate", response.data.deliveryDate);
            this.dialog = false;
          } else if (response.data.message) this.dialog = false;
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>
