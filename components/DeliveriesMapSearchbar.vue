<!-- <template>
    <div>
        <v-autocomplete label="Search (City / Postal Code / Driver)" placeholder="Type to search..." outlined
            class="rounded-lg" v-model="selected" :loading="loading" clearable background-color="white" dense
            hide-details :items="combinedList" :item-value="item => item" item-text="text" :menu-props="{
                nudgeBottom: 10 + 'px',
                zIndex: 999,
                rounded: 'lg',
            }">
            <template v-slot:item="data">
                <template>
                    <v-list-item-content>
                        <v-list-item-title>{{ data.item.text }}</v-list-item-title>
                        <v-list-item-subtitle>{{ data.item.type }}</v-list-item-subtitle>
                    </v-list-item-content>
                </template>
            </template>
        </v-autocomplete>
        <UserSelector @update="(data) => selected = data._id" defaultQuery="&role=CLIENT" label="Client" />
    </div>
</template>

<script>
import UserSelector from './UserSelector.vue';

export default {
    props: {
        label: {
            type: String,
            default: "Search",
        },
        defaultQuery: {
            type: String,
            default: "&role=DRIVER",
        },
    },
    data() {
        return {
            selected: null,
            loading: false,
            combinedList: [],
        };
    },
    watch: {
        selected(newVal) {
            this.$emit("update", newVal);
        },
    },
    fetch() {
        this.loadAllData();
    },
    methods: {
        async loadAllData() {
            this.loading = true;
            try {
                const [cities, postalCodes, drivers] = await Promise.all([
                    this.$axios.get("/api/v1/order/cities"),
                    this.$axios.get("/api/v1/order/postal-codes"),
                    this.$axios.get(
                        `/api/v1/customer?page=1&limit=500&deleted=false&fields=fullName,isOnline,isLive,activeOrder${this.defaultQuery}`
                    ),
                ]);

                const cityItems =
                    cities.data.status && cities.data.data
                        ? cities.data.data.map((item) => ({
                            text: item,
                            value: item,
                            type: "City",
                        }))
                        : [];

                const postalCodeItems =
                    postalCodes.data.status && postalCodes.data.data
                        ? postalCodes.data.data.map((item) => ({
                            text: item,
                            value: item,
                            type: "Postal Code",
                        }))
                        : [];

                const driverItems =
                    drivers.data.status && drivers.data.data
                        ? drivers.data.data.map((item) => ({
                            text: item.fullName,
                            value: item._id,
                            type: `Driver - ${item.isOnline ? "Online" : "Offline"} / ${item.isLive ? "Connected" : "Disconnected"
                                }`,
                            type2: "driver"

                        }))
                        : [];

                this.combinedList = [...cityItems, ...postalCodeItems, ...driverItems];

                // emit driver list separately if needed
                this.$emit("driversList", drivers.data.data || []);
            } catch (e) {
                this.$root.Notification.error(
                    e?.response?.data?.message || "Failed to load data."
                );
            } finally {
                this.loading = false;
            }
        },
    },
};
</script> -->
