<template>
  <v-card outlined :disabled="disableItem" :class="hasBeenUpdate
    ? 'green rounded-lg d-flex align-center justify-content-between px-3 py-1 my-1'
    : 'rounded-lg d-flex align-center justify-content-between px-3 py-1 my-1'
    ">
    <div class="d-flex align-center">
      <!-- <v-checkbox v-model="body.enabled" /> -->
      <p class="ado-package-price" v-if="body.name.startsWith('$')">
        {{ displayName }}
        <span class="ado-package-price">( {{ calculatePacks(body.value) }} packages)</span>
      </p>
      <p class="ado-package-price" v-else-if="body.name === 'Left Over'">
        {{ body.name }}
        <span class="ado-package-price">{{ body.value }}gm</span>
      </p>
    </div>
    <div class="d-flex" v-if="body.name !== 'Left Over'">
      <div class="ado-package-item-right">
        <div class="input-group ado-package-item-input-group">
          <input 
            type="number" 
            step="0.1"
            class="form-control shadow-none px-3 ado-package-item-input" 
            aria-label="Quantity"
            v-model.number="body.value" 
            :disabled="!editable"
            @input="onValueChange"
          />
          <select 
            v-model="unit" 
            class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
            aria-label="Measure"
            :disabled="true"
          >
            <option value="gm" selected="">gm</option>
            <option value="kg">kg</option>
          </select>
        </div>
      </div>
      <v-divider class="ml-4 red" vertical />
    </div>
  </v-card>
</template>

<script>
export default {
  props: {
    packageData: {
      type: Object,
      default() {
        return {};
      },
    },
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
    editable: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    displayName() {
      // For names like "$500 (6.3gm)" always show current value
      if (this.body.name && this.body.name.startsWith("$")) {
        const base = this.body.name.split(" ")[0]; // "$500"
        return `${base} (${this.body.value}gm)`;
      }
      return this.body.name || "";
    },
  },
  data() {
    return {
      disableItem: false,
      unit: "gm",
      hasBeenUpdate: false,
      body: {
        enabled: false,
        value: undefined,
      },
    };
  },
  created() {
    this.body.enabled = this.packageData.enabled || false;
    this.body.value = this.packageData.value || 0;
    this.body.name = this.packageData.name || '';
  },
  watch: {
    packageData: {
      handler(newVal) {
        if (newVal && newVal.value !== undefined) {
          this.body.value = newVal.value;
        }
      },
      deep: true,
      immediate: true,
    },
    unit(newVal) {
      if (this.editable) {
        this.convertWeight(this.body.value, newVal);
        this.onValueChange();
      } else {
        this.convertWeight(this.body.value, newVal);
      }
    },
    'body.value'() {
      if (this.editable) {
        this.onValueChange();
      }
    },
  },
  methods: {
    afterDeletePackage() {
      this.disableItem = true;
    },
    convertWeight(value, unit) {
      if (value <= 0) return 0;
      if (unit === "kg") {
        this.body.value = value / 1000;
      } else if (unit === "gm") {
        this.body.value = value * 1000;
      }
    },

    clickMinus() {
      if (this.body.value >= 0.2) {
        this.body.value = Number(Number(this.body.value - 0.1).toFixed(2));
      }
    },
    clickPlus() {
      this.body.value = Number(Number(this.body.value + 0.1).toFixed(2));
    },
    // updatePackage(newState) {
    //   this.$axios({
    //     url: `/api/v1/product-packages/${this.id}`,
    //     method: "patch",
    //     data: this.body,
    //   })
    //     .then((response) => {
    //       this.loading = false;
    //       if (response.data.status) {
    //         this.hasBeenUpdate = true;
    //         this.disableItem = true;
    //       } else if (response.data.message) {
    //         this.$root.Notification.error(response.data.message);
    //       }
    //     })
    //     .catch((e) => {
    //       this.loading = false;
    //       if (e?.response?.data?.message)
    //         this.$root.Notification.error(e.response.data.message);
    //     });
    // },
    calculatePacks(weightPerPack) {
      let wpp = weightPerPack;
      if (this.unit === "kg") wpp = weightPerPack * 1000;
      switch (this.unit) {
        case "gm":
          return Math.floor(this.totalWeight / wpp);
        case "kg":
          return Math.floor(this.totalWeight / wpp);
      }
    },
    onValueChange() {
      // Emit the change to parent component
      if (this.editable) {
        this.$emit('package-value-changed', {
          name: this.body.name,
          value: this.body.value,
        });
      }
    },
  },
};
</script>
