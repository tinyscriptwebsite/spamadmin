<template>
  <div>
    <div v-if="loading">
      <v-progress-linear indeterminate height="10" class="rounded-xl"></v-progress-linear>
    </div>
    <div v-else>
      <div class="d-flex align-center justify-space-between">
        <p class="co-title-2">Drivers</p>
        <p>{{ list.length }}</p>
      </div>
      <v-row>
        <v-col cols="12">
          <v-autocomplete
            v-model="selected"
            :items="list"
            outlined
            class="rounded-lg mt-3"
            color="blue-grey lighten-2"
            placeholder="Please select the driver"
            item-text="fullName"
            item-value="_id"
            counter
            clearable
            :clear-icon="mdiClose"
            :menu-props="{
              nudgeBottom: 20 + 'px',
              zIndex: 999,
              rounded: 'lg',
            }"
          >
            <template v-slot:item="data">
              <v-list-item-avatar>
                <img
                  v-if="data.item?.avatar"
                  :src="`http://api.spamadmin.cloud/files/${data.item?.avatar}`"
                  :alt="data.item?.fullName"
                  width="54"
                  height="54"
                  class="object-fit-cover w-100 h-100"
                />
                <img
                  v-else
                  src="/images/user-placeholder.webp"
                  :alt="data.item?.fullName"
                  width="54"
                  height="54"
                  class="object-fit-cover w-100 h-100"
                />
              </v-list-item-avatar>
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
                      v-else-if="data.item.status === 'NoCapacity'"
                      class="badge badge-orange-1 ms-2"
                      >NoCapacity</span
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
        </v-col>
      </v-row>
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
    postalCode(newVal) {
      if (newVal) this.findBestDriver();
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
