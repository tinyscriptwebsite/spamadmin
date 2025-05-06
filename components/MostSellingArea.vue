<template>
  <v-card class="p-3 rounded-4 h-100" flat>
    <div class="card-header-1 row align-items-start justify-start">
      <div class="col-8">
        <p class="title-2">Most Selling Area</p>
      </div>
      <div class="col-4">
        <nuxt-link
          to="/deliveries/delivered"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
          >View All</nuxt-link
        >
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
              <td>{{ item._id }}</td>
              <td>
                <div v-for="driver in item.drivers" :key="driver._id">
                  <nuxt-link
                    :to="`/staffs/drivers/details/${driver._id}`"
                    class="text-caption"
                  >
                    {{ driver.fullName }}
                  </nuxt-link>
                </div>
              </td>
              <td>{{ item.orderQuantity / 1000 }}kg</td>
              <td>${{ item.paidCollection }}</td>
              <td>${{ item.unpaidCollection }}</td>
              <td>{{ item.orders }}</td>
            </tr>
          </tbody>
        </template>
      </v-simple-table>
      <!-- <table id="msatable" class="display nowrap orders-table">
        <thead>
          <tr>
            <th>Area Code</th>
            <th>Driver</th>
            <th>Total Sales</th>
            <th>Collection</th>
            <th>Unpaid Collection</th>
            <th>Orders</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><p class="fw-medium">M2N 3X0</p></td>
            <td>
              <a href="driver-details.php" class="order-id-text-1 text-decoration-none"
                >John Henry</a
              >
            </td>
            <td>201 kg</td>
            <td>$821.00</td>
            <td class="text-orange-1">$21.00</td>
            <td>43</td>
          </tr>
          <tr>
            <td><p class="fw-medium">M2N 2X1</p></td>
            <td>
              <a href="driver-details.php" class="order-id-text-1 text-decoration-none"
                >Noah John</a
              >
            </td>
            <td>132 kg</td>
            <td>$590.00</td>
            <td class="text-orange-1">$90.00</td>
            <td>34</td>
          </tr>
          <tr>
            <td><p class="fw-medium">M2N 2X3</p></td>
            <td>
              <a href="driver-details.php" class="order-id-text-1 text-decoration-none"
                >Walliam Jackson</a
              >
            </td>
            <td>92 kg</td>
            <td>$425.00</td>
            <td class="text-orange-1">$12.00</td>
            <td>32</td>
          </tr>
          <tr>
            <td><p class="fw-medium">M2N 3X4</p></td>
            <td>
              <a href="driver-details.php" class="order-id-text-1 text-decoration-none"
                >Jackson</a
              >
            </td>
            <td>93 kg</td>
            <td>$348.00</td>
            <td class="text-orange-1">$48.00</td>
            <td>30</td>
          </tr>
          <tr>
            <td><p class="fw-medium">M2N 3X1</p></td>
            <td>
              <a href="driver-details.php" class="order-id-text-1 text-decoration-none"
                >Noah John</a
              >
            </td>
            <td>86 kg</td>
            <td>$307.00</td>
            <td class="text-orange-1">$67.00</td>
            <td>26</td>
          </tr>
        </tbody>
      </table> -->
    </div>
  </v-card>
</template>

<script>
export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      items: [],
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
          this.items = data.data;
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
