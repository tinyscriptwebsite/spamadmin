<template>
  <div>
    <div v-if="loading">
      <v-progress-linear indeterminate height="10" class="rounded-xl"></v-progress-linear>
    </div>
    <div v-else>
      <v-divider />
      <div class="d-flex align-center justify-space-between">
        <p class="co-title-2 mt-4 mb-2">Drivers</p>
        <p>{{ list.length }}</p>
      </div>
      <!-- <div class="ado-drivers-list">
        <label
          v-for="item in list"
          :key="item._id"
          for="drcheckmark1"
          class="ado-driver-item"
        >
          <input type="checkbox" class="ado-driver-check" />
          <div class="ado-driver-item-left">
            <div class="ado-driver-dp-holder">
              <img
                src="/images/dp-2.webp"
                width="60"
                height="60"
                class="object-fit-cover w-100 h-100"
                alt="Driver Name"
              />
            </div>
            <div class="ado-driver-cntnt-holder">
              <p class="ado-driver-name1 mb-1">
                {{ item.fullName }}
                <span v-if="item.status === 'Available'" class="badge badge-green-1 ms-2"
                  >Available</span
                >
                <span
                  v-else-if="item.status === 'Unavailable'"
                  class="badge badge-red-1 ms-2"
                  >Unavailable</span
                >
                <span v-else-if="item.status === 'Offline'" class="badge badge-red-1 ms-2"
                  >Offline</span
                >
                <span
                  v-else-if="item.status === 'in-progress'"
                  class="badge badge-yellow-1 ms-2"
                  >in-progress</span
                >
              </p>
              <p class="ado-driver-areacode1">
                Area Code: <strong>{{ item.area.join(", ") }}</strong>
              </p>
            </div>
          </div>
          <div class="ado-driver-item-right text-end">
            <p class="ado-driver-select-btn d-table text-center ms-auto">Select</p>
          </div>
        </label>
      </div> -->
      <v-autocomplete
        v-model="selected"
        :items="list"
        outlined
        class="rounded-lg"
        color="blue-grey lighten-2"
        placeholder="Please select the driver"
        item-text="fullName"
        item-value="_id"
        counter
        clearable
        :clear-icon="mdiClose"
        :menu-props="{
          nudgeBottom: 5 + 'px',
          zIndex: 999,
          rounded: 'lg',
        }"
      >
        <template v-slot:item="data">
          <!-- <v-list-item-avatar>
            <img :src="data.item.avatar" />
          </v-list-item-avatar> -->
          <v-list-item-content>
            <v-list-item-title>
              <p class="ado-driver-name1 mb-1">
                {{ data.item.fullName }}
                <span
                  v-if="data.item.status === 'Available'"
                  class="badge badge-green-1 ms-2"
                  >Available</span
                >
                <span
                  v-else-if="data.item.status === 'Unavailable'"
                  class="badge badge-red-1 ms-2"
                  >Unavailable</span
                >
                <span
                  v-else-if="data.item.status === 'Offline'"
                  class="badge badge-red-1 ms-2"
                  >Offline</span
                >
                <span
                  v-else-if="data.item.status === 'in-progress'"
                  class="badge badge-yellow-1 ms-2"
                  >in-progress</span
                >
              </p>
            </v-list-item-title>
            <v-list-item-subtitle
              >Area Code : {{ data.item.area.join(", ") }}</v-list-item-subtitle
            >
          </v-list-item-content>
        </template>
      </v-autocomplete>
    </div>
  </div>
</template>

<script>
import { mdiClose } from "@mdi/js";
export default {
  props: {
    postalCode: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      mdiClose,
      loading: false,
      selected: undefined,
      list: [],
    };
  },
  mounted() {
    this.findBestDriver();
  },
  watch: {
    selected(newVal) {
      this.$emit("update", newVal);
    },
  },
  methods: {
    findBestDriver() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/suggest-driver`,
        method: "post",
        data: {
          postalCode: this.postalCode,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.list = response.data.data;
            setTimeout(() => {
              if (this.list.length) {
                this.selected = this.list[0]?._id || undefined;
                this.$emit("update", this.list[0]?._id);
              }
            }, 200);
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          else {
            this.dialog = false;
          }
        });
    },
  },
};
</script>
