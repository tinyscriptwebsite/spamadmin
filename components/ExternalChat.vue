<template>
    <div>
        <v-navigation-drawer v-model="drawer" fixed right :style="{ '--drawer-right': computedRight + 'px' }"
            width="390" class="external-chat-drawer" hide-overlay disable-resize-watcher disable-route-watcher
            scrim="false">
            <div class="align-center" style="height: 100%;">
                <div v-if="chatInformation" class="chat-slider-header">
                    <div class="d-flex align-center justify-start">
                        <div class="chat-p-dp-holder">
                            <img v-if="chatInformation?.personInformation?.avatar"
                                :src="`http://api.spamadmin.cloud/files/${chatInformation?.personInformation?.avatar}`"
                                :alt="chatInformation?.personInformation?.fullName" width="40" height="40" />
                            <img v-else src="/images/user-placeholder.webp"
                                :alt="chatInformation?.personInformation?.fullName" width="40" height="40" />
                        </div>
                        <div class="d-flex align-start px-1 flex-column justify-end">
                            <p class="font-weight-bold white--text">
                                {{ chatInformation?.personInformation?.fullName }}
                            </p>
                            <p class="white--text text-left">{{ personState }}</p>
                        </div>
                    </div>
                    <a class="chat-closer" @click="closeDrawer" title="Close">
                        <v-icon color="white">mdi-arrow-right</v-icon>
                    </a>
                </div>

                <loading-card v-if="loading" />
                <div v-else class="chat-slider-body" ref="chatBody">
                    <order-status-in-chat v-if="drawer && orderId" :orderId="orderId" />
                    <div v-for="item in items" :key="item._id">
                        <div :class="{
                            'chat-conv-item': true,
                            'chat-conv-item-sent':
                                item.creator === $auth?.user?.data?.uniqueId,
                        }">
                            <p v-html="convertText(item.text)" class="text-break" style="max-width: 20rem"></p>
                            <p class="chat-conv-datetime">
                                {{
                                    new Date(item.createdAt).toLocaleDateString('ca', {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        hourCycle: 'h12',
                                    })
                                }}
                            </p>
                        </div>
                    </div>
                </div>
                <chat-footer v-if="chatInformation" :chatInformation="chatInformation" @update="afterSendMessage" />
            </div>
        </v-navigation-drawer>
    </div>
</template>


<script>
export default {
    props: {
        value: Boolean,
        orderId: {
            type: String,
            default: '',
        },
        useSingleDrawer: {
            type: Boolean,
            default: false,
        },
        orderInformation: {
            type: Boolean,
            default: false,
        },
    },
    data() {
        return {
            drawer: false,
            loading: false,
            chatInformation: undefined,
            currentState: '-',
            personState: '-',
            items: [],
        };
    },
    mounted() {
        if (this.useSingleDrawer || this.value) {
            this.drawer = true;
        }
    },
    computed: {
        computedRight() {
            return Math.max(0, window.innerWidth - 990); // Ensure it doesn't go negative
        }
    },
    watch: {
        value(val) {
            this.drawer = val;
        },
        // Add this to your existing watchers
        '$vuetify.breakpoint.width'() {
            // This will force recomputation when window resizes
            this.$forceUpdate();
        },
        drawer(val) {
            this.$emit('input', val);
            if (val) {
                this.getChatId();
                this.setupSocketListeners();
            } else {
                if (this.useSingleDrawer) {
                    this.$emit('clearOrderId');
                }
                this.teardownSocketListeners();
            }
        },
        chatInformation(newVal) {
            if (newVal) this.getMessages();
        },
        items: {
            handler() {
                this.$nextTick(() => {
                    this.scrollToBottom();
                });
            },
            deep: true,
        },
    },
    beforeDestroy() {
        this.teardownSocketListeners();
    },
    methods: {
        closeDrawer() {
            this.drawer = false;
        },
        allowEvent(msg) {
            let message = JSON.parse(msg);
            return message._id === this.chatInformation?.personId;
        },
        scrollToBottom() {
            const chatBody = this.$refs.chatBody;
            if (chatBody) {
                chatBody.scrollTop = chatBody.scrollHeight;
            }
        },
        convertText(text) {
            return text.replace(/(?:\r\n|\r|\n)/g, '<br />');
        },
        afterSendMessage(messageDocument) {
            this.items.push(messageDocument);
        },
        getChatId() {
            this.loading = true;
            this.$axios
                .get(`/api/v1/chat/chat-id/${this.orderId}`)
                .then((response) => {
                    if (response.data.status) {
                        this.chatInformation = response.data.data;
                        this.personState = this.chatInformation.personInformation.state;
                        this.currentState = this.chatInformation.personInformation.state;
                    } else if (response.data.message)
                        this.$root.Notification.error(response.data.message);
                })
                .catch((e) => {
                    if (e?.response?.data?.message)
                        this.$root.Notification.error(e.response.data.message);
                });
        },
        getMessages() {
            this.loading = true;
            this.$axios
                .get(
                    `/api/v1/chat/messages/${this.chatInformation?.chatId}?fields=-room,-__v,-updatedAt&sort=createdAt`
                )
                .then((response) => {
                    this.loading = false;
                    if (response.data.status) {
                        this.items = response.data.data;
                        this.scrollToBottom();
                    } else if (response.data.message)
                        this.$root.Notification.error(response.data.message);
                })
                .catch((e) => {
                    this.loading = false;
                    if (e?.response?.data?.message)
                        this.$root.Notification.error(e.response.data.message);
                });
        },
        setupSocketListeners() {
            this.$root.socket.on('typing', (msg) => {
                if (!this.allowEvent(msg)) return;
                this.personState = 'typing...';
                setTimeout(() => {
                    this.personState = this.currentState;
                }, 2000);
            });

            this.$root.socket.on('offline', (msg) => {
                if (!this.allowEvent(msg)) return;
                this.currentState = 'Offline';
                this.personState = 'Offline';
            });

            this.$root.socket.on('online', (msg) => {
                if (!this.allowEvent(msg)) return;
                this.currentState = 'Online';
                this.personState = 'Online';
            });

            this.$root.socket.on('message', (msg) => {
                let parsedMessage = JSON.parse(msg);
                if (parsedMessage.chat === this.chatInformation?.chatId) {
                    this.items.push({ ...parsedMessage, createdAt: new Date() });
                    this.scrollToBottom();
                }
            });
        },
        teardownSocketListeners() {
            this.$root.socket.off('typing');
            this.$root.socket.off('offline');
            this.$root.socket.off('online');
            this.$root.socket.off('message');
        },
    },
};

</script>
<style scoped>
.external-chat-drawer {
    position: fixed !important;
    left: var(--drawer-right) !important;
    /* Position to the left of the order info */
    z-index: 2100 !important;
    transition: right 0.3s ease;

}

.chat-slider.is-outside {
    position: relative;
    margin-left: auto;
    margin-right: 0;
}
</style>