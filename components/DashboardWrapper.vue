<template>
    <v-app>
        <div class="d-flex flex-wrap">
            <LazyHydrate when-idle>
                <Sidebar />
            </LazyHydrate>
            <div class="crm-right-area">
                <div class="header">
                    <div class="row">
                        <div class="col-7">
                            <h1 class="title-1">{{ pageTitle }}</h1>
                        </div>
                        <div class="col-5 text-end">
                            <LazyHydrate when-idle>
                                <CHeader />
                            </LazyHydrate>
                        </div>
                    </div>
                </div>
                <div :class="$route.path === '/messages'
                    ? 'crm-page-area d-flex flex-column px-0 pt-0'
                    : 'crm-page-area'
                    ">
                    <slot />
                    <Notification ref="Notification" />
                    <SmallNotification ref="SmallNotification" />
                </div>
            </div>
        </div>
    </v-app>
</template>


<script>
import { Network } from "@capacitor/network";
import { mdiArrowUp } from "@mdi/js";
import LazyHydrate from "vue-lazy-hydration";

export default {
    components: {
        LazyHydrate,
        Sidebar: () => import("~/components/Sidebar.vue"),
        CHeader: () => import("~/components/CHeader.vue"),
    },
    data() {
        return {
            fab: false,
            mdiArrowUp,
            socket: { connected: true }
        };
    },
    computed: {
        pageTitle() {
            return this.$store.state.page.title;
        },
        getInterval() {
            return this.$store.state.pool.interval;
        },
    },
    watch: {
        "socket.isEnabled"(newVal) {
            this.$store.commit("socket/setSocket", newVal);
        },
        $route(to, from) {
            if (from.path === "/deliveries/all-deliveries") {
                let interval = this.getInterval ? true : false;
                if (interval) {
                    clearInterval(this.getInterval);
                    this.$store.commit("pool/interval", undefined);
                }
            }
        },
    },
    async created() {
        try {
            Network.addListener("networkStatusChange", (status) => {
                if (!status.connected)
                    this.$root.Notification.error("Please check your Internet connection.");
            });
        } catch (error) { }
    },
    async mounted() {
        this.$root.Notification = this.$refs.Notification;
        this.$root.SmallNotification = this.$refs.SmallNotification;
        if (this.$auth.loggedIn) this.createWebSocketConnection();
    },
    methods: {
        async createWebSocketConnection() {
            try {
                this.$store.commit("socket/setSocket", false);
                this.$root.socket = await this.$nuxtSocket({
                    channel: "/",
                    transports: ["websocket"],
                    agent: false,
                    upgrade: false,
                    withCredentials: true,
                    reconnection: true,
                    auth: { token: this.$auth.strategy.token.get() },
                });
                this.socket = this.$root.socket;
                this.$root.socket.emit("join");
                this.$root.Notification.success("websocket connection created successfully");
            } catch (error) {
                this.$store.commit("socket/setSocket", false);
                
            }
        },
        onScroll(e) {
            if (typeof window === "undefined") return;
            this.fab = window.pageYOffset || e.target.scrollTop || 0 > 20;
        },
    },
};
</script>
