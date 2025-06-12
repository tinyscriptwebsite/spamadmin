<template>
    <div>
        <div v-if="loading">
            <v-progress-linear indeterminate height="10" class="rounded-xl"></v-progress-linear>
        </div>
        <div v-else>
            <v-row>
                <p class="co-title-2">Client and Order detail</p>
                <v-col cols="12" sm="6">
                    <v-select v-model="selectedClient" :items="clients" label="Clients" item-text="name"
                        item-value="_id" outlined @change="onClientChange"></v-select>
                    <!-- <v-select v-model="selectedClient" label="Clients" :items="clients" outlined class="rounded-lg mt-3"
                        item-text="name" item-value="_id" hide-details :loading="loading" :menu-props="{
                            nudgeBottom: 60 + 'px',
                            zIndex: 999,
                            rounded: 'lg',
                        }"></v-select> -->
                </v-col>
                <v-col cols="12" sm="6">
                    <v-select label="Orders" :items="orders" outlined class="rounded-lg mt-3" item-value="_id"
                        item-text="name" hide-details :loading="loading" :menu-props="{
                            nudgeBottom: 60 + 'px',
                            zIndex: 999,
                            rounded: 'lg',
                        }"></v-select>
                </v-col>
            </v-row>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        fullName: {
            type: String,
            default: ''
        },
        lastName: {
            type: String,
            default: ''
        },
        phone: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            loading: false,
            clients: [],
            orders: [],
            list: [],
            selectedClient: null,
            selectedOrder: null,
            isCollection: true // or false depending on your logic
        };
    },

    mounted() {
        console.log('Mounted fullName:', this.fullName); // This may be empty initially
    },

    watch: {
        fullName(newVal) {
            if (newVal) this.findBestDriver();
        },
        lastName(newVal) {
            if (newVal) this.findBestDriver();
        },
        phone(newVal) {
            if (newVal) this.findBestDriver();
        },
        selectedClient(val) {
            console.log("val", val)
            const Client = this.list.find(c => c._id === val);
            const fullClient = this.clients.find(c => c._id === val);
            if (fullClient) {
                this.orders = fullClient.orders.map(order => {
                    return {
                        _id: order._id,
                        name: `Unpaid Collection - ₹ ${order.unpaidCollection}`
                    };
                });
                this.$emit('client-selected', {
                    client: Client,
                });

            } else {
                this.orders = [];
                this.$emit('client-selected', { client: null, orders: [] });
            }
        },
        selectedOrder(val) {
            const order = this.orders.find(o => o._id === val);
            if (order) {
                this.$emit('order-selected', { order });
            } else {
                this.$emit('order-selected', { order: null });
            }
        }
    },


    methods: {
        findBestDriver() {
            this.loading = true;
            this.$axios({
                url: `/api/v1/order/client-search`,
                method: "post",
                data: {
                    fullName: this.fullName,
                    lastName: this.lastName,
                    phone: this.phone,
                },
            })
                .then((response) => {
                    console.log("test", this.clients)
                    this.loading = false;
                    if (response.data.status) {
                        this.list = response.data.data
                        this.clients = response.data.data
                        // this.clients = response.data.data.map((client) => {
                        //     return {
                        //         _id: client._id,
                        //         name: `${client.fullName}${client.phone ? ' - ' + client.phone : ''}`,
                        //         orders: client.orders // Keep orders for order dropdown
                        //     };
                        // });

                    } else if (response.data.message) {
                        this.$root.Notification.error(response.data.message);
                    }
                })
                .catch((e) => {
                    this.loading = false;
                    if (e?.response?.data?.message)
                        this.$root.Notification.error(e.response.data.message);
                    else {
                        this.dialog = false;
                    }
                });
        },
    },
};
</script>
