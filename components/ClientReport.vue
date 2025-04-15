<template>
  <div class="card rounded-4 p-3">
    <div class="card-header-1 row align-items-center">
      <p class="card-header-text-1 text-blue-1 mb-2">{{ title }}</p>
      <div class="card-header-img-holder col-6 d-inline-flex align-items-center">
        <img
          src="/images/client-icon-1.png"
          width="40"
          height="40"
          :alt="title"
          class="d-block mw-100 h-auto"
        />
        <v-fade-transition hide-on-leave>
          <v-skeleton-loader
            v-if="loading"
            type="card-heading"
            min-width="100"
            max-height="40"
            class="pa-0 ma-0"
            loading
          ></v-skeleton-loader>
        </v-fade-transition>
        <p v-if="!loading" class="title-1 ms-3">{{ data?.count }}</p>
      </div>
      <!-- <div class="card-header-cntnt-holder col-6 text-end">
        <p class="card-header-text-2 text-red-1">-22%</p>
      </div> -->
    </div>
    <div class="card-body-1 row">
      <div class="col-6">
        <v-fade-transition v-if="loading" hide-on-leave>
          <v-skeleton-loader
            type="card-heading"
            min-width="100"
            max-height="40"
            class="pa-0 ma-0"
            loading
          ></v-skeleton-loader>
        </v-fade-transition>
        <time-data v-else-if="data && !loading" :title="title" :items="data.report" />
      </div>
      <!-- <div class="col-6 text-end">
          <a href="javascript:" class="text-link-1 opacity-75" data-id="#is-charts"
            ><i class="fas fa-chart-simple me-1"></i> Analytics</a
          >
        </div> -->
    </div>
  </div>
</template>

<script>
export default {
  props: {
    classText: {
      type: String,
      default: "text-blue-1",
    },
    title: {
      type: String,
      default: "New Clients",
    },
    color: {
      type: String,
      default: "",
    },
    defaultQuery: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      data: null,
    };
  },
  mounted() {
    this.getReport();
  },
  watch: {
    defaultQuery(newVal) {
      this.getReport();
    },
  },
  methods: {
    getReport() {
      // this.data = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/dashboard/client-all-page-report${this.defaultQuery}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.data = response.data.data;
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
