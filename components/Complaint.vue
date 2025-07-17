<template>
  <div>
    <a v-if="showingStyle === 'showWithText'" @click="drawer = true"
      class="btn-orange-1 me-1 d-inline-flex align-items-center justify-content-center p-2 white--text"><img
        src="/images/complaint-icon-3.svg" alt="complaint" width="24" height="24" class="mw-100 h-auto me-1" />
      All Complaints</a>
    <a v-if="showingStyle === 'normal'" class="btn-orange-1 me-1 d-inline-block p-2 position-relative"
      title="Complaints" @click="drawer = true"><img src="/images/complaint-icon-3.svg" alt="complaint" width="24"
        height="24" class="mw-100 h-auto" />
      <div v-if="items.length" style="width: 1.5rem; height: 1.5rem; display: grid; place-items: center; margin-top: -8px;"
        class="bg-white shadow rounded-circle position-absolute  ml-4  top-0">
        <p>
          {{ items.length }}
        </p>
      </div>
    </a>
    <a v-if="showingStyle === 'icon'" class="order-id-text-1 text-decoration-none d-inline-flex mt-1"
      title="View Complaints" @click="drawer = true">
      <img src="/images/complaint-icon-2.svg" width="20" height="20" alt="complaint" />
    </a>
    <v-navigation-drawer :hide-overlay="false" v-model="drawer" fixed right width="450" app>
      <div class="slider-1 active">
        <div class="charts-header mb-3">
          <p class="charts-title-1 d-flex align-items-center">
            <img src="/images/complaint-icon-2.svg" width="20" height="20" alt="Blocked" class="me-2" />
            Complaints <span class="px-1">({{ items.length }})</span>
          </p>
          <a class="slider-1-closer" title="Close" @click="drawer = false"><i class="fas fa-times"></i></a>
        </div>
        <loading-card v-if="loading" />
        <div v-else>
          <div v-for="item in items" :key="item._id">
            <div class="complaint-item mb-3 text-decoration-none text-black d-block">
              <div class="d-flex align-center justify-space-between flex-row">
                <p class="fw-semibold">{{ item.complaintByText || "-" }}</p>
                <small>{{ new Date(item.createdAt).toDateString() }} <br />
                  {{
                    new Date(item.createdAt).toLocaleTimeString("ca", {
                      hourCycle: "h12",
                    })
                  }}<br />
                  {{ $timeAgo.format(new Date(item.createdAt)) }}
                </small>
              </div>
              <p class="text-1 text-left my-1" v-html="convertText(item.description)"></p>
            </div>
          </div>
          <v-divider />
        </div>
        <p class="text-left" v-if="!loading && items.length === 0">
          No complaint here yet...
        </p>
      </div>
    </v-navigation-drawer>
    <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
  </div>
</template>

<script>
export default {
  props: {
    showingStyle: {
      type: String,
      default: "normal",
    },
    defaultQuery: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      drawer: false,
      loading: false,
      items: [],
    };
  },
  watch: {
    drawer(newVal) {
      if (newVal) this.getData();
    },
  },
  methods: {
    convertText(text) {
      return text.replace(/(?:\r\n|\r|\n)/g, "<br />");
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/complaint${this.defaultQuery}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.items = response.data.data;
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
