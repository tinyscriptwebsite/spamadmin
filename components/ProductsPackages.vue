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
  watch: {
    totalWeight(newVal) {
      this.loadInfo(newVal);
    },
  },
  mounted() {
    this.loadInfo();
  },
  methods: {
    loadInfo(totalWeight) {
      this.loading = true;
      const list = calculatePackageDistribution(totalWeight)
      console.log(list)
      this.list = list.result
    },
  },
};
</script>
