<template>
  <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0 mr-2">
    <div class="row gx-2 align-center justify-end">
      <div class="col-2" v-for="(label, status) in statusMap" :key="status">
        <v-card rounded="lg" class="py-1 px-3 d-flex align-center justify-space-between" flat :class="{
          'bg-grey-lighten-3': selectedStatus === status,
          [`text-${label.color}`]: true,
        }" @click="toggleStatus(status)">
          <p class="fw-semibold">{{ label.title }}</p>
          <p class="title-1">{{ total?.[label.key] || 0 }}</p>
        </v-card>
      </div>
    </div>
    <v-dialog v-model="dialog" max-width="800">
      <v-card>
        <div class="d-flex align-center justify-space-between">
          <v-card-title>Destination Info ({{ dialogData?.length }})</v-card-title>
          <v-btn icon @click="closeDialog" class="mr-2">
            <v-icon>{{ mdiClose }}</v-icon>
          </v-btn>
        </div>
        <v-list>
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left font-weight-bold">Order</th>
                  <!-- <th class="text-left font-weight-bold">Distance</th> -->
                  <th class="text-left font-weight-bold">Duration</th>
                  <th class="text-left font-weight-bold">Driver</th>
                  <th class="text-left font-weight-bold">ETA</th>
                  <!-- <th class="text-left font-weight-bold">Address</th> -->
                  <th class="text-left font-weight-bold">Destination</th>
                  <th class="text-left font-weight-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in dialogData" :key="item._id">
                  <td class="fw-medium">
                    <nuxt-link :to="`/orders/details/${item._id}`"
                      class="text-black fw-semibold text-decoration-underline">#{{ item.orderId }}</nuxt-link>
                  </td>
                  <!-- <td class="fw-medium text-no-wrap">{{ item.distance }}</td> -->
                  <td class="fw-medium text-no-wrap">{{ item.ETADuration }}</td>
                  <td class="fw-medium text-no-wrap">
                    <nuxt-link :to="`/staffs/drivers/details/${item?.driver?._id}`">
                      {{ item?.driver?.fullName }}
                    </nuxt-link>
                  </td>
                  <td class="fw-medium text-no-wrap">{{ formatTime(item.expectedDeliveryTime) }}</td>
                  <!-- <td class="fw-medium text-no-wrap">{{ item.address }}</td> -->
                  <td class="fw-medium text-no-wrap">{{ item.destination }}</td>
                  <td class="fw-medium text-no-wrap">
                    <span :class="{
                      'badge badge-red-1': item.status?.includes('CANCELLED'),
                      'badge badge-yellow-1': item.status?.includes('PROGRESS'),
                      'badge badge-green-1': item.status?.includes('DELIVERED'),
                      'badge badge-blue-1': item.status?.includes('PENDING') || item.status?.includes('RESCHEDULE'),
                    }">
                      {{ item.status?.replaceAll("_", " ") }}</span>
                  </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
        </v-list>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { mdiClose } from '@mdi/js';
import { formatTime } from '~/utils/utils';

export default {
  props: {
    total: {
      type: Object,
      default: () => ({}),
    },
    orders: {
      type: Array,
      default: () => [],
    }
  },
  data() {
    return {
      dialog: false,
      dialogData: [],
      formatTime,
      mdiClose,
      selectedStatus: null,
      statusMap: {
        PENDING: { title: 'Pending', color: 'blue-1', key: 'pending' },
        PROGRESS: { title: 'In-Progress', color: 'orange-1', key: 'inProgress' },
        DELIVERED: { title: 'Delivered', color: 'green-1', key: 'delivered' },
        CANCELLED: { title: 'Cancelled', color: 'red-1', key: 'cancelled' },
      },
    };
  },
  watch: {
    dialog(val) {
      if (!val) {
        this.selectedStatus = null;
        this.dialogData = [];
        this.$emit('update', null);
      }
    }
  },
  methods: {
    toggleStatus(status) {
      if (this.selectedStatus === status) {
        this.selectedStatus = null;
        this.dialog = false;
        this.dialogData = [];
        this.$emit('update', null);
      } else {
        this.selectedStatus = status;
        const filtered = this.orders.filter(order => order.status.includes(status));
        this.dialogData = filtered;
        if (!filtered.length) return;
        this.dialog = true;
        this.$emit('update', status);
      }
    },
    closeDialog() {
      this.selectedStatus = null;
      this.dialog = false;
      this.dialogData = [];
      this.$emit('update', null);
    }
  },
};
</script>
