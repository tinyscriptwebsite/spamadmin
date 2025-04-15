<template>
  <div>
    <v-progress-circular v-if="loading" indeterminate />
    <div v-else>
      {{ items.length }}
      <a class="list-action-1" title="View Drivers" @click="drawer = true"
        ><i class="fas fa-eye"></i
      ></a>
    </div>
    <v-navigation-drawer
      overlay-color="blue"
      :hide-overlay="false"
      v-model="drawer"
      fixed
      right
      width="450"
      app
    >
      <div class="slider-1 active" id="drivers-slider">
        <div class="charts-header mb-3">
          <p class="charts-title-1">Drivers</p>
          <a @click="drawer = false" class="slider-1-closer" title="Close"
            ><i class="fas fa-times"></i
          ></a>
        </div>
        <div v-for="item in items" :key="item._id" class="drivers-list-item-1">
          <div class="drivers-list-item-dp-holder">
            <img
              v-if="item.avatar"
              :src="`http://api.spamadmin.cloud/files/${item.avatar}`"
              width="40"
              height="40"
              :class="item.fullName"
              class="object-fit-cover"
            />
            <img
              v-else
              src="/images/user-placeholder.webp"
              width="40"
              height="40"
              :class="item.fullName"
              class="object-fit-cover"
            />
          </div>
          <div class="drivers-list-item-cntn-holder">
            <a href="driver-details.php" class="text-decoration-none drivers-list-dr-name"
              >{{ item.fullName }}
              <small
                :class="{
                  'text-green-1': item.isOnline,
                  'text-red-1': !item.isOnline,
                  'ms-1 fw-medium': true,
                }"
                >{{ item.isOnline ? "Online" : "Offline" }}</small
              ></a
            >
            <div class="d-flex flex-wrap mt-1">
              <span
                v-for="(areaCode, index) in item.workingArea"
                :key="`${index}-${areaCode}`"
                class="badge me-2 spam-badge-1 text-uppercase"
                >{{ areaCode }}</span
              >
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
    despatcherId: {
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
  created() {
    this.getData();
  },
  methods: {
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/dispatcher-drivers/${this.despatcherId}?&fields=fullName,workingArea,isOnline,avatar`,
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
