<template v-slot:activator="{ on, attrs }">
    <v-btn class="red white--text d-inline-block rounded-lg" depressed large v-bind="attrs" v-on="on" @click="doJob"
        :loading="loading" :disabled="loading">
        Notify Driver
    </v-btn>
</template>

<script>
export default {
    props: {
        id: {
            type: String,
            default: "",
        },
        type: {
            type: String,
            default: "",
        },
    },
    data() {
        return {
            loading: false,
        };
    },
    methods: {
        doJob() {
            this.loading = true;
            this.$axios({
                url: `/api/v1/customer/notified-driver/${this.id}`,
                method: "post",
                data: {
                    type: this.type,
                },
            })
                .then((response) => {
                    this.loading = false;
                    if (response.data.status) {
                        this.$root.Notification.error("Notifed Driver Successfully");
                        this.$emit("update", true);
                    } else if (response.data.message) {
                        this.$root.Notification.error(response.data.message);
                    }
                })
                .catch((e) => {
                    if (e?.response?.data?.message)
                        this.$root.Notification.error(e.response.data.message);
                });
        },
    },
};
</script>
