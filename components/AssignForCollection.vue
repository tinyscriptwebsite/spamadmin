<template>
    <v-dialog v-model="dialog" max-width="750">
        <template v-slot:activator="{ on, attrs }">
            <a v-bind="attrs" v-on="on" class="btn-blue-1 d-inline-block me-1 white--text">Assign Collection</a>
        </template>
        <v-card class="pa-4">
            <div class="modal-content">
                <div class="modal-header d-flex justify-content-between">
                    <h5 class="modal-title fw-semibold" id="modalTitleId">Confirm Collection Assignment</h5>
                    <button type="button" @click="dialog = false" class="btn-close" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body  mt-4">
                    <p class="fw-medium mb-3">
                        <span class="fw-semibold">Are you sure you want to assign this collection to the driver?</span>
                    </p>
                    <p class="fw-medium mb-3">
                        <span class="opacity-75 fw-medium">Order ID:</span> #{{ orderId }}
                    </p>
                    <p class="fw-medium mb-3">
                        <span class="opacity-75 fw-medium">Client Name:</span> {{ order?.client.fullName }}
                    </p>
                    <p class="fw-medium mb-3">
                        <span class="opacity-75 fw-medium">Driver Name:</span> {{ order?.driver?.fullName }}
                    </p>
                    <p class="fw-medium mb-3">
                        <span class="opacity-75 fw-medium">Unpaid Collection:</span> ${{ order.unpaidCollection }}
                    </p>
                    <div class="mb-3">
                        <div class="input-group">
                            <span class="input-group-text opacity-75 fw-medium p-0 bg-transparent border-0 pe-2">Paying
                                Collection:</span>

                            <span class="input-group-text rounded fw-medium">$</span>
                            <input type="number" step="0.01" min="0" :max="order.unpaidCollection" class="form-control rounded fw-medium" v-model="body.payingCollection" />
                        </div>
                        <small class="text-muted">Maximum amount: ${{ order.unpaidCollection }}</small>
                    </div>
                    <div class="row mt-3 gx-2">
                        <div class="col-6">
                            <button @click="submit" type="button" class="btn-green-1 m-0 w-100 text-center"
                                data-bs-dismiss="modal">
                                <i class="fas fa-check me-1"></i> Yes, Assign
                            </button>
                        </div>
                        <div class="col-6">
                            <button @click="dialog = false" type="button" class="btn-red-1 m-0 w-100 text-center"
                                data-bs-dismiss="modal">
                                <i class="fas fa-times me-1"></i> Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </v-card>
    </v-dialog>
</template>

<script>
export default {
    props: {
        orderId: {
            type: Number,
            default: 0,
        },
        order: {
            type: Object,
            default: () => ({}),
        },
    },
    data() {
        return {
            dialog: false,
            loading: false,
            body: {
                payingCollection: 0
            },
        };
    },
    mounted() {
        // Set initial paying collection to unpaid collection amount
        this.body.payingCollection = this.order?.unpaidCollection || 0;
    },
    watch: {
        order(newValue) {
            // Update paying collection when order changes
            if (newValue && newValue.unpaidCollection) {
                this.body.payingCollection = newValue.unpaidCollection;
            }
        },
        'body.payingCollection': {
            handler(newValue) {
                // Convert to number and validate
                const amount = parseFloat(newValue) || 0;
                const unpaidCollection = parseFloat(this.order?.unpaidCollection) || 0;
                
                // If amount exceeds unpaid collection, set it to unpaid collection
                if (amount > unpaidCollection) {
                    this.body.payingCollection = unpaidCollection;
                    this.$root.Notification.error(`Amount cannot exceed unpaid collection of $${unpaidCollection}`);
                }
            },
            immediate: false
        }
    },
    methods: {
        submit() {
            // Validate amount before submitting
            const amount = parseFloat(this.body.payingCollection) || 0;
            const unpaidCollection = parseFloat(this.order?.unpaidCollection) || 0;
            
            if (amount > unpaidCollection) {
                this.$root.Notification.error(`Amount cannot exceed unpaid collection of $${unpaidCollection}`);
                return;
            }
            
            if (amount <= 0) {
                this.$root.Notification.error('Amount must be greater than 0');
                return;
            }
            
            this.loading = true;
            this.body.client = this.order?.client?._id;
            this.body.driver = this.order?.driver?._id;
            this.body._id = this.order?._id;
            this.body.product = this.order?.product?._id;
            this.body.clientDocument = {
                fullName: this.order?.client?.fullName,
                address: this.order?.client?.address,
                city: this.order?.client?.city,
                province: this.order?.client?.province,
                country: this.order?.client?.country,
                postalCode: this.order?.client?.postalCode,
                phone: this.order?.client?.phone,
                lastName: this.order?.client?.lastName
            };
            

            this.$axios({
                url: `/api/v1/order`,
                method: "post",
                data: this.body,
            })
                .then((response) => {
                    this.loading = false;
                    if (response.data.status) {
                        this.$emit("update");
                        this.dialog = false;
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
