<template>
  <div>
    <loading-card v-if="loading" />
    <div v-else>
      <div class="row gx-3 align-items-center">
        <div class="col-5 mb-3 d-inline-flex align-items-center">
          <a
            @click="$router.go(-1)"
            class="text-decoration-none me-3 text-dark opacity-75 title-1"
            ><i class="fas fa-long-arrow-left"></i
          ></a>
          <div class="od-driver-card">
            <div class="od-driver-card-dp-holder">
              <img
                v-if="data?.avatar"
                :src="`http://api.spamadmin.cloud/files/${data?.avatar}`"
                :alt="data?.fullName"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
              <img
                v-else
                src="/images/user-placeholder.webp"
                :alt="data?.fullName"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
            </div>
            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-status-1 line-height-1">Customer</p>
              <p class="od-driver-card-name">{{ data?.fullName }}</p>
              <p class="od-driver-card-status-1 line-height-1">
                Added by {{ data?.creator?.fullName }} on
                {{
                  data?.createdAt
                    ? new Date(data?.createdAt).toISOString().split("T")[0]
                    : "-"
                }}
              </p>
            </div>
          </div>
        </div>
        <div class="col-7 mb-3 text-end d-inline-flex justify-content-end">
          <complaint
            v-if="$route.params.id"
            :defaultQuery="`?people=${$route.params.id}`"
            :showWithText="true"
          />
          <a
            class="btn-blue-1 me-1 d-inline-block white--text"
            @click="showAverage = !showAverage"
            ><img
              src="/images/orders-icon-1.webp"
              alt="order"
              width="16"
              height="18"
              class="mw-100 h-auto me-1"
            />
            {{ showAverage ? "Hide" : "View" }} Average Orders</a
          >
          <delete-client :showAsBtn="true" @update="afterDeleteClient" />
          <div class="form-group mt-1">
            <datepicker-component />
          </div>
        </div>
      </div>
      <div class="row gx-3">
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
            data-id="#od-orders"
          >
            <p class="card-header-text-1 text-dark mb-1">Total Orders</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">825</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
            data-id="#od-spending"
          >
            <p class="card-header-text-1 text-dark mb-1">Total Spending</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">$9,825</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-red-1">- 22%</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
            data-id="#od-qty"
          >
            <p class="card-header-text-1 text-dark mb-1">Total Quantity</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">85kg</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
            data-id="#od-collection"
          >
            <p class="card-header-text-1 text-dark mb-1">Unpaid Collection</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">$903</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
            data-id="#pc-collection"
          >
            <p class="card-header-text-1 text-dark mb-1">Paid Collection</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">$9,903</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-2 mb-3">
          <div
            class="card rounded-4 p-3 cursor-pointer ao-analytics-opener"
            data-id="#cancelled-order-slider"
          >
            <p class="card-header-text-1 text-dark mb-1">Cancelled Orders</p>
            <div class="row align-items-end">
              <div class="col-lg-8">
                <p class="title-1">13</p>
              </div>
              <div class="col-lg-4 text-end">
                <p class="card-header-text-2 text-green-1">+22%</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 mb-3">
          <div class="card rounded-4 p-3">
            <nuxt-link
              v-if="data"
              :to="'/clients/edit/' + data?._id"
              class="od-edit-btn-1 text-blue-1"
              ><i class="fas fa-pencil"></i
            ></nuxt-link>
            <div class="row">
              <div class="col-md-3">
                <p class="text-1 opacity-50 mb-1">Full Name</p>
                <p class="text-2">{{ data?.fullName }}</p>
              </div>
              <div class="col-md-3">
                <p class="text-1 opacity-50 mb-1">Phone Number</p>
                <p class="text-2">{{ data?.phone }}</p>
              </div>
              <div class="col-md-6">
                <p class="text-1 opacity-50 mb-1">Address</p>
                <p class="text-2">{{ data?.address }}</p>
              </div>
            </div>
          </div>
        </div>
        <v-scale-transition hide-on-leave>
          <average-orders v-if="showAverage" :defaultQuery="`&client=${data?._id}`" />
        </v-scale-transition>
        <orders-list v-if="data" :defaultQuery="`&client=${data?._id}`" />
        <div class="col-12">
          <p class="text-center mt-3 line-height-1">
            <small>Copyright @ {{ new Date().getFullYear() }} SpamFolder</small>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Clients / Client Details");
  },
  data() {
    return {
      showAverage: false,
      loading: false,
      data: undefined,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    afterDeleteClient() {},
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.$route.params.id}`,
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
