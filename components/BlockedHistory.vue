<template>
  <div>
    <a
      class="order-id-text-1 text-decoration-none ao-analytics-opener d-inline-flex mt-1 me-2"
      title="View Blocked History"
      @click="drawer = true"
    >
      <img src="/images/block-icon-1.svg" width="19" height="19" alt="complaint" />
    </a>
    <v-navigation-drawer
      overlay-color="blue"
      :hide-overlay="false"
      v-model="drawer"
      fixed
      right
      width="450"
      app
    >
      <div class="charts-slider-1 active" id="blocked-list">
        <div class="charts-header mb-3">
          <!-- <p class="charts-title-1 d-flex align-items-center">
            <img
              src="/images/block-icon-1.svg"
              width="20"
              height="20"
              alt="Blocked"
              class="me-2"
            />
            Blocked
          </p> -->
          <a class="charts-closer" title="Close" @click="drawer = false"
            ><i class="fas fa-times"></i
          ></a>
        </div>
        <a
          href="order-details.php"
          class="complaint-item mb-3 text-decoration-none text-black d-block"
        >
          <div class="row">
            <div class="col-md-7 mb-2">
              <p class="fw-semibold">System Block</p>
            </div>
            <div class="col-md-5 mb-2 text-end">
              <small>12 January 2025 at 10:20pm</small>
            </div>
          </div>
          <p class="text-1">
            [Driver name] has been blocked due to not updating the amount on this order
            [#3020211]
          </p>
        </a>
        <div class="row align-items-center">
          <div class="col-6">
            <a
              href="javascript:"
              class="btn-blue-1 text-decoration-none d-table"
              onclick="showToast()"
              ><img
                src="/images/suspend-driver-icon.svg"
                width="20"
                height="20"
                alt="blocked"
              />
              Unblock Driver</a
            >
          </div>
          <div class="col-6 text-end">
            <a
              href="javascript:"
              class="text-decoration-none fw-medium text-black inorderchatopener"
              title="Chat with Driver"
            >
              <img
                src="/images/chat-icon.svg"
                width="18"
                height="18"
                alt="Chat"
                class="ms-1"
              />
            </a>
          </div>
        </div>
        <div class="toast-container position-relative mt-3 w-100">
          <div
            id="unblocknotification"
            class="toast align-items-center bg-green-1 border-0 w-100 shadow-none"
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
          >
            <div class="d-flex">
              <div class="toast-body">
                <h5 class="fw-bold text-white">Unblocked Successfully</h5>
                <p class="fw-medium text-white">
                  [Driver Name] has been successfully unblocked. Now he's ready to take
                  the next order.
                </p>
              </div>
              <button
                type="button"
                class="btn-close btn-close-white me-2 ms-auto mt-2 opacity-100 shadow-none"
                data-bs-dismiss="toast"
                aria-label="Close"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
    items: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      drawer: false,
      loading: false,
    };
  },
  methods: {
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
