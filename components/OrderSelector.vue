<template>
  <v-autocomplete :label="label" :placeholder="`Please select your Order ID`" outlined class="rounded-lg"
    v-model="selected" :loading="loading" item-value="_id" clearable background-color="white" item-text="orderId" dense
    hide-details :items="list" :menu-props="{
      zIndex: 999,
      rounded: 'lg',
    }" @change="onDriverChange">
    <template v-slot:item="data">
      <template>
        <v-list-item-content>
          <v-list-item-title>#{{ data.item.orderId }}</v-list-item-title>
          <v-list-item-subtitle>
            {{ data.item.destination }}
          </v-list-item-subtitle>
        </v-list-item-content>
      </template>
    </template>
  </v-autocomplete>
</template>

<script>
export default {
  props: {
    label: {
      type: String,
      default: "User",
    },
    value: {
      type: [String, Object],
      default: null,
    },
    orderList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      loading: false,
      list: [],
      selected: this.value,
    };
  },
  watch: {
    value(val) {
      this.selected = val;
    },
    orderList: {
      immediate: true,
      handler(newVal) {
        if (newVal.length) {
          this.list = newVal;
        }
      }
    }
  },
  methods: {
    onDriverChange() {
      const selectedOrder = this.list.find(client => client._id === this.selected);
      this.$emit("update", selectedOrder);
    },
  },
};
</script>