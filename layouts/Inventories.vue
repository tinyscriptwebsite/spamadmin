<template>
    <Dashboard>
        <div class="inventory-summary">
            <div class="d-flex align-center justify-space-between">
                <datepicker-component @update="afterUpdateDate" />
                <add-inventory @update="getData" />
            </div>
            <div class="row gx-3">
                <div class="col-3 mb-3">
                    <InventoryReport :inventory="inventory" :stockTimeline="stockTimeline"
                        title="Purchased Inventory Cost" v-if="date && inventory"
                        :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
                </div>
                <div class="col-3 mb-3">
                    <InventoryReport :inventory="inventory" :stockTimeline="stockTimeline"
                        title="Purchased Inventory Quantity" v-if="date && inventory"
                        :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
                </div>
                <div class="col-3 mb-3">
                    <InventoryReport :inventory="inventory" :soldTimeline="soldTimeline" title="Inventory Sold Amount"
                        v-if="date && inventory" :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
                </div>
                <div class="col-3 mb-3">
                    <InventoryReport :inventory="inventory" :soldTimeline="soldTimeline" title="Inventory Sold Quantity"
                        v-if="date && inventory" :defaultQuery="`?page=${page}&limit=${limit}&deleted=false${query}`" />
                </div>
            </div>
        </div>
        <slot />
        <nuxt />
    </Dashboard>
</template>

<script>
import AddInventory from "~/components/AddInventory.vue";
import InventoryReport from "~/components/InventoryReport.vue";
import Dashboard from "~/components/DashboardWrapper.vue";

export default {
    components: { Dashboard, AddInventory, InventoryReport },
    data() {
        return {
            inventory: {},
            stockTimeline: [],
            soldTimeline: [],
            inventoryAnalytics: {},
            date: undefined,
            querySwitch: 0,
            query: "",
            loading: false,
            search: "",
            list: [],
            page: 1,
            limit: 500,
            pageCount: 0,
        }
    },
    watch: {
        querySwitch(newVal) {
            switch (newVal) {
                case 0:
                    this.query = "";
                    break;
                case 1:
                    this.query = "&status=IN_STOCK";
                    break;
                case 2:
                    this.query = "&status=LOW_STOCK";
                    break;
                case 3:
                    this.query = "&status=OUT_OF_STOCK";
                    break;

                default:
                    break;
            }
            this.getData();
        },
    },
    mounted() {
        this.getData();
    },
    methods: {
        afterUpdateDate(e) {
            this.date = e;
            this.getData();
            console.log(this.date)
        },
        getData() {
            this.list = [];
            this.loading = true;
            this.$axios({
                url: `/api/v1/product/summary?page=${this.page}&limit=${this.limit}&deleted=false${this.query}`, // &createdAt[gte]=${this.date.start}&createdAt[lte]=${this.date.end}`,
                method: "get",
            })
                .then((response) => {
                    this.loading = false;
                    if (response.data.status) {
                        this.inventory = response.data.inventory;
                        this.stockTimeline = response.data.stockTimeline;
                        this.soldTimeline = response.data.soldTimeline;
                        this.inventoryAnalytics = response.data.inventoryAnalytics;
                        this.list = response.data.data;
                    } else if (response.data.message) {
                        this.$root.Notification.error(response.data.message);
                    }
                }).catch((e) => {
                    this.loading = false;
                    if (e?.response?.data?.message)
                        this.$root.Notification.error(e.response.data.message);
                });
        },
    },
    provide() {
        return {
            getInventory: () => this.inventory,
            getStockTimeline: () => this.stockTimeline,
            getSoldTimeline: () => this.soldTimeline,
            getInventoryAnalytics: () => this.inventoryAnalytics,
            getInventoryQuery: () => this.query,
            getList: () => this.list,
            getDate: () => this.date
        };
    }

};
</script>