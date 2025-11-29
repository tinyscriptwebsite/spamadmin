<template>
  <v-dialog v-model="dialog" fullscreen persistent no-click-animation>
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="btn-blue-1 text-decoration-none d-table ms-auto text-center white--text"
        ><i class="fas fa-plus me-1"></i> Add Inventory</a
      >
    </template>
    <v-card rounded="xl">
      <div class="pa-10">
        <div class="co-header mb-3 pb-3 border-bottom">
          <div class="row align-items-center">
            <div class="col-md-6">
              <p class="co-title-1">Add Inventory</p>
            </div>
            <!-- <div class="col-md-6 text-end">
              <a class="btn-bordered-1 me-2 d-inline-block" @click="dialog = false"
                ><i class="fas fa-times me-1"></i> Close</a
              >
              <v-btn
                :loading="loading"
                large
                class="btn-blue-1 d-inline-block blue white--text"
                depressed
                @click="submit"
                ><i class="fas fa-save me-1"></i> Save</v-btn
              >
            </div> -->
          </div>
        </div>
        <div class="row align-items-start">
          <div class="col-md-9" v-if="product">
            <p class="co-title-1 mb-3">General Information</p>
            <div class="form-group mb-3">
              <label class="fw-semibold opacity-50" for=""
                >Product Status
              </label>
              <v-select
                v-model="status"
                :items="[
                  { name: 'Out Of Stock', value: 'OUT_OF_STOCK' },
                  { name: 'Low Stock', value: 'LOW_STOCK' },
                  { name: 'In Stock', value: 'IN_STOCK' },
                ]"
                item-text="name"
                item-value="value"
                outlined
                dense
                disabled
                hide-details
                class="rounded-lg mt-3"
                :menu-props="{
                  nudgeBottom: 40 + 'px',
                  zIndex: 999,
                  rounded: 'lg',
                }"
              />
            </div>
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for=""
                >Product Name</label
              >
              <input
                required
                v-model="name"
                type="text"
                class="form-control shadow-none"
                placeholder="Product Name"
              />
            </div>
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for=""
                >Description</label
              >
              <textarea
                required
                v-model="description"
                class="form-control shadow-none"
                placeholder="Description"
                rows="7"
              ></textarea>
            </div>
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for="">Sold Stock</label>
              <div class="input-group">
                <div class="input-group-text">
                  <p class="fw-semibold">$</p>
                </div>
                <input
                  required
                  disabled
                  v-model="body.soldStock"
                  type="number"
                  class="form-control shadow-none"
                  placeholder="Enter Price"
                />
              </div>
            </div>
            <p class="co-title-1 mb-3">Inventory Evaluation</p>
            <div class="row">
              <div class="col-md-6">
                <div class="form-group mb-3">
                  <label class="fw-medium opacity-50 mb-1" for=""
                    >Stock Cost</label
                  >
                  <div class="input-group">
                    <div class="input-group-text">
                      <p class="fw-semibold">$</p>
                    </div>
                    <input
                      required
                      v-model.number="body.stockCost"
                      type="number"
                      class="form-control shadow-none"
                      placeholder="Enter Price"
                    />
                  </div>
                </div>
              </div>

              <div class="col-md-6">
                <div class="form-group mb-3">
                  <label class="fw-medium opacity-50 mb-1" for=""
                    >Add Stock</label
                  >
                  <div class="d-flex align-items-center">
                    <a
                      @click="decreaseStock"
                      :disabled="this.body.addStock === 0"
                      class="ado-package-btn-1 ado-package-btn-1-decrease me-2"
                      ><i class="fas fa-minus"></i
                    ></a>
                    <div class="input-group ado-package-item-input-group">
                      <input
                        required
                        v-model.number="body.addStock"
                        type="number"
                        class="form-control shadow-none px-3 ado-package-item-input"
                      />
                      <select
                        class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                        aria-label="Measure"
                        v-model="addStockUnit"
                      >
                        <option value="kg" selected="kg">kg</option>
                        <option value="gm">gm</option>
                      </select>
                    </div>
                    <a
                      @click="increaseStock"
                      class="ado-package-btn-1 ado-package-btn-1-increase ms-2"
                      ><i class="fas fa-plus"></i
                    ></a>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group mb-3">
                  <label class="fw-medium opacity-50 mb-1" for=""
                    >Total Stock</label
                  >
                  <div class="input-group ado-package-item-input-group mw-100">
                    <input
                      required
                      v-model="body.totalStock"
                      disabled
                      type="number"
                      class="form-control shadow-none px-3 ado-package-item-input"
                      aria-label="Quantity"
                      value="0.40"
                    />
                    <select
                      class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                      aria-label="Measure"
                      disabled
                    >
                      <option value="kg" selected="kg">kg</option>
                      <option value="gm">gm</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group mb-3">
                  <label class="fw-medium opacity-50 mb-1" for=""
                    >Low Stock Alert</label
                  >
                  <div class="d-flex align-items-center">
                    <a
                      @click="decreaseLowStockAlert"
                      :disabled="this.body.lowStockAlert === 0"
                      class="ado-package-btn-1 ado-package-btn-1-decrease me-2"
                      ><i class="fas fa-minus"></i
                    ></a>
                    <div class="input-group ado-package-item-input-group">
                      <input
                        required
                        v-model="body.lowStockAlert"
                        type="number"
                        class="form-control shadow-none px-3 ado-package-item-input"
                        aria-label="Quantity"
                      />
                      <select
                        v-model="lowStockAlertUnit"
                        class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                        aria-label="Measure"
                      >
                        <option value="kg" selected="kg">kg</option>
                        <option value="gm">gm</option>
                      </select>
                    </div>
                    <a
                      @click="increaseLowStockAlert"
                      class="ado-package-btn-1 ado-package-btn-1-increase ms-2"
                      ><i class="fas fa-plus"></i
                    ></a>
                  </div>
                </div>
              </div>
            </div>
            <div class="d-flex align-center justify-space-between">
              <p class="co-title-2 mt-4 mb-2">Converted to Packages</p>
              <!-- <add-new-package v-if="product" :id="product" @update="afterAddNewPackage" /> -->
            </div>
            <products-packages
              v-if="product"
              :id="product"
              :save="update"
              :totalWeight="totalStockAfterChange * 1000"
              :packageConfig="packageConfig"
              :editable="true"
              @package-value-changed="onPackageValueChanged"
              :key="'package_' + renderPackageList"
            />
          </div>
          <div class="col-md-3 position-sticky top-0">
            <div class="card rounded-4 p-3">
              <p class="co-title-1 mb-3">Products</p>
              <div class="form-group mb-3">
                <label class="fw-semibold opacity-50" for=""
                  >Product Name
                </label>

                <product-selector
                  :key="'product_' + renderProductList"
                  @update="afterSelectProduct"
                />

                <add-product @update="afterCreateNewProduct" />
              </div>
            </div>
          </div>
        </div>
        <div class="row align-items-center mt-4 mb-3">
          <div class="col-md-6"></div>
          <div class="col-md-6 text-end">
            <a
              class="btn-bordered-1 text-black me-2 d-inline-block"
              @click="dialog = false"
              ><i class="fas fa-times me-1"></i> Close</a
            >
            <v-btn
              :loading="loading"
              large
              class="inv-add-closer btn-blue-1 d-inline-block white--text"
              depressed
              @click="submit"
              ><i class="fas fa-save me-1"></i> Save</v-btn
            >
          </div>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  data() {
    return {
      update: 1,
      renderProductList: 1,
      renderPackageList: 1,
      dialog: false,
      product: undefined,
      loading: false,
      name: "",
      description: "",
      status: undefined,
      addStockUnit: "kg",
      lowStockAlertUnit: "kg",
      addStockChanges: 0,
      body: {
        stockCost: undefined,
        soldStock: undefined,
        addStock: undefined,
        totalStock: undefined,
        lowStockAlert: undefined,
      },
      totalStockAfterChange: 0,
      totalStockForWeightPackage: undefined,
      packageConfig: {
        p500: null,
        p300: null,
        p100: null,
        p50: null,
      },
    };
  },
  watch: {
    addStockUnit(newVal) {
      this.body.addStock = this.convertWeight(this.body.addStock, newVal);
    },
    lowStockAlertUnit(newVal) {
      this.body.lowStockAlert = this.convertWeight(
        this.body.lowStockAlert,
        newVal
      );
    },
    "body.addStock"(newVal) {
      let stockChange = 0;
      if (this.addStockUnit === "kg") {
        let addStockInGm = newVal; // convert to gm
        this.addStockChanges = addStockInGm;
        stockChange = this.body.totalStock + this.addStockChanges;
      } else if (this.addStockUnit === "gm") {
        this.addStockChanges = newVal / 1000;
        stockChange = this.body.totalStock + this.addStockChanges;
      } else {
      }
      this.totalStockAfterChange = stockChange;
    },
  },
  methods: {
    increaseLowStockAlert() {
      this.body.lowStockAlert += 1;
    },
    decreaseLowStockAlert() {
      if (this.body.lowStockAlert > 2);
      this.body.lowStockAlert -= 1;
    },
    convertWeight(value, unit) {
      if (value <= 0) return 0;
      if (unit === "kg") {
        return value / 1000;
      } else if (unit === "gm") {
        return value * 1000;
      } else {
      }
    },
    decreaseStock() {
      switch (this.addStockUnit) {
        case "gm":
          if (this.body.addStock > 0.1)
            this.body.addStock = Number(
              Number(this.body.addStock - 0.1).toFixed(2)
            );
          break;
        case "kg":
          if (this.body.addStock > 0.1)
            this.body.addStock = Number(
              Number(this.body.addStock - 0.1).toFixed(2)
            );
          break;
      }
    },
    increaseStock() {
      switch (this.addStockUnit) {
        case "gm":
          this.body.addStock = Number(
            Number(this.body.addStock + 0.1).toFixed(2)
          );
          break;
        case "kg":
          this.body.addStock = Number(
            Number(this.body.addStock + 0.1).toFixed(2)
          );
          break;
      }
    },
    afterAddNewPackage() {
      this.renderPackageList += 1;
    },
    afterCreateNewProduct(value) {
      this.renderProductList += 1;
      this.afterSelectProduct(value);
    },
    afterSelectProduct(payload) {
      this.product = payload._id;
      this.name = payload.name;
      this.description = payload.description;
      this.status = payload.status;
      this.body.addStock = payload.addStock;
      this.body.lowStockAlert = payload.lowStockAlert / 1000;
      this.body.totalStock = payload.totalStock / 1000;
      this.totalStockAfterChange = payload.totalStock / 1000;

      // Load package config if exists, otherwise use null (will use static defaults)
      if (payload.packageConfig) {
        this.packageConfig = {
          p500: payload.packageConfig.p500 || null,
          p300: payload.packageConfig.p300 || null,
          p100: payload.packageConfig.p100 || null,
          p50: payload.packageConfig.p50 || null,
        };
      } else {
        this.packageConfig = {
          p500: null,
          p300: null,
          p100: null,
          p50: null,
        };
      }
      // Trigger package list refresh
      this.renderPackageList += 1;
    },
    onPackageValueChanged(packageData) {
      // Update package config based on package name
      const packageName = packageData.name;
      if (packageName.includes("$500")) {
        this.packageConfig.p500 = packageData.value;
      } else if (packageName.includes("$300")) {
        this.packageConfig.p300 = packageData.value;
      } else if (packageName.includes("$100")) {
        this.packageConfig.p100 = packageData.value;
      } else if (packageName.includes("$50")) {
        this.packageConfig.p50 = packageData.value;
      }
    },
    // submit() {
    //   if (!this.product) return;
    //   this.loading = true;
    //   this.update += 1;
    //   // this.body.product = this.product;

    //   // if (this.addStockUnit === "kg") {
    //   //   this.body.addStock = this.body.addStock * 1000;
    //   // }

    //   // if (this.lowStockAlertUnit === "kg") {
    //   //   this.body.lowStockAlert = this.body.lowStockAlert * 1000;
    //   // }

    //   // this.body.totalStock = this.body.totalStock * 1000;
    //   const payload = {
    //     product: this.product,
    //     name: this.name,
    //     description: this.description,

    //     addStock:
    //       this.addStockUnit === "kg"
    //         ? this.body.addStock * 1000
    //         : this.body.addStock,

    //     lowStockAlert:
    //       this.lowStockAlertUnit === "kg"
    //         ? this.body.lowStockAlert * 1000
    //         : this.body.lowStockAlert,

    //     totalStock: this.body.totalStock * 1000,

    //     stockCost: Number(this.body.stockCost) || 0,
    //     soldStock: this.body.soldStock,
    //   };
    //   this.$axios({
    //     url: `/api/v1/inventory`,
    //     method: "post",
    //     data: payload,
    //     // data: { ...this.body, name: this.name, description: this.description },
    //   })
    //     .then((response) => {
    //       this.loading = false;
    //       if (response.data.status) {
    //         this.dialog = false;
    //         this.$emit("update");
    //         location.reload();
    //       } else if (response.data.message) {
    //         this.$root.Notification.error(response.data.message);
    //       }
    //     })
    //     .catch((e) => {
    //       this.loading = false;
    //       if (e?.response?.data?.message)
    //         this.$root.Notification.error(e.response.data.message);
    //       else {
    //         console.log(e);
    //         this.dialog = false;
    //       }
    //     });
    // },

    submit() {
      if (!this.product) return;
      this.loading = true;
      this.update += 1;

      // Build package config only if at least one value is changed
      let packageConfigToSave = null;
      const hasCustomValues =
        (this.packageConfig.p500 !== null &&
          this.packageConfig.p500 !== undefined) ||
        (this.packageConfig.p300 !== null &&
          this.packageConfig.p300 !== undefined) ||
        (this.packageConfig.p100 !== null &&
          this.packageConfig.p100 !== undefined) ||
        (this.packageConfig.p50 !== null &&
          this.packageConfig.p50 !== undefined);

      if (hasCustomValues) {
        packageConfigToSave = {
          p500:
            this.packageConfig.p500 !== null &&
            this.packageConfig.p500 !== undefined
              ? this.packageConfig.p500
              : 6.3,
          p300:
            this.packageConfig.p300 !== null &&
            this.packageConfig.p300 !== undefined
              ? this.packageConfig.p300
              : 3.2,
          p100:
            this.packageConfig.p100 !== null &&
            this.packageConfig.p100 !== undefined
              ? this.packageConfig.p100
              : 0.9,
          p50:
            this.packageConfig.p50 !== null &&
            this.packageConfig.p50 !== undefined
              ? this.packageConfig.p50
              : 0.4,
        };
      }

      const payload = {
        product: this.product,
        name: this.name,
        description: this.description,
        addStock:
          this.addStockUnit === "kg"
            ? this.body.addStock * 1000
            : this.body.addStock,
        lowStockAlert:
          this.lowStockAlertUnit === "kg"
            ? this.body.lowStockAlert * 1000
            : this.body.lowStockAlert,
        totalStock: this.body.totalStock * 1000,
        stockCost: Number(this.body.stockCost) || 0,
        soldStock: this.body.soldStock,
      };

      // Only send packageConfig when it is a real object
      if (packageConfigToSave) {
        payload.packageConfig = packageConfigToSave;
      }

      this.$axios({
        url: `/api/v1/inventory`,
        method: "post",
        data: payload,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            this.$emit("update");
            location.reload();
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false; // Keep the dialog open
          if (e?.response?.data?.message) {
            this.$root.Notification.error(e.response.data.message);
          } else {
            console.log(e);
            // Remove this line to prevent dialog from closing on error
            // this.dialog = false;
          }
        });
    },
  },
};
</script>
