<template>
    <div>
        <a @click="open" v-if="!orderData?.isScheduled || orderData?.status?.includes('RESCHEDULE_REQUEST')"
            class="btn-blue-1 d-inline-block me-1 white--text !w-fit">Reschedule</a>
        <v-dialog v-model="dialog" max-width="500">
            <v-card>
                <div class="d-flex align-center justify-space-between">
                    <v-card-title>
                        <h5 class="modal-title fw-semibold">Reschedule Order</h5>
                    </v-card-title>
                    <v-btn text color="red" @click="bookedRange = {}" class="ma-4">Reset</v-btn>
                </div>
                <v-card-text>
                    <v-text-field v-model="date" label="Select Date" type="date"></v-text-field>
                    <!-- TIME PICKER -->
                    <v-menu ref="menu" v-model="timeMenu" :close-on-content-click="false" transition="scale-transition"
                        offset-y max-width="290px" min-width="290px">
                        <template #activator="{ on, attrs }">
                            <v-text-field v-model="time" label="Select Time" readonly v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="time" full-width format="24hr" :allowed-minutes="allowedMinutes"
                            :allowed-hours="allowedHours">
                            <v-spacer></v-spacer>
                            <v-btn text color="primary" @click="timeMenu = false">OK</v-btn>
                        </v-time-picker>
                    </v-menu>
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
export default {
    props: {
        id: {
            type: String,
            default: '',
        },
        orderData: {
            type: Object,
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
                const utcStart = new Date(Date.UTC(
                    selectedDate.getFullYear(),
                    selectedDate.getMonth(),
                    selectedDate.getDate(),
                    0, 0, 0, 0
                )).toISOString();

                const utcEnd = new Date(Date.UTC(
                    selectedDate.getFullYear(),
                    selectedDate.getMonth(),
                    selectedDate.getDate(),
                    23, 59, 59, 999
                )).toISOString();

                this.$axios({
                    url: `/api/v1/order/slot?createdAt[gte]=${utcStart}&createdAt[lte]=${utcEnd}`,
                    method: "post",
                    data: { driver: this.orderData?.driver?._id },
                })
                    .then((response) => {
                        if (response.data.status && response.data.data) {
                            this.allBlockedTimes = response.data.data.allBlockedTimes.map(range => ({
                                start: new Date(range.startTime),
                                end: new Date(range.endTime),
                            }));
                        }
                    })
                    .catch((e) => {
                        if (e?.response?.data?.message)
                            this.$root.Notification.error(e.response.data.message);
                    });
            }
        }

    },
    methods: {
        open() {
            this.dialog = true;
            const rescheduleTime = this.orderData?.rescheduleTime;
            if (rescheduleTime) {
                const dt = new Date(rescheduleTime);
                this.date = dt.getFullYear() + "-" +
                    String(dt.getMonth() + 1).padStart(2, '0') + "-" +
                    String(dt.getDate()).padStart(2, '0');

                // Get time in IST (local) as HH:MM
                this.time = String(dt.getHours()).padStart(2, '0') + ":" +
                    String(dt.getMinutes()).padStart(2, '0');
            }
        },
        allowedHours(hour) {
            if (!this.date || !this.allBlockedTimes.length) return true;

            const selectedDate = new Date(this.date);
            return Array.from({ length: 24 }, (_, h) => h).filter(h => {
                // Construct hour start and end range for this hour
                const hourStart = new Date(selectedDate);
                hourStart.setHours(h, 0, 0, 0);
                const hourEnd = new Date(hourStart);
                hourEnd.setMinutes(59, 59, 999);

                // Check if this hour overlaps with any blocked time
                return !this.allBlockedTimes.some(block => {
                    return hourEnd >= block.start && hourStart < block.end;
                });
            }).includes(hour);
        },
        allowedMinutes(minute) {
            if (!this.date || !this.time || !this.allBlockedTimes.length) return true;

            const [hourStr] = this.time.split(":");
            const hour = parseInt(hourStr);

            const selectedDateTime = new Date(this.date);
            selectedDateTime.setHours(hour, minute, 0, 0);

            return !this.allBlockedTimes.some(block =>
                selectedDateTime >= block.start && selectedDateTime < block.end
            );
        },
        submit() {
            this.loading = true;
            if (!this.date || !this.time) {
                this.$root.Notification.error("Please select both date and time.");
                return;
            }

            // Combine date and time to create a JS Date object
            const localDateTime = new Date(`${this.date}T${this.time}`);
            const deliveryDate = localDateTime.toISOString(); // Converts to UTC ISO string (e.g., 2025-06-27T08:30:00.000Z)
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
                    } else if (response.data.message)
                        this.dialog = false;
                })
                .catch((e) => {
                    if (e?.response?.data?.message)
                        this.$root.Notification.error(e.response.data.message);
                });
        },
    },
};
</script>
