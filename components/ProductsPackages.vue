<template>
  <v-list>
    <package-item v-for="item in list" :key="item._id" :packageData="{
      value: item.value,
      name: item.name,
      enabled: item.enabled,
    }" :id="item._id" :totalWeight="totalWeight" :save="save" />
  </v-list>
</template>

<script>
import { calculatePackageDistribution } from '~/utils/utils';

export default {
  props: {
    id: {
      type: String,
      default: "",
    },
    totalWeight: {
      type: Number,
      default: 0,
    },
    save: {
      type: Number,
      default: 1,
    },
  },
  data() {
    return {
      loading: false,
      list: [],
    };
  },
  mounted() {
    this.loadInfo();
  },
  methods: {
    loadInfo() {
      this.loading = true;
      const list = calculatePackageDistribution(this.totalWeight)
      this.list = list.result
      // this.$axios({
      //   url: `/api/v1/product-packages?deleted=false&product=${this.id}`,
      //   method: "get",
      // })
      //   .then((response) => {
      //     this.loading = false;
      //     if (response.data.status) {
      //       this.list = response.data.data;
      //     } else if (response.data.message) {
      //       this.$root.Notification.error(response.data.message);
      //     }
      //   })
      //   .catch((e) => {
      //     this.loading = false;
      //     if (e?.response?.data?.message)
      //       this.$root.Notification.error(e.response.data.message);
      //     else {
      //       this.dialog = false;
      //     }
      //   });
    },
  },
};
</script>
