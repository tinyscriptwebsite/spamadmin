<template>
  <v-dialog v-model="dialog" fullscreen>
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
            <div class="col-md-6 text-end">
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
            </div>
          </div>
        </div>
        <div class="row align-items-start">
          <div class="col-md-9">
            <p class="co-title-1 mb-3">General Information</p>
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for="">Product Name</label>
              <input
                required
                v-model="body.name"
                type="text"
                class="form-control shadow-none"
                placeholder="Product Name"
              />
            </div>
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for="">Description</label>
              <textarea
                required
                v-model="body.description"
                class="form-control shadow-none"
                placeholder="Description"
                rows="7"
              ></textarea>
            </div>
            <p class="co-title-1 mb-3">Inventory Evaluation</p>
            <div class="row">
              <div class="col-md-4">
                <div class="form-group mb-3">
                  <label class="fw-medium opacity-50 mb-1" for="">Stock Cost</label>
                  <div class="input-group">
                    <div class="input-group-text">
                      <p class="fw-semibold">$</p>
                    </div>
                    <input
                      required
                      v-model="body.purchasedAmount"
                      type="number"
                      class="form-control shadow-none"
                      placeholder="Enter Price"
                    />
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
                    <input
                      required
                      v-model="body.sellingPrice"
                      type="number"
                      class="form-control shadow-none"
                      placeholder="Enter Price"
                    />
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-group mb-3">
                  <label class="fw-medium opacity-50 mb-1" for="">Add Stock</label>
                  <div class="d-flex align-items-center">
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-decrease me-2"
                      ><i class="fas fa-minus"></i
                    ></a>
                    <div class="input-group ado-package-item-input-group">
                      <input
                        required
                        v-model="body.quantity"
                        type="number"
                        class="form-control shadow-none px-3 ado-package-item-input"
                        aria-label="Quantity"
                        value="0.40"
                      />
                      <select
                        class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                        aria-label="Measure"
                      >
                        <option value="gm" selected="">gm</option>
                        <option value="kg">kg</option>
                      </select>
                    </div>
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-increase ms-2"
                      ><i class="fas fa-plus"></i
                    ></a>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group mb-3">
                  <label class="fw-medium opacity-50 mb-1" for="">Total Stock</label>
                  <div class="input-group ado-package-item-input-group mw-100">
                    <input
                      required
                      v-model="body.totalStock"
                      type="number"
                      class="form-control shadow-none px-3 ado-package-item-input"
                      aria-label="Quantity"
                      value="0.40"
                    />
                    <select
                      class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                      aria-label="Measure"
                    >
                      <option value="gm" selected="">gm</option>
                      <option value="kg">kg</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group mb-3">
                  <label class="fw-medium opacity-50 mb-1" for="">Low Stock Alert</label>
                  <input
                    required
                    v-model="body.lowStockAlert"
                    type="number"
                    class="form-control shadow-none"
                    placeholder="Enter low stock value"
                  />
                  <select
                    class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                    aria-label="Measure"
                  >
                    <option value="gm" selected="">gm</option>
                    <option value="kg">kg</option>
                  </select>
                </div>
              </div>
            </div>
            <p class="co-title-2 mt-4 mb-2">Converted to Packages</p>
            <div class="row g-3">
              <div class="col-md-12">
                <label class="ado-package-item" for="addcheckmark1">
                  <input
                    type="checkbox"
                    name=""
                    id="addcheckmark1"
                    class="ado-package-check"
                  />
                  <div class="ado-package-item-left"></div>
                  <div class="ado-package-item-center">
                    <p class="ado-package-price">$50 (43 packages)</p>
                  </div>
                  <div class="ado-package-item-right">
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-decrease"
                      ><i class="fas fa-minus"></i
                    ></a>
                    <div class="input-group ado-package-item-input-group">
                      <input
                        type="text"
                        class="form-control shadow-none px-3 ado-package-item-input"
                        aria-label="Quantity"
                        value="0.40"
                      />
                      <select
                        class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                        aria-label="Measure"
                      >
                        <option value="gm" selected="">gm</option>
                        <option value="kg">kg</option>
                      </select>
                    </div>
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-increase"
                      ><i class="fas fa-plus"></i
                    ></a>
                  </div>
                </label>
              </div>
              <div class="col-md-12">
                <label class="ado-package-item" for="addcheckmark2">
                  <input
                    type="checkbox"
                    name=""
                    id="addcheckmark2"
                    class="ado-package-check"
                  />
                  <div class="ado-package-item-left"></div>
                  <div class="ado-package-item-center">
                    <p class="ado-package-price">$100 (22 packages)</p>
                  </div>
                  <div class="ado-package-item-right">
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-decrease"
                      ><i class="fas fa-minus"></i
                    ></a>
                    <div class="input-group ado-package-item-input-group">
                      <input
                        type="text"
                        class="form-control shadow-none px-3 ado-package-item-input"
                        aria-label="Quantity"
                        value="0.90"
                      />
                      <select
                        class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                        aria-label="Measure"
                      >
                        <option value="gm">gm</option>
                        <option value="kg" selected="">kg</option>
                      </select>
                    </div>
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-increase"
                      ><i class="fas fa-plus"></i
                    ></a>
                  </div>
                </label>
              </div>
              <div class="col-md-12">
                <label class="ado-package-item" for="addcheckmark3">
                  <input
                    type="checkbox"
                    name=""
                    id="addcheckmark3"
                    class="ado-package-check"
                  />
                  <div class="ado-package-item-left"></div>
                  <div class="ado-package-item-center">
                    <p class="ado-package-price">$300 (10 packages)</p>
                  </div>
                  <div class="ado-package-item-right">
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-decrease"
                      ><i class="fas fa-minus"></i
                    ></a>
                    <div class="input-group ado-package-item-input-group">
                      <input
                        type="text"
                        class="form-control shadow-none px-3 ado-package-item-input"
                        aria-label="Quantity"
                        value="3.2"
                      />
                      <select
                        class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                        aria-label="Measure"
                      >
                        <option value="gm">gm</option>
                        <option value="kg" selected="">kg</option>
                      </select>
                    </div>
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-increase"
                      ><i class="fas fa-plus"></i
                    ></a>
                  </div>
                </label>
              </div>
              <div class="col-md-12">
                <label class="ado-package-item" for="addcheckmark4">
                  <input
                    type="checkbox"
                    name=""
                    id="addcheckmark4"
                    class="ado-package-check"
                  />
                  <div class="ado-package-item-left"></div>
                  <div class="ado-package-item-center">
                    <p class="ado-package-price">$500 (2 packages)</p>
                  </div>
                  <div class="ado-package-item-right">
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-decrease"
                      ><i class="fas fa-minus"></i
                    ></a>
                    <div class="input-group ado-package-item-input-group">
                      <input
                        type="text"
                        class="form-control shadow-none px-3 ado-package-item-input"
                        aria-label="Quantity"
                        value="6.3"
                      />
                      <select
                        class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                        aria-label="Measure"
                      >
                        <option value="gm">gm</option>
                        <option value="kg" selected="">kg</option>
                      </select>
                    </div>
                    <a
                      href="javascript:"
                      class="ado-package-btn-1 ado-package-btn-1-increase"
                      ><i class="fas fa-plus"></i
                    ></a>
                  </div>
                </label>
              </div>
            </div>
          </div>
          <div class="col-md-3 position-sticky top-0">
            <div class="card rounded-4 p-3">
              <p class="co-title-1 mb-3">Products</p>
              <div class="form-group mb-3">
                <label class="fw-semibold opacity-50" for="">Product Name </label>

                <v-select
                  outlined
                  dense
                  hide-details
                  persistent-placeholder
                  placeholder="Please select/add your product"
                  class="rounded-lg mt-1"
                  :items="['G', 'ADD NEW ONE']"
                ></v-select>
              </div>
              <div class="form-group">
                <label class="fw-semibold opacity-50" for="">Product Status</label>
                <select name="" class="form-select shadow-none" id="">
                  <option value="is" selected>In Stock</option>
                  <option value="ls">Low Stock</option>
                  <option value="oos">Out of Stock</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div class="row align-items-center mt-4 mb-3">
          <div class="col-md-6"></div>
          <div class="col-md-6 text-end">
            <a class="btn-bordered-1 me-2 d-inline-block" @click="dialog = false"
              ><i class="fas fa-times me-1"></i> Close</a
            >
            <v-btn
              :loading="loading"
              large
              class="inv-add-closer btn-blue-1 d-inline-block blue white--text"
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
      dialog: false,
      loading: false,
      body: {
        name: "",
        description: "",
        purchasedAmount: undefined,
        sellingPrice: undefined,
        quantity: undefined,
        totalStock: undefined,
        lowStockAlert: undefined,
        category: "",
        packages: [
          {
            name: "50$",
            value: 35,
          },
        ],
      },
    };
  },
  methods: {
    submit() {
      this.loading = true;

      this.$axios({
        url: `/api/v1/inventory`,
        method: "post",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            // this.$emit("update", response.data.data);
            location.reload();
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          else {
            this.dialog = false;
          }
        });
    },
  },
};
</script>
