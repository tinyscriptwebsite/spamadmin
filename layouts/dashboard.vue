<template>
  <body>
    <sidebar />

    <div class="crm-right-area">
      <div class="header">
        <div class="row">
          <div class="col-7">
            <h1 class="title-1">{{ pageTitle }}</h1>
          </div>
          <div class="col-5 text-end">
            <c-header />
          </div>
        </div>
      </div>
      <div class="crm-page-area">
        <nuxt />
        <Notification ref="Notification" />
      </div>
    </div>
  </body>
</template>

<script>
import { Network } from "@capacitor/network";

import { mdiArrowUp } from "@mdi/js";
import CopyRight from "~/components/CopyRight.vue";
import CHeader from "~/components/CHeader.vue";

export default {
  components: { CopyRight, CHeader },
  data() {
    return {
      fab: false,
      mdiArrowUp,
    };
  },
  computed: {
    pageTitle() {
      return this.$store.state.page.title;
    },
  },
  async created() {
    try {
      Network.addListener("networkStatusChange", (status) => {
        if (!status.connected)
          this.$root.Notification.error("Please check your Internet connection.");
      });
    } catch (error) {}
  },
  async mounted() {
    this.$root.Notification = this.$refs.Notification;
  },
  methods: {
    onScroll(e) {
      if (typeof window === "undefined") return;
      this.fab = window.pageYOffset || e.target.scrollTop || 0 > 20;
    },
  },
};
</script>
