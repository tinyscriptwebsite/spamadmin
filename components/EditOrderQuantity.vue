<template>
  <div class="col-4">
    <div class="di-quick-stat-col position-relative">
      <p class="di-qs-title-1">Order Quantity</p>
      <p class="di-qs-text-1 oi-oq-quantity">
        {{ formatWeight(initValue) }}<span class="oi-oq-measure"></span>
      </p>
      <div v-if="show">
        <div class="input-group">
          <input
            v-model.number="orderQuantityAfterEdit"
            :disabled="loading"
            type="number"
            class="form-control shadow-none px-1"
            aria-label="Quantity"
          />
          <select
            :disabled="loading"
            v-model="unit"
            class="form-select shadow-none py-1 ps-1 pe-2"
            aria-label="Measure"
          >
            <option value="gm" selected="">gm</option>
            <option value="kg">kg</option>
          </select>
        </div>
      </div>

        <a v-if="!show && !dataStatus" @click=" show = !show" class="oi-oq-editor"><i class="fas fa-pencil"></i></a>
        <v-btn v-else :disabled="dataStatus" color="blue" icon :loading="loading" @click="submit"
          class="oi-oq-editor oi-oq-submit"><i class="fas fa-check"></i></v-btn>
      </div>
    </div>
  </template>

<script>
import { formatWeight } from '~/utils/utils';

export default {
  props: {
    initValue: {
      type: Number,
      default: 0,
    },
    id: {
      type: String,
      default: "",
    },
    dataStatus: {
      type: Boolean,
      default: false,
    }
  },
  data() {
    return {
      formatWeight,
      show: false,
      loading: false,
      orderQuantityAfterEdit: 0,
      unit: "gm",
    };
  },
  created() {
    this.orderQuantityAfterEdit = this.initValue;
  },
  methods: {
    submit() {
      this.loading = true;
      let orderQuantity =
        this.unit === "kg"
          ? this.orderQuantityAfterEdit * 1000
          : this.orderQuantityAfterEdit;
      // this.loading = false;
      this.$axios({
        url: `/api/v1/order/quantity/${this.id}`,
        method: "patch",
        data: {
          orderQuantity,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$root.Notification.success(`Order quantity been updated`);
            this.$emit("update");
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>
