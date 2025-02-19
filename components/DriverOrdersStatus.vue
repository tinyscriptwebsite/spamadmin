<template>
  <div class="row gx-3 mt-2 row-cols-lg-5">
    <div class="col mb-3">
      <div class="card rounded-4 p-3">
        <div class="card-body-1 row align-items-center cursor-pointer">
          <div class="col-8">
            <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
              Delivery Pending
            </p>
          </div>
          <div class="col-4 text-end">
            <p class="title-1">{{ payload?.pending }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="col mb-3">
      <div class="card rounded-4 p-3">
        <div class="card-body-1 row align-items-center cursor-pointer">
          <div class="col-8">
            <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
              Delivery In-progress
            </p>
          </div>
          <div class="col-4 text-end">
            <p class="title-1">{{ payload?.in_progress }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="col mb-3">
      <div class="card rounded-4 p-3">
        <div class="card-body-1 row align-items-center cursor-pointer">
          <div class="col-8">
            <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
              Delivered
            </p>
          </div>
          <div class="col-4 text-end">
            <p class="title-1">{{ payload?.delivered }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="col mb-3">
      <div class="card rounded-4 p-3">
        <div class="card-body-1 row align-items-center cursor-pointer">
          <div class="col-8">
            <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
              Delivery Cancelled
            </p>
          </div>
          <div class="col-4 text-end">
            <p class="title-1">{{ payload?.cancelled }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="col mb-3">
      <div class="card rounded-4 p-3">
        <div class="card-body-1 row align-items-center rollover-opener cursor-pointer">
          <div class="col-8">
            <p class="card-header-text-2 fw-semibold text-dark text-decoration-underline">
              Roll-Over
            </p>
          </div>
          <div class="col-4 text-end">
            <p class="title-1">-</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      payload: undefined,
      loading: false,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/dashboard/driver-orders-status-counter/${this.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.payload = response.data.data;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(response.data.message);
        });
    },
  },
};
</script>
