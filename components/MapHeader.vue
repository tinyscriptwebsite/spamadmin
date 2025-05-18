<template>
  <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0 mr-2">
    <div class="row gx-2 align-center justify-end">
      <div class="col-2">
        <v-card
          rounded="lg"
          class="py-1 px-3 d-flex align-center justify-space-between"
          flat
          @click="$emit('update', 'PENDING')"
        >
          <p class="fw-semibold text-blue-1">Pending</p>
          <p class="title-1">{{ total?.pending || 0 }}</p>
        </v-card>
      </div>
      <div class="col-2">
        <v-card
          rounded="lg"
          class="py-1 px-3 d-flex align-center justify-space-between"
          flat
          @click="$emit('update', 'PROGRESS')"
        >
          <p class="fw-semibold text-orange-1">In-Progress</p>
          <p class="title-1">{{ total?.inProgress || 0 }}</p>
        </v-card>
      </div>
      <div class="col-2">
        <v-card
          rounded="lg"
          class="py-1 px-3 d-flex align-center justify-space-between"
          flat
          @click="$emit('update', 'DELIVERED')"
        >
          <p class="fw-semibold text-green-1">Delivered</p>
          <p class="title-1">{{ total?.delivered || 0 }}</p>
        </v-card>
      </div>
      <div class="col-2">
        <v-card
          rounded="lg"
          class="py-1 px-3 d-flex align-center justify-space-between"
          flat
          @click="$emit('update', 'CANCELLED')"
        >
          <p class="fw-semibold text-red-1">Cancelled</p>
          <p class="title-1">{{ total?.cancelled || 0 }}</p>
        </v-card>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    total: {
      type: Object,
      default() {
        return {};
      },
    },
  },
};
</script>
