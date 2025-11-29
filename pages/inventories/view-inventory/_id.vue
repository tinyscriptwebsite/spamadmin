<template>
  <div class="">
    <v-progress-circular v-if="loading" indeterminate />
    <div class="row gx-3">
      <div class="col-7 mb-3 d-inline-flex align-items-center">
        <a
          href="#"
          class="text-decoration-none me-3 text-dark opacity-75 title-1"
          @click.prevent="$router.go(-1)"
        >
          <i class="fas fa-long-arrow-left"></i>
        </a>

        <p class="title-1 fw-bold">{{ inventory?.name }}</p>
      </div>
      <div class="col-3 mb-3"></div>
      <div v-if="!isEditing" class="col-2 mb-3 text-end edit-inv-btn-holder">
        <a
          href="javascript:"
          @click="toggleEdit"
          class="btn-blue-1 white--text text-decoration-none d-table ms-auto w-100 text-center edit-inv-btn"
          ><i class="fas fa-pencil me-1"></i> Edit Inventory</a
        >
      </div>
      <div v-else class="col-2 mb-3 text-end edit-inv-actions-btn-holder">
        <div class="row g-2">
          <div class="col-6">
            <a
              href="javascript:"
              @click="saveInventory"
              class="btn-blue-1 white--text text-decoration-none d-table ms-auto w-100 text-center edit-inv-btn"
              ><i class="fas fa-save me-1"></i> Save</a
            >
          </div>
          <div class="col-6">
            <a
              class="btn-bordered-1 text-decoration-none d-table ms-auto w-100 text-center edit-inv-btn"
              @click="cancelEdit"
              ><i class="fas fa-times me-1"></i> Close</a
            >
          </div>
        </div>
      </div>
    </div>
    <div class="row align-items-start">
      <div class="col-md-9">
        <div class="row">
          <div class="col-md-4 mb-3">
            <div class="card rounded-4 p-3">
              <p class="card-header-text-1 mb-1">Total Stock</p>
              <p class="title-1">{{ formatWeight(inventory?.totalStock) }}</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="card rounded-4 p-3">
              <p class="card-header-text-1 mb-1">Low Stock Alert</p>
              <p class="title-1">
                {{
                  formatWeight(
                    inventory?.lowStockAlert *
                      (lowStockAlertUnit === "kg" ? 1000 : 1)
                  )
                }}
              </p>
            </div>
          </div>
          <!-- <div class="col-md-4 mb-3">
            <div class="card rounded-4 p-3">
              <p class="card-header-text-1 mb-1">Out of Stock</p>
              <p class="title-1">{{ inventory?.outOfStockTimes }} times</p>
            </div>
          </div> -->
          <!-- <div class="form-group">
            <label class="fw-semibold opacity-50" for="">Product Status</label>
            <select name="" class="form-select shadow-none" :value="inventory?.status" id="" :disabled="!isEditing">
              <option value="IN_STOCK" selected>In Stock</option>
              <option value="LOW_STOCK">Low Stock</option>
              <option value="OUT_OF_STOCK">Out of Stock</option>
            </select>
          </div> -->
          <div class="col-md-12 mb-3">
            <div class="card rounded-4 p-3">
              <p class="co-title-1 mb-3">General Information</p>
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for=""
                  >Product Name</label
                >
                <input
                  type="text"
                  class="form-control shadow-none"
                  placeholder="Product Name"
                  v-model="inventory.name"
                  :disabled="!isEditing"
                />
              </div>
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for=""
                  >Description</label
                >
                <textarea
                  class="form-control shadow-none"
                  placeholder="Description"
                  v-model="inventory.description"
                  rows="7"
                  :disabled="!isEditing"
                ></textarea>
              </div>
            </div>
          </div>
          <div class="col-md-12 mb-3">
            <div class="card rounded-4 p-3">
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
                        type="text"
                        class="form-control shadow-none"
                        placeholder="Enter Price"
                        v-model="inventory.purchasedAmount"
                        :disabled="!isEditing"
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
                        @click="decreaseQuantity"
                        :disabled="this.inventory.addStock === 0"
                        class="ado-package-btn-1 ado-package-btn-1-decrease me-2"
                        ><i class="fas fa-minus"></i
                      ></a>
                      <div class="input-group ado-package-item-input-group">
                        <input
                          type="text"
                          class="form-control shadow-none px-3 ado-package-item-input"
                          aria-label="Quantity"
                          v-model="inventory.addStock"
                          :disabled="!isEditing"
                        />
                        <select
                          class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                          aria-label="Measure"
                          :disabled="!isEditing"
                          v-model="addStockUnit"
                        >
                          <option value="kg" selected="kg">kg</option>
                          <option value="gm">gm</option>
                        </select>
                      </div>
                      <a
                        @click="increaseQuantity"
                        class="ado-package-btn-1 ado-package-btn-1-increase ms-2"
                        ><i class="fas fa-plus"></i
                      ></a>
                    </div>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for=""
                      >Sold Stock</label
                    >
                    <div class="input-group">
                      <div class="input-group-text">
                        <p class="fw-semibold">$</p>
                      </div>
                      <input
                        type="text"
                        class="form-control shadow-none"
                        placeholder="Enter Price"
                        v-model="inventory.sellingPrice"
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for=""
                      >Total Stock</label
                    >
                    <div
                      class="input-group ado-package-item-input-group mw-100"
                    >
                      <input
                        type="text"
                        class="form-control shadow-none px-3 ado-package-item-input"
                        aria-label="Quantity"
                        v-model="inventory.inventTotalStock"
                        disabled
                      />
                      <select
                        class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                        aria-label="Measure"
                        disabled
                      >
                        <option value="gm">gm</option>
                        <option value="kg" selected="">kg</option>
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
                        :disabled="this.inventory.lowStockAlert === 0"
                        class="ado-package-btn-1 ado-package-btn-1-decrease me-2"
                        ><i class="fas fa-minus"></i
                      ></a>
                      <div class="input-group ado-package-item-input-group">
                        <input
                          type="text"
                          class="form-control shadow-none px-3 ado-package-item-input"
                          placeholder="Enter low stock value"
                          v-model="inventory.lowStockAlert"
                          :disabled="!isEditing"
                        />
                        <select
                          v-model="lowStockAlertUnit"
                          class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                          aria-label="Measure"
                          :disabled="!isEditing"
                        >
                          <option value="gm">gm</option>
                          <option value="kg" selected="">kg</option>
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
            </div>
          </div>
          <div class="col-md-12 mb-3">
            <div class="card rounded-4 p-3">
              <p class="co-title-2 mt-4 mb-2">Packages</p>
              <div class="row g-3">
                <div
                  class="col-md-12 my-0"
                  v-for="ppackage in inventory.packages"
                >
                  <label
                    class="ado-package-item justify-content-between"
                    for="checkmark1"
                  >
                    <input
                      type="checkbox"
                      name=""
                      id="checkmark1"
                      class="ado-package-check"
                      :disabled="!isEditing"
                    />
                    <div class="ado-package-item-center pl-2">
                      <p
                        class="ado-package-price"
                        v-if="ppackage.name !== 'Left Over'"
                      >
                        {{ packageLabel(ppackage) }}
                        {{
                          Math.floor(
                            (totalStockAfterChange * 1000) / ppackage.value
                          )
                        }}
                        packages
                      </p>
                      <p
                        class="ado-package-price"
                        v-else-if="ppackage.name === 'Left Over'"
                      >
                        {{ ppackage.name }} {{ ppackage.value }}gm
                      </p>
                    </div>
                    <div
                      class="ado-package-item-right"
                      v-if="ppackage.name !== 'Left Over'"
                    >
                      <div class="input-group ado-package-item-input-group">
                        <input
                          type="number"
                          step="0.1"
                          class="form-control shadow-none w-full"
                          aria-label="Quantity"
                          v-model.number="ppackage.value"
                          :disabled="!isEditing"
                        />
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-3 position-sticky top-0">
        <div class="card rounded-4 p-3">
          <p class="co-title-1 mb-3">Category</p>
          <div class="form-group mb-3">
            <label class="fw-semibold opacity-50" for="">Stock name</label>
            <input
              type="text"
              class="form-control shadow-none px-3 ado-package-item-input"
              aria-label="Quantity"
              :value="inventory.name"
              :disabled="!isEditing"
            />
          </div>
          <div class="form-group">
            <label class="fw-semibold opacity-50" for="">Product Status</label>
            <select
              name=""
              class="form-select shadow-none"
              :value="inventory?.status"
              id=""
              :disabled="!isEditing"
            >
              <option value="IN_STOCK" selected>In Stock</option>
              <option value="LOW_STOCK">Low Stock</option>
              <option value="OUT_OF_STOCK">Out of Stock</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { calculatePackageDistribution, formatWeight } from "~/utils/utils";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "View Inventory");
  },

  data() {
    return {
      isEditing: false,
      loading: false,
      addStockUnit: "kg",
      lowStockAlertUnit: "kg",
      formatWeight,
      addStockChanges: 0,
      totalStockAfterChange: 0,
      inventory: {
        name: "",
        description: "",
        purchasedAmount: "",
        sellingPrice: "",
        addStock: "",
        totalStock: "",
        inventTotalStock: "",
        lowStockAlert: "",
        category: "",
        packages: [
          {
            name: "50$",
            value: 35,
          },
        ],
      },
      originalInventory: undefined,
    };
  },
  created() {
    this.getData();
  },
  watch: {
    addStockUnit(newVal) {
      this.inventory.addStock = this.convertWeight(
        this.inventory.addStock,
        newVal
      );
    },
    lowStockAlertUnit(newVal) {
      this.inventory.lowStockAlert = this.convertWeight(
        this.inventory.lowStockAlert,
        newVal
      );
    },
    "inventory.addStock"(newVal) {
      let stockChange = 0;
      if (this.addStockUnit === "kg") {
        let addStockInGm = Number(newVal); // convert to gm
        this.addStockChanges = addStockInGm;
        stockChange =
          Number(this.inventory.inventTotalStock) +
          Number(this.addStockChanges);
      } else if (this.addStockUnit === "gm") {
        this.addStockChanges = newVal / 1000;
        stockChange =
          Number(this.inventory.inventTotalStock) +
          Number(this.addStockChanges);
      } else {
      }
      this.totalStockAfterChange = stockChange;
    },
  },
  methods: {
    packageLabel(ppackage) {
      if (ppackage && ppackage.name && ppackage.name.startsWith("$")) {
        const base = ppackage.name.split(" ")[0];
        return `${base} (${ppackage.value}gm)`;
      }
      return ppackage?.name || "";
    },
    toggleEdit() {
      this.originalInventory = { ...this.inventory };
      this.isEditing = true;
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
    saveInventory() {
      this.loading = true;

      // if (this.addStockUnit === "kg") {
      //   this.inventory.addStock = this.inventory.addStock * 1000;
      // }

      // if (this.lowStockAlertUnit === "kg") {
      //   this.inventory.lowStockAlert = this.inventory.lowStockAlert * 1000;
      // }
      // Build package config from current packages (if any)
      let packageConfigToSave = null;
      if (
        Array.isArray(this.inventory.packages) &&
        this.inventory.packages.length
      ) {
        const pkgConfig = {};
        this.inventory.packages.forEach((pkg) => {
          if (!pkg || !pkg.name) return;
          const name = pkg.name;
          if (name.includes("$500")) {
            pkgConfig.p500 = pkg.value;
          } else if (name.includes("$300")) {
            pkgConfig.p300 = pkg.value;
          } else if (name.includes("$100")) {
            pkgConfig.p100 = pkg.value;
          } else if (name.includes("$50")) {
            pkgConfig.p50 = pkg.value;
          }
        });
        if (Object.keys(pkgConfig).length) {
          packageConfigToSave = pkgConfig;
        }
      }

      // Create payload with only allowed fields
      const payload = {
        addStock:
          this.addStockUnit === "kg"
            ? Number(this.inventory.addStock || 0) * 1000
            : Number(this.inventory.addStock || 0),

        lowStockAlert:
          this.lowStockAlertUnit === "kg"
            ? Number(this.inventory.lowStockAlert || 0) * 1000
            : Number(this.inventory.lowStockAlert || 0),
        name: this.inventory.name,
        description: this.inventory.description,
        totalStock: Number(this.inventory.totalStock || 0),
        stockCost: +this.inventory.purchasedAmount || 0,
        product: this.$route.params.id,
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
          this.isEditing = false;
          if (response.data.status) {
            this.$root.Notification.success("Inventory updated successfully");
            this.lowStockAlertUnit = "kg";
            this.addStockUnit = "kg";
            this.getData();
            this.$router.go(-1);
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          else {
            this.isEditing = false;
            this.$root.Notification.error("Failed to update inventory");
          }
        });

      // this.isEditing = false;
    },
    cancelEdit() {
      this.inventory = { ...this.originalInventory };
      this.isEditing = false;
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/product/${this.$route.params.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.inventory = response.data.data;
            this.inventory.packages = calculatePackageDistribution(
              this.inventory.totalStock,
              null,
              this.inventory.packageConfig
            ).result;
            console.log("lowstock", this.inventory.lowStockAlert);
            this.inventory.addStock = 0;
            this.inventory.lowStockAlert = this.inventory.lowStockAlert / 1000;
            this.inventory.inventTotalStock = this.inventory?.totalStock / 1000;
            this.inventory.sellingPrice = this.inventory.soldAmount;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          this.$root.Notification.error("Failed to load inventory data");
          //this.$router.go(-1);
        });
    },
    // Helper methods for quantity adjustments

    increaseQuantity() {
      if (this.isEditing) {
        this.inventory.addStock =
          (parseFloat(this.inventory.addStock) || 0) + 1;
      }
    },
    decreaseQuantity() {
      // if (this.isEditing && this.inventory.quantity > 0) {
      if (this.isEditing) {
        this.inventory.addStock =
          (parseFloat(this.inventory.addStock) || 0) - 1;
      }
    },
    increaseLowStockAlert() {
      if (this.isEditing) {
        this.inventory.lowStockAlert =
          (parseFloat(this.inventory.lowStockAlert) || 0) + 1;
      }
    },
    decreaseLowStockAlert() {
      if (this.isEditing && this.inventory.lowStockAlert > 0) {
        this.inventory.lowStockAlert =
          (parseFloat(this.inventory.lowStockAlert) || 0) - 1;
      }
    },
  },
};
</script>
