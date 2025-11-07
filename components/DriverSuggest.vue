<template>
  <div>
    <div v-if="loading">
      <v-progress-linear
        indeterminate
        height="10"
        class="rounded-xl"
      ></v-progress-linear>
    </div>
    <div v-else>
      <div class="d-flex align-center justify-space-between">
        <p class="co-title-2">
          Drivers <span class="text-danger">*</span>
          <span
            v-if="showNearestTitle && list.length > 0"
            class="co-title-2"
            style="font-size: 14px"
            >(No driver available for given postal code. Showing nearby
            drivers)</span
          >
        </p>
        <p>{{ list.length }}</p>
      </div>
      <v-row>
        <v-col cols="12">
          <v-autocomplete
            v-model="selected"
            :items="list"
            outlined
            no-data-text="No driver available for given postal code."
            class="rounded-lg mt-3"
            color="blue-grey lighten-2"
            :class="{ 'field-error': hasError }"
            placeholder="Please select the driver"
            item-text="fullName"
            item-value="_id"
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
                      v-if="data.item.status === 'Online'"
                      class="badge badge-green-1 ms-2"
                      >Online</span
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
                  >Area Code :
                  {{ data.item.area.join(", ") }}</v-list-item-subtitle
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
import { debounce } from "lodash";

export default {
  props: {
    postalCode: {
      type: String,
      default: "",
    },
    hasError: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      mdiClose,
      showNearestTitle: false,
      loading: false,
      selected: undefined,
      list: [],
      debouncedFindBestDriver: null, // Will hold our debounced function
    };
  },
  created() {
    // Create the debounced function with 1000ms delay
    this.debouncedFindBestDriver = debounce(this.findBestDriver, 1000);
  },
  watch: {
    selected(newVal) {
      this.$emit("update", newVal);
    },
    postalCode(newVal) {
      if (newVal && newVal.length >= 3) {
        this.loading = true;
        this.debouncedFindBestDriver();
      } else {
        // Cancel any pending debounced calls if postal code is invalid
        this.debouncedFindBestDriver.cancel();
        this.loading = false;
      }
    },
  },
  methods: {
    findBestDriver() {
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
            this.showNearestTitle = !this.list[0]?.area.includes(
              this.postalCode
            );
            console.log(this.showNearestTitle, this.list);

            this.selected = this.list[0]?._id || undefined;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message) {
            this.$root.Notification.error(e.response.data.message);
          }
        });
    },
  },
  beforeDestroy() {
    // Cancel any pending debounced calls when component is destroyed
    this.debouncedFindBestDriver.cancel();
  },
};
</script>

<style scoped>
.field-error {
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
}

.field-error:focus {
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
}
</style>
