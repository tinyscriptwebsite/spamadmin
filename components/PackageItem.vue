<template>
  <v-card outlined :disabled="disableItem" :class="hasBeenUpdate
    ? 'green rounded-lg d-flex align-center justify-content-between px-3 py-1 my-1'
    : 'rounded-lg d-flex align-center justify-content-between px-3 py-1 my-1'
    ">
    <div class="d-flex align-center">
      <v-checkbox v-model="body.enabled" />
      <p class="ado-package-price" v-if="body.name.startsWith('$')">
        {{ packageData?.name }}
        <span class="ado-package-price">( {{ calculatePacks(body.value) }} packages)</span>
      </p>
      <p class="ado-package-price" v-else-if="body.name === 'Left Over'">
        {{ packageData?.name }}
        <span class="ado-package-price">{{ body.value }}gm</span>
      </p>
    </div>
    <div class="d-flex" v-if="body.name !== 'Left Over'">
      <div class="ado-package-item-right">
        <!-- <a @click="clickMinus" class="ado-package-btn-1 ado-package-btn-1-decrease"><i class="fas fa-minus"></i></a> -->
        <div class="input-group ado-package-item-input-group">
          <input type="number" class="form-control shadow-none px-3 ado-package-item-input" aria-label="Quantity"
            v-model.number="body.value" disabled />
          <select v-model="unit" class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
            aria-label="Measure">
            <option value="gm" selected="">gm</option>
            <option value="kg">kg</option>
          </select>
        </div>
        <!-- <a @click="clickPlus" class="ado-package-btn-1 ado-package-btn-1-increase"><i class="fas fa-plus"></i></a> -->
      </div>
      <v-divider class="ml-4 red" vertical />
      <!-- <delete-package v-if="id" :id="id" @update="afterDeletePackage" /> -->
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
  watch: {
    // save(newVal) {
    //   // if (newVal) this.updatePackage();
    // },
    unit(newVal) {
      this.convertWeight(this.body.value, newVal);
    },
  },
  created() {
    this.body.enabled = this.packageData.enabled || false;
    this.body.value = this.packageData.value || 0;
    this.body.name = this.packageData.name || 0;
    console.log(this.body)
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
      // // console.log(this.totalWeight, wpp, this.unit);
      switch (this.unit) {
        case "gm":
          return Math.floor(this.totalWeight / wpp);
        case "kg":
          return Math.floor(this.totalWeight / wpp);
      }
    },
  },
};
</script>
