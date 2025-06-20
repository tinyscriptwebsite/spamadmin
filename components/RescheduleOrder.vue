<template>
    <div>
        <a @click="open" v-if="orderData?.status?.includes('PENDING')"
            class="btn-blue-1 d-inline-block me-1 white--text">Reschedule</a>

        <v-dialog v-model="dialog" max-width="500">
            <v-card>
                <v-card-title>
                    <h5 class="modal-title fw-semibold" id="modalTitleId">Reschedule Order</h5>
                </v-card-title>
                <v-card-text>
                    <v-text-field v-model="date" label="Select Date" type="date"></v-text-field>
                    <!-- <v-text-field v-model="from" label="Select from time" type="time"></v-text-field>
                    <v-text-field v-model="to" label="Select to time" type="time"></v-text-field> -->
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
            dialog: false,
            date: null,
            from: null,
            to: null,
        };
    },
    methods: {

        open() {
            this.dialog = true;
        },
        submit() {
            console.log('Rescheduling for ID:', this.id, 'New Date:', this.date);
            this.loading = true;
            this.body = { createdAt: this.date };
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
                    this.$root.Notification.error(response.data.message);
                })
                .catch((e) => {
                    if (e?.response?.data?.message)
                        this.$root.Notification.error(e.response.data.message);
                });
        },
    },
};
</script>
