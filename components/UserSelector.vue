<template>
  <div>
    <v-autocomplete
      :label="label"
      :placeholder="`Please select your ${label}`"
      outlined
      class="rounded-lg"
      v-model="selected"
      :loading="loading"
      item-value="_id"
      clearable
      background-color="white"
      item-text="fullName"
      dense
      hide-details
      :items="onlineDriversList"
      :menu-props="{
        zIndex: 999,
        rounded: 'lg',
      }"
      @change="onDriverChange"
    >
      <template v-slot:item="data">
        <template>
          <v-list-item-content>
            <v-list-item-title
              >{{ data.item.fullName }} {{ data.item.lastName }}
            </v-list-item-title>
            <v-list-item-subtitle>
              {{ data.item.isOnline ? "Online" : "Offline" }} -
              {{ data.item.isLive ? "Connected" : "Disconnected" }}
            </v-list-item-subtitle>
          </v-list-item-content>
        </template>
      </template>
    </v-autocomplete>

    <v-dialog v-model="showConfirmation" max-width="400" v-if="isOrderMode">
      <v-card>
        <v-card-title class="text-h6">
          <i class="fas fa-exclamation-triangle text-warning me-2"></i>
          Confirm Driver Change
        </v-card-title>
        <v-card-text>
          Are you sure you want to change the driver for this order?
          <br /><br />
          <strong>Current Driver:</strong> {{ currentDriverName }}
          <br />
          <strong>New Driver:</strong> {{ newDriverName }}
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" text @click="showConfirmation = false">
            Cancel
          </v-btn>
          <v-btn color="primary" @click="confirmDriverChange">
            Yes, Change Driver
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  props: {
    label: {
      type: String,
      default: "User",
    },
    defaultQuery: {
      type: String,
      default: "&role=DRIVER",
    },
    value: {
      type: [String, Object],
      default: null,
    },
    driversList: {
      type: Array,
      default: () => [],
    },
    // New props for order mode
    isOrderMode: {
      type: Boolean,
      default: false,
    },
    postalCode: {
      type: String,
      default: "",
    },
    orderId: {
      type: String,
      default: "",
    },
    currentDriverId: {
      type: String,
      default: "",
    },
  },
  mounted() {
    this.loadInfo();
  },
  data() {
    return {
      loading: false,
      list: [],
      selected: this.value,
      // Order mode specific data
      showConfirmation: false,
      pendingDriverChange: null,
      currentDriverName: "",
      newDriverName: "",
    };
  },
  computed: {
    onlineDriversList() {
      // When order mode is enabled, show only online drivers
      if (this.isOrderMode) {
        return this.list.filter((driver) => driver.isOnline === true);
      }
      // When not in order mode, show all drivers
      return this.list;
    },
  },
  watch: {
    value(val) {
      this.selected = val;
    },
    driversList: {
      immediate: true,
      handler(newVal) {
        if (newVal.length) {
          this.list = newVal;
        }
      },
    },
    postalCode(newVal) {
      // Reload drivers when postal code changes in order mode
      if (this.isOrderMode && newVal && newVal.length >= 3) {
        this.loadInfo();
      }
    },
  },
  methods: {
    onDriverChange() {
      const selectedDriver = this.onlineDriversList.find(
        (driver) => driver._id === this.selected
      );

      // If order mode is enabled and this is a driver change (not initial selection)
      if (
        this.isOrderMode &&
        this.orderId &&
        this.currentDriverId &&
        selectedDriver &&
        selectedDriver._id !== this.currentDriverId
      ) {
        this.pendingDriverChange = selectedDriver;
        this.currentDriverName =
          this.onlineDriversList.find((d) => d._id === this.currentDriverId)
            ?.fullName +
            " " +
            this.onlineDriversList.find((d) => d._id === this.currentDriverId)
              ?.lastName || "Unknown";
        this.newDriverName =
          selectedDriver.fullName + " " + selectedDriver.lastName;
        this.showConfirmation = true;
        // Revert the selection until confirmed
        this.selected = this.currentDriverId;
      } else {
        // For order mode, emit driverChanged instead of update to prevent state reset
        if (this.isOrderMode) {
          this.$emit("driverChanged", selectedDriver);
        } else {
          this.$emit("update", selectedDriver);
        }
      }
    },

    async confirmDriverChange() {
      if (!this.pendingDriverChange || !this.orderId) return;

      try {
        this.loading = true;

        // Call API to change driver
        const response = await this.$axios({
          url: `/api/v1/order/change-driver`,
          method: "put",
          data: {
            orderId: this.orderId,
            newDriverId: this.pendingDriverChange._id,
          },
        });

        this.loading = false;

        if (response.data.status) {
          this.showConfirmation = false;
          this.selected = this.pendingDriverChange._id;
          // Don't emit update event to prevent drawer close
          this.$emit("driverChanged", this.pendingDriverChange);
          this.$root.Notification.success("Driver changed successfully");
        } else {
          this.$root.Notification.error(
            response.data.message || "Failed to change driver"
          );
        }
      } catch (e) {
        this.loading = false;
        this.$root.Notification.error(
          e?.response?.data?.message || "Failed to change driver"
        );
      }
    },

    async loadInfo() {
      try {
        this.loading = true;
        if (this.driversList.length) {
          this.list = this.driversList;
          this.loading = false;
          return;
        }

        // If order mode is enabled and postal code is provided, use the nearest driver API
        if (this.isOrderMode && this.postalCode) {
          const response = await this.$axios({
            url: `/api/v1/customer?page=1&limit=500&deleted=false&fields=fullName,lastName,isOnline,isLive,hasAccess,activeOrder,workingArea,${this.defaultQuery}&postalCode=${this.postalCode}&currentDriverId=${this.currentDriverId}`,
            method: "get",
          });

          this.loading = false;
          if (response.data.status) {
            this.list = response.data.data;
            this.$emit("driversList", response.data.data);
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        } else {
          // Regular driver loading
          const response = await this.$axios({
            url: `/api/v1/customer?page=1&limit=500&deleted=false&fields=fullName,lastName,isOnline,hasAccess,isLive,activeOrder,workingArea${this.defaultQuery}`,
            method: "get",
          });

          this.loading = false;
          if (response.data.status) {
            this.list = response.data.data;
            this.$emit("driversList", response.data.data);
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        }
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message) {
          this.$root.Notification.error(e.response.data.message);
        } else {
          this.$root.Notification.error(
            "An unexpected error occurred in User Selector"
          );
        }
      }
    },
  },
};
</script>
