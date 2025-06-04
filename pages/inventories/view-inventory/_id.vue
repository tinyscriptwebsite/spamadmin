<template>
  <div class="">
    <v-progress-circular v-if="loading" indeterminate />
    <div class="row gx-3">
      <div class="col-7 mb-3 d-inline-flex align-items-center">
        <a href="#" class="text-decoration-none me-3 text-dark opacity-75 title-1" @click.prevent="$router.go(-1)">
          <i class="fas fa-long-arrow-left"></i>
        </a>

        <p class="title-1 fw-bold">{{ inventory?.name }}</p>
      </div>
      <div class="col-3 mb-3">
      </div>
      <div v-if="!isEditing" class="col-2 mb-3 text-end edit-inv-btn-holder">
        <a href="javascript:" @click="toggleEdit"
          class="btn-blue-1 white--text text-decoration-none d-table ms-auto w-100 text-center edit-inv-btn"><i
            class="fas fa-pencil me-1"></i> Edit Inventory</a>
      </div>
      <div v-else class="col-2 mb-3 text-end edit-inv-actions-btn-holder">
        <div class="row g-2">
          <div class="col-6">
            <a href="javascript:" @click="saveInventory"
              class="btn-blue-1 white--text text-decoration-none d-table ms-auto w-100 text-center edit-inv-btn"><i
                class="fas fa-save me-1"></i> Save</a>
          </div>
          <div class="col-6">
            <a class="btn-bordered-1 text-decoration-none d-table ms-auto w-100 text-center edit-inv-btn"
              @click="cancelEdit"><i class="fas fa-times me-1"></i>
              Close</a>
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
              <p class="title-1">{{ inventory?.totalStock / 1000 }} kg</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="card rounded-4 p-3">
              <p class="card-header-text-1 mb-1">Low Stock Alert</p>
              <p class="title-1">{{ inventory?.lowStockAlert / 1000 }} kg</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="card rounded-4 p-3">
              <p class="card-header-text-1 mb-1">Out of Stock</p>
              <p class="title-1">{{ inventory?.outOfStockTimes }} times</p>
            </div>
          </div>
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
                <label class="fw-medium opacity-50 mb-1" for="">Product Name</label>
                <input type="text" class="form-control shadow-none" placeholder="Product Name" v-model="inventory.name"
                  :disabled="!isEditing" />
              </div>
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for="">Description</label>
                <textarea class="form-control shadow-none" placeholder="Description" v-model="inventory.description"
                  rows="7" :disabled="!isEditing"></textarea>
              </div>
            </div>
          </div>
          <div class="col-md-12 mb-3">
            <div class="card rounded-4 p-3">
              <p class="co-title-1 mb-3">Inventory Evaluation</p>
              <div class="row">
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Stock Cost</label>
                    <div class="input-group">
                      <div class="input-group-text">
                        <p class="fw-semibold">$</p>
                      </div>
                      <input type="text" class="form-control shadow-none" placeholder="Enter Price"
                        v-model="inventory.purchasedAmount" :disabled="!isEditing" />
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Add Stock</label>
                    <div class="d-flex align-items-center">
                      <a @click="decreaseQuantity" class="ado-package-btn-1 ado-package-btn-1-decrease me-2"><i
                          class="fas fa-minus"></i></a>
                      <div class="input-group ado-package-item-input-group">
                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                          aria-label="Quantity" v-model="inventory.addStock" :disabled="!isEditing" />
                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown" aria-label="Measure"
                          :disabled="!isEditing">
                          <option value="gm">gm</option>
                          <option value="kg" selected="">kg</option>
                        </select>
                      </div>
                      <a @click="increaseQuantity" class="ado-package-btn-1 ado-package-btn-1-increase ms-2"><i
                          class="fas fa-plus"></i></a>
                    </div>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Sold Stock</label>
                    <div class="input-group">
                      <div class="input-group-text">
                        <p class="fw-semibold">$</p>
                      </div>
                      <input type="text" class="form-control shadow-none" placeholder="Enter Price"
                        v-model="inventory.sellingPrice" disabled>
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Total Stock</label>
                    <div class="input-group ado-package-item-input-group mw-100">
                      <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                        aria-label="Quantity" v-model="inventory.totalStock" disabled />
                      <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown" aria-label="Measure"
                        disabled>
                        <option value="gm">gm</option>
                        <option value="kg" selected="">kg</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <!-- <div class="form-group mb-3">
                                            <label class="fw-medium opacity-50 mb-1" for="">Low Stock Alert</label>
                                            <input type="text" class="form-control shadow-none" placeholder="Enter low stock value" v-model="inventory.lowStockAlert" :disabled="!isEditing">
                                        </div> -->
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Low Stock Alert</label>
                    <div class="d-flex align-items-center">
                      <a @click="decreaseLowStockAlert" class="ado-package-btn-1 ado-package-btn-1-decrease me-2"><i
                          class="fas fa-minus"></i></a>
                      <div class="input-group ado-package-item-input-group">
                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                          placeholder="Enter low stock value" v-model="inventory.lowStockAlert"
                          :disabled="!isEditing" />
                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown" aria-label="Measure"
                          :disabled="!isEditing">
                          <option value="gm">gm</option>
                          <option value="kg" selected="">kg</option>
                        </select>
                      </div>
                      <a @click="increaseLowStockAlert" class="ado-package-btn-1 ado-package-btn-1-increase ms-2"><i
                          class="fas fa-plus"></i></a>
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
                <div class="col-md-12" v-for="ppackage in inventory.packages">
                  <label class="ado-package-item" for="checkmark1">
                    <input type="checkbox" name="" id="checkmark1" class="ado-package-check" :disabled="!isEditing" />
                    <div class="ado-package-item-left"></div>
                    <div class="ado-package-item-center">
                      <p class="ado-package-price">{{ ppackage.name }} ({{ Math.floor(inventory.totalStock /
                        ppackage.value) }}
                        packages)</p>
                    </div>
                    <div class="ado-package-item-right">
                      <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"><i
                          class="fas fa-minus"></i></a>
                      <div class="input-group ado-package-item-input-group">
                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                          aria-label="Quantity" :value="ppackage.value" :disabled="!isEditing" />
                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown" aria-label="Measure"
                          :disabled="!isEditing">
                          <option value="gm" selected="">gm</option>
                          <option value="kg">kg</option>
                        </select>
                      </div>
                      <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"><i
                          class="fas fa-plus"></i></a>
                    </div>
                  </label>
                </div>
                <!-- <div class="col-md-12">
                  <label class="ado-package-item" for="checkmark2">
                    <input type="checkbox" name="" id="checkmark2" class="ado-package-check" :disabled="!isEditing" />
                    <div class="ado-package-item-left"></div>
                    <div class="ado-package-item-center">
                      <p class="ado-package-price">$100 (22 packages)</p>
                    </div>
                    <div class="ado-package-item-right">
                      <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"><i
                          class="fas fa-minus"></i></a>
                      <div class="input-group ado-package-item-input-group">
                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                          aria-label="Quantity" value="0.90" :disabled="!isEditing" />
                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown" aria-label="Measure"
                          :disabled="!isEditing">
                          <option value="gm">gm</option>
                          <option value="kg" selected="">kg</option>
                        </select>
                      </div>
                      <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"><i
                          class="fas fa-plus"></i></a>
                    </div>
                  </label>
                </div>
                <div class="col-md-12">
                  <label class="ado-package-item" for="checkmark3">
                    <input type="checkbox" name="" id="checkmark3" class="ado-package-check" :disabled="!isEditing" />
                    <div class="ado-package-item-left"></div>
                    <div class="ado-package-item-center">
                      <p class="ado-package-price">$300 (10 packages)</p>
                    </div>
                    <div class="ado-package-item-right">
                      <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"><i
                          class="fas fa-minus"></i></a>
                      <div class="input-group ado-package-item-input-group">
                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                          aria-label="Quantity" value="0.90" :disabled="!isEditing" />
                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown" aria-label="Measure"
                          :disabled="!isEditing">
                          <option value="gm">gm</option>
                          <option value="kg" selected="">kg</option>
                        </select>
                      </div>
                      <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"><i
                          class="fas fa-plus"></i></a>
                    </div>
                  </label>
                </div>
                <div class="col-md-12">
                  <label class="ado-package-item" for="checkmark4">
                    <input type="checkbox" name="" id="checkmark4" class="ado-package-check" :disabled="!isEditing" />
                    <div class="ado-package-item-left"></div>
                    <div class="ado-package-item-center">
                      <p class="ado-package-price">$500 (2 packages)</p>
                    </div>
                    <div class="ado-package-item-right">
                      <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"><i
                          class="fas fa-minus"></i></a>
                      <div class="input-group ado-package-item-input-group">
                        <input type="text" class="form-control shadow-none px-3 ado-package-item-input"
                          aria-label="Quantity" value="0.90" :disabled="!isEditing" />
                        <select class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown" aria-label="Measure"
                          :disabled="!isEditing">
                          <option value="gm">gm</option>
                          <option value="kg" selected="">kg</option>
                        </select>
                      </div>
                      <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"><i
                          class="fas fa-plus"></i></a>
                    </div>
                  </label>
                </div> -->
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
            <input type="text" class="form-control shadow-none px-3 ado-package-item-input" aria-label="Quantity"
              :value="inventory.name" :disabled="!isEditing" />
            <!-- <select name="" class="form-select shadow-none" :value="inventory.name" id="" :disabled="!isEditing">
              <option value="cf" selected>Category F</option>
              <option value="cg">Category G</option>
              <option value="ch">Category H</option>
              <option value="ci">Category I</option>
              <option value="cj">Category J</option>
              <option value="ck">Category K</option>
            </select> -->
          </div>
          <div class="form-group">
            <label class="fw-semibold opacity-50" for="">Product Status</label>
            <select name="" class="form-select shadow-none" :value="inventory?.status" id="" :disabled="!isEditing">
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
import { calculatePackageDistribution } from '~/utils/utils';

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "View Inventory");
  },
  data() {
    return {
      isEditing: false,
      loading: false,
      inventory: {
        name: "",
        description: "",
        purchasedAmount: "",
        sellingPrice: "",
        addStock: "",
        totalStock: "",
        lowStockAlert: "",
        category: "",
        addStockChanges: 0,
        addStockUnit: "kg",
        lowStockAlertUnit: "kg",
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
      this.inventory.addStock = this.convertWeight(this.inventory.addStock, newVal);
    },
    lowStockAlertUnit(newVal) {
      this.inventory.lowStockAlert = this.convertWeight(this.inventory.lowStockAlert, newVal);
    },
    "inventory.addStock"(newVal) {

      let stockChange = 0;
      if (this.addStockUnit === "kg") {
        console.log("newVal", newVal)
        let addStockInGm = newVal; // convert to gm
        console.log("test", addStockInGm)
        this.addStockChanges = addStockInGm;
        stockChange = this.inventory.totalStock + this.addStockChanges;
        console.log("test1", stockChange);
      } else if (this.addStockUnit === "gm") {
        this.addStockChanges = newVal / 1000;
        stockChange = this.body.totalStock + this.addStockChanges;
        // console.log(stockChange);
      } else {
        // console.log("invalid unit");
      }
      this.totalStockAfterChange = stockChange;
    },
  },
  methods: {
    toggleEdit() {
      this.originalInventory = { ...this.inventory };
      this.isEditing = true;
    },
    saveInventory() {
      this.loading = true;

      // Create payload with only allowed fields
      const payload = {
        name: this.inventory.name,
        description: this.inventory.description,
      };

      this.$axios({
        url: `/api/v1/inventory/${this.$route.params.id}`,
        method: "patch",
        data: payload,
      })
        .then((response) => {
          this.loading = false;
          this.isEditing = false;
          if (response.data.status) {
            this.$root.Notification.success("Inventory updated successfully");
            this.getData(); // Refresh data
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

      // ✅ Save logic (API call or update Vuex state)
      this.isEditing = false;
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
            this.inventory.packages = calculatePackageDistribution(this.inventory.totalStock).result;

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
      if (!this.isEditing) return;

      switch (this.addStockUnit) {
        case "gm":
          this.inventory.addStock = Number((parseFloat(this.inventory.addStock || 0) + 1).toFixed(2));
          break;

        case "kg":
          this.inventory.addStock = Number((parseFloat(this.inventory.addStock || 0) + 0.1).toFixed(2));
          break;

        default:
          break;
      }
    },
    decreaseQuantity() {
      if (!this.isEditing) return;
      switch (this.addStockUnit) {
        case "gm":
          if (this.inventory.addStock > 1) {
            this.inventory.addStock = Number((this.inventory.addStock - 1).toFixed(2));
          }
          break;

        case "kg":
          if (this.inventory.addStock > 0.1) {
            this.inventory.addStock = Number((this.inventory.addStock - 0.1).toFixed(2));
          }
          break;

        default:
          // Optional fallback for unexpected units
          break;
      }
    },

    increaseLowStockAlert() {
      if (!this.isEditing) return;
      if (this.isEditing) {
        this.inventory.lowStockAlert = (parseFloat(this.inventory.lowStockAlert) || 0) + 1;
      }
    },
    decreaseLowStockAlert() {
      if (this.isEditing && this.inventory.lowStockAlert > 0) {
        this.inventory.lowStockAlert = (parseFloat(this.inventory.lowStockAlert) || 0) - 1;
      }
    }
  },
};
</script>
