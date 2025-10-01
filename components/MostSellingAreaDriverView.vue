<template>
  <v-dialog v-model="dialog" max-width="350">
    <template v-slot:activator="{ on, attrs }">
      <a
        v-if="items.length > 1"
        v-bind="attrs"
        v-on="on"
        class="order-id-text-1 text-decoration-none"
      >
        {{
          `${items[0]?.fullName + " " + items[0]?.lastName}"} +${
            items.length - 1
          }`
        }}
      </a>
      <a
        v-else-if="items.length === 1"
        v-bind="attrs"
        v-on="on"
        class="order-id-text-1 text-decoration-none"
      >
        {{ `${items[0].fullName} ${items[0].lastName}` }}
      </a>
      <a
        v-else
        v-bind="attrs"
        v-on="on"
        class="order-id-text-1 text-decoration-none"
      >
        Drivers
      </a>
    </template>
    <v-card class="pa-4">
      <div class="d-flex align-center justify-space-between">
        <v-card-title class="font-weight-bold">Drivers</v-card-title>
        <v-btn icon @click="dialog = false">
          <v-icon>{{ mdiClose }}</v-icon>
        </v-btn>
      </div>
      <v-divider class="pa-0 ma-0" />
      <v-list class="pa-0 ma-0">
        <v-list-item
          v-for="driver in items"
          :key="driver._id"
          :to="`/staffs/drivers/details/${driver._id}`"
        >
          <v-list-item-content>
            <v-list-item-title>
              {{ driver.fullName }} {{ driver.lastName }}
            </v-list-item-title>
          </v-list-item-content>
          <v-list-item-action>
            <v-icon>mdi-chevron-right</v-icon>
          </v-list-item-action>
        </v-list-item>
      </v-list>
      <h3 v-if="items.length === 0">-</h3>
    </v-card>
  </v-dialog>
</template>

<script>
import { mdiClose } from "@mdi/js";

export default {
  props: {
    items: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      mdiClose,
      dialog: false,
    };
  },
};
</script>
