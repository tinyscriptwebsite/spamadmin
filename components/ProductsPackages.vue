<template>
  <v-list>
    <package-item 
      v-for="item in list" 
      :key="item._id" 
      :packageData="{
        value: item.value,
        name: item.name,
        enabled: item.enabled,
      }" 
      :id="item._id" 
      :totalWeight="totalWeight" 
      :save="save"
      :editable="editable"
      @package-value-changed="onPackageValueChanged"
    />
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
    packageConfig: {
      type: Object,
      default: null,
    },
    editable: {
      type: Boolean,
      default: false,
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
    packageConfig: {
      handler() {
        this.loadInfo(this.totalWeight);
      },
      deep: true,
    },
    save() {
      // Reload when save prop changes (triggered by parent)
      this.loadInfo(this.totalWeight);
    },
  },
  mounted() {
    this.loadInfo();
  },
  methods: {
    loadInfo(totalWeight) {
      this.loading = true;
      const list = calculatePackageDistribution(totalWeight || this.totalWeight, null, this.packageConfig)
      this.list = list.result
      this.loading = false;
    },
    onPackageValueChanged(packageData) {
      // Emit the change to parent component
      this.$emit('package-value-changed', packageData);
    },
  },
};
</script>
