<template>
  <v-card class="p-3 rounded-4 h-100" flat>
    <div class="card-header-1 row align-items-start justify-start">
      <div class="col-8">
        <p class="title-2">Most Selling Area</p>
      </div>
      <div class="col-4">
        <nuxt-link to="/deliveries/delivered"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0">View All</nuxt-link>
      </div>
    </div>
    <div class="cc-body-1 mt-3 msa-table-holder">
      <v-simple-table>
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-left font-weight-bold">Area</th>
              <th class="text-left font-weight-bold">Drivers</th>
              <th class="text-left font-weight-bold">Total</th>
              <th class="text-left font-weight-bold">Collection</th>
              <th class="text-left font-weight-bold">Unpaid</th>
              <th class="text-left font-weight-bold">Orders</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item.key">
              <td class="fw-medium">{{ item._id }}</td>
              <td>
                <most-selling-area-driver-view :items="item.drivers" />
              </td>
              <td>{{ formatWeight(item.orderQuantity) }}</td>
              <td>${{ item.paidCollection }}</td>
              <td :class="{
                'text-orange-1': item.unpaidCollection > 0,
                'text-green-1': item.unpaidCollection <= 0,
              }">
                ${{ item.unpaidCollection }}
              </td>
              <td>{{ item.orders }}</td>
            </tr>
          </tbody>
        </template>
      </v-simple-table>
    </div>
  </v-card>
</template>

<script>
import { formatWeight } from '~/utils/utils';

export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
    originalStart: {
      type: String,
      default: "",
    },
    originalEnd: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      formatWeight,
      loading: false,
      items: [],
      allItems: [],
    };
  },
  mounted() {
    this.getData();
  },
  watch: {
    defaultQuery(newVal) {
      this.getData();
    },
  },
  methods: {
    async getData() {
      this.items = [];
      this.loading = true;
      try {
        const { data } = await this.$axios({
          url: `/api/v1/dashboard/most-selling-area${this.defaultQuery}`,
          method: "get",
        });
        this.loading = false;
        if (data.status) {
          this.allItems = data.data;
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          originalStart.setHours(0, 0, 0, 0);
          originalEnd.setHours(23, 59, 59, 999);
          this.items = this.allItems.filter(order => {
            const createdAt = new Date(order.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          });
          const sumByKey = (key, list) => list.reduce((total, date) => total + (date[key] || 0), 0);
          this.items = this.items.map((item) => {
            return {
              ...item,
              orderQuantity: sumByKey("orderQuantity", item),
              paidCollection: sumByKey("paidCollection", item),
              unpaidCollection: sumByKey("unpaidCollection", item),
              orders: item.length,
            };
          });

        } else if (data.message) this.$root.Notification.error(response.data.message);
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    },
  },
};
</script>
