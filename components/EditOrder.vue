<template>
  <v-dialog v-model="dialog" fullscreen>
    <template v-slot:activator="{ on, attrs }">
      <!-- <v-btn outlined large depressed v-bind="attrs" v-on="on"
                class="btn-blue-bordered-1 d-inline-block co-slider-opener mx-1">Edit
                Order</v-btn> -->
      <v-btn
        outlined
        large
        depressed
        v-bind="attrs"
        v-on="on"
        class="btn-blue-bordered-1 d-inline-block co-slider-opener mx-1"
        >Edit Order</v-btn
      >
    </template>
    <v-card class="pa-10" rounded="xl" v-if="dialog">
      <div class="pa-10">
        <div class="co-header mb-3 pb-3 border-bottom">
          <div class="row align-items-center">
            <div class="col-md-6">
              <p class="co-title-1">Edit Order</p>
            </div>
            <div class="col-md-6 text-end">
              <a
                class="btn-bordered-1 me-2 d-inline-block"
                @click="dialog = false"
                ><i class="fas fa-times me-1"></i> Close</a
              >
              <v-btn
                class="btn-blue-1 blue white--text d-inline-block"
                @click="submit"
                :loading="loading"
                large
                depressed
                ><i class="fas fa-save me-1"></i> Save</v-btn
              >
            </div>
          </div>
        </div>
        <div class="d-flex align-center justify-space-between">
          <p class="co-title-2 mb-3">Client Details</p>
        </div>

        <form action="" class="row g-3">
          <div class="col-md-6">
            <div class="form-group" style="position: relative">
              <label class="fw-semibold" for="">First Name</label>
              <input
                v-model="client.fullName"
                type="text"
                class="form-control shadow-none"
                placeholder="Enter Fisrt Name"
              />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Last Name</label>
              <input
                v-model="client.lastName"
                type="text"
                class="form-control shadow-none"
                placeholder="Enter Last Name"
              />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for=""
                >Phone Number <span class="text-danger">*</span></label
              >
              <div class="input-group ao-input-group">
                <input
                  v-model="client.phone"
                  type="tel"
                  class="form-control shadow-none"
                  :class="{ 'field-error': validationErrors.phone }"
                  placeholder="(555) 123-4567"
                  @input="formatPhoneNumber"
                  @blur="validatePhoneNumber"
                  maxlength="14"
                />
                <div
                  v-if="validationErrors.phone"
                  class="invalid-feedback d-block"
                >
                  Please enter a valid Canadian phone number
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Home Address</label>
              <auto-complete-google
                id="address"
                :defaultValue="client.address"
                placeholder="Enter Home address"
                @update="
                  (e) => {
                    client.address = e;
                  }
                "
                @updateT="afterUpdateT"
              />
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">City</label>
              <input
                type="text"
                v-model="client.city"
                class="form-control shadow-none"
                placeholder="Enter City"
              />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Postal Code</label>
              <input
                type="text"
                v-model="client.postalCode"
                class="form-control shadow-none"
                placeholder="Enter Postal Code"
              />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Country</label>
              <select
                v-model="client.country"
                class="form-control select-control-1 shadow-none"
                name="country"
                id="countries"
              >
                <option value="">Select Country</option>
                <option
                  v-for="country in countries"
                  :key="country.code"
                  :value="country.code"
                >
                  {{ country.name }}
                </option>
              </select>
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Province</label>
              <select
                v-model="client.province"
                class="form-control select-control-1 shadow-none"
                name="province"
                id="province1"
              >
                <option value="">Select Province</option>
                <option
                  v-for="province in proviances"
                  :key="province.state_code"
                  :value="province.state_code"
                >
                  {{ province.name }}
                </option>
              </select>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded px-3 py-4 h-100">
              <div class="row">
                <div class="col-6">
                  <p class="ado-package-price">Unpaid Collection</p>
                </div>
                <div class="col-6 text-end">
                  <p class="ado-package-price">${{ unpaidCollection }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="border rounded px-3 py-2 h-100">
              <div class="row align-items-center">
                <div class="col-6">
                  <p class="ado-package-price">Assign Collection</p>
                </div>
                <div class="col-6 text-end">
                  <div class="d-flex align-items-center">
                    <a
                      href="javascript:"
                      @click="
                        () => {
                          if (payingCollection > 0) payingCollection -= 10;
                        }
                      "
                      class="ado-package-btn-1 ado-package-btn-1-decrease me-2"
                      ><i class="fas fa-minus"></i
                    ></a>
                    <div class="input-group ado-package-item-input-group">
                      <div
                        class="input-group-text border-dark-subtle border-end-0"
                      >
                        <p class="fw-semibold">$</p>
                      </div>
                      <input
                        type="text"
                        v-model="payingCollection"
                        class="form-control shadow-none px-3 ado-package-item-input border-dark-subtle"
                        placeholder="Enter Amount"
                      />
                    </div>
                    <a
                      href="javascript:"
                      @click="
                        () => {
                          if (payingCollection < unpaidCollection)
                            payingCollection += 10;
                        }
                      "
                      class="ado-package-btn-1 ado-package-btn-1-increase ms-2"
                      ><i class="fas fa-plus"></i
                    ></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
        <v-row>
          <v-col cols="12" sm="6">
            <p class="co-title-2">Products</p>
            <div
              v-for="(entry, index) in productEntries"
              :key="index"
              class="mb-4"
            >
              <add-order-product-info
                :ref="`productEntry_${index}`"
                @update="(data) => updateProductEntry(index, data)"
                @remove="() => removeProductEntry(index)"
                :productData="entry"
                :showRemove="productEntries.length > 1"
              />
            </div>
            <v-btn
              class="btn-blue-1 blue white--text"
              @click="addProductEntry"
              :loading="loading"
              large
              depressed
              ><i class="fas fa-save me-1"></i>Add Product</v-btn
            >
          </v-col>
          <v-col cols="12" sm="6">
            <div>
              <div v-if="loading">
                <v-progress-linear
                  indeterminate
                  height="10"
                  class="rounded-xl"
                ></v-progress-linear>
              </div>
              <div v-else>
                <div class="d-flex align-center justify-space-between">
                  <p class="co-title-2">Drivers</p>
                  <p>{{ list.length }}</p>
                </div>
                <v-row>
                  <v-col cols="12">
                    <v-autocomplete
                      v-model="driver"
                      :items="list"
                      outlined
                      class="rounded-lg mt-3"
                      color="blue-grey lighten-2"
                      placeholder="Please select the driver"
                      item-text="fullName"
                      item-value="_id"
                      counter
                      clearable
                      :clear-icon="mdiClose"
                      :menu-props="{
                        nudgeBottom: '20px',
                        zIndex: 999,
                        rounded: 'lg',
                      }"
                    >
                      <template v-slot:item="data">
                        <v-list-item-avatar>
                          <img
                            v-if="data.item?.avatar"
                            :src="`http://api.spamadmin.cloud/files/${data.item?.avatar}`"
                            :alt="data.item?.fullName"
                            width="54"
                            height="54"
                            class="object-fit-cover w-100 h-100"
                          />
                          <img
                            v-else
                            src="/images/user-placeholder.webp"
                            :alt="data.item?.fullName"
                            width="54"
                            height="54"
                            class="object-fit-cover w-100 h-100"
                          />
                        </v-list-item-avatar>
                        <v-list-item-content>
                          <v-list-item-title>
                            <p class="ado-driver-name1 mb-1">
                              {{ data.item.fullName }} {{ data.item.fullName }}
                              <span
                                v-if="data.item.status === 'Online'"
                                class="badge badge-green-1 ms-2"
                                >Online</span
                              >
                              <span
                                v-else-if="data.item.status === 'NoCapacity'"
                                class="badge badge-orange-1 ms-2"
                                >NoCapacity</span
                              >
                              <span
                                v-else-if="data.item.status === 'Unavailable'"
                                class="badge badge-red-1 ms-2"
                                >Unavailable</span
                              >
                              <span
                                v-else-if="data.item.status === 'Offline'"
                                class="badge badge-red-1 ms-2"
                                >Offline</span
                              >
                              <span
                                v-else-if="data.item.status === 'in-progress'"
                                class="badge badge-yellow-1 ms-2"
                                >in-progress</span
                              >
                            </p>
                          </v-list-item-title>
                          <v-list-item-subtitle
                            >Area Code :
                            {{
                              data.item.area.join(", ")
                            }}</v-list-item-subtitle
                          >
                        </v-list-item-content>
                      </template>
                    </v-autocomplete>
                  </v-col>
                </v-row>
              </div>
            </div>
          </v-col>
        </v-row>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import { mdiClose } from "@mdi/js";
import { orderProvinces, countriesList } from "../utils/tyeps";
import { mapboxAccessToken } from "~/config";
import _ from "lodash";

export default {
  name: "EditOrder",
  props: {
    orderData: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      dialog: false,
      loading: false,
      proviances: [],
      countries: [],
      mdiClose,
      products: [],
      isFetchingPostalData: false,
      postalCodeDebounce: null, // Add this line
      payingCollection: 0,
      unpaidCollection: 0,
      clientSuggestions: [],
      showClientSuggestions: false,
      initial: true,
      isFetchingClients: false,
      clientSearchDebounce: null,
      client: {
        fullName: undefined,
        lastName: undefined, // Add this if missing
        address: "",
        city: undefined,
        province: undefined,
        country: undefined,
        postalCode: "",
        phone: undefined,
      },
      selectedProduct: [], // Add these if missing
      productEntries: [
        {
          product: null,
          package: [],
        },
      ],
      driver: undefined,
      selected: undefined,
      list: [],
      debouncedFindBestDriver: null, // Will hold our debounced function
      validationErrors: {
        phone: false,
      },
    };
  },
  created() {
    this.countries = countriesList;
    // Initialize all debounced functions
    this.debouncedFindBestDriver = _.debounce(this.findBestDriver, 500);
    this.debouncedFetchPostalData = _.debounce(this.fetchPostalCodeData, 500);
  },
  watch: {
    "client.country"(newVal) {
      this.proviances = orderProvinces.filter(
        (province) => province.country_code === newVal
      );
    },
    "client.postalCode": {
      handler(newVal, oldVal) {
        if (newVal === oldVal) return;

        // Only proceed if debounced functions are initialized
        if (!this.debouncedFindBestDriver || !this.debouncedFetchPostalData) {
          return;
        }

        // Cancel any previous debounced calls
        if (this.debouncedFindBestDriver.cancel) {
          this.debouncedFindBestDriver.cancel();
        }
        if (this.debouncedFetchPostalData.cancel) {
          this.debouncedFetchPostalData.cancel();
        }

        if (newVal && this.shouldFetchPostalCode(newVal) && !this.initial) {
          this.debouncedFetchPostalData(newVal);
        }

        if (newVal && newVal.length >= 3) {
          this.loading = true;
          this.debouncedFindBestDriver();
        } else {
          this.loading = false;
          this.list = [];
        }
        this.initial = false; // Set initial to false after first valid postal code fetch
      },
      immediate: true,
    },
    orderData: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.populateForm(newVal);
        }
      },
    },
    dialog(val) {
      if (!val) {
        // Dialog closed → Clear form
        this.resetForm();
      } else {
        // Dialog opened → Repopulate with orderData
        this.populateForm(this.orderData);
      }
    },
  },
  methods: {
    resetForm() {
      this.client = {
        fullName: "",
        lastName: "",
        phone: "",
        address: "",
        city: "",
        postalCode: "",
        province: "",
        country: "",
      };
      this.driver = undefined;
      this.unpaidCollection = 0;
      this.payingCollection = 0;
      this.productEntries = [
        {
          product: null,
          package: [],
        },
      ];
      this.list = [];
      this.selectedProduct = [];
      this.selectedPackage = undefined;
    },
    findBestDriver() {
      // Use this.client.postalCode instead of this.postalCode
      if (!this.client.postalCode || this.client.postalCode.length < 3) {
        this.loading = false;
        this.list = [];
        return;
      }

      this.$axios({
        url: `/api/v1/order/suggest-driver`,
        method: "post",
        data: {
          postalCode: this.client.postalCode, // Use client.postalCode
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.list = response.data.data;
            this.selected = this.list[0]?._id || undefined;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message) {
            this.$root.Notification.error(e.response.data.message);
          }
        });
    },
    populateForm(order) {
      this.client = {
        fullName: order?.client?.fullName || "",
        lastName: order?.client?.lastName || "",
        phone: order?.client?.phone || "",
        address: order?.address || "",
        city: order?.city || "",
        postalCode: order?.destination || "",
        country: order?.client?.country || "",
        location: order?.destinationLocation || "",
        province: order?.client?.province || "",
      };
      // Set the driver object if it exists
      this.driver = order?.driver?._id || undefined;

      this.unpaidCollection = order.unpaidCollection || 0;
      this.payingCollection = order.payingCollection || 0;
      this.productEntries = (order.product || []).map((product) => {
        const productId = product._id;
        const matchingPackages = (order.package || []).filter(
          (pkg) => pkg.product === productId
        );
        return {
          product,
          package: matchingPackages, // always an array
        };
      });

      // If we have a driver but no list yet, find the driver
      if (
        this.driver?._id &&
        !this.list.some((d) => d._id === this.driver._id)
      ) {
        this.findBestDriver();
      }
    },
    addProductEntry() {
      this.productEntries.push({
        product: null,
        package: [],
      });
    },
    removeProductEntry(index) {
      this.productEntries.splice(index, 1);
      this.updateSelectedProducts();
    },
    updateProductEntry(index, data) {
      this.productEntries[index] = {
        ...this.productEntries[index],
        ...data,
      };
      this.updateSelectedProducts();
    },
    updateSelectedProducts() {
      this.selectedProduct = this.productEntries
        .filter((entry) => entry.product && entry.package)
        .map((entry) => ({
          product: entry.product,
          package: entry.package,
        }));
    },
    // Determine if we should fetch based on postal code length rules
    shouldFetchPostalCode(postalCode) {
      // Basic length checks for different countries
      if (!postalCode) return false;

      // Canada postal codes are 6 characters (A1A 1A1 format)
      if (/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(postalCode)) return true;

      // US ZIP codes are 5 or 5+4 digits
      if (/^\d{5}(-\d{4})?$/.test(postalCode)) return true;

      // UK postcodes have variable formats
      if (/^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/i.test(postalCode)) return true;

      // For other countries, at least 3 characters
      return postalCode.length >= 3;
    },

    // Debounced version of the fetch function
    debouncedFetchPostalData: _.debounce(function (postalCode) {
      this.fetchPostalCodeData(postalCode);
    }, 500),

    async fetchPostalCodeData(postalCode) {
      if (!postalCode) return;
      this.isFetchingPostalData = true;

      try {
        // Use Mapbox Geocoding API instead of Google Maps
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            postalCode
          )}.json?access_token=${mapboxAccessToken}&types=postcode&limit=1`
        );
        const data = await response.json();

        if (data.features && data.features.length > 0) {
          this.processMapboxGeocodeResponse(data.features[0]);
        }
      } catch (error) {
        console.error("Geocoding error:", error);
      } finally {
        this.isFetchingPostalData = false;
      }
    },

    processMapboxGeocodeResponse(feature) {
      const context = feature.context || [];

      // Helper function to find address component from Mapbox context
      const getComponent = (types) => {
        const component = context.find((comp) =>
          types.some((type) => comp.id.startsWith(type))
        );
        return component ? component.text : "";
      };

      // Set city
      this.client.city = getComponent(["place", "locality", "district"]);

      // Set postal code (in case the API corrected it) - only if we get a valid result
      const apiPostalCode = getComponent(["postcode"]);
      if (apiPostalCode) {
        this.client.postalCode = apiPostalCode;
      }

      // Set country
      const countryName = getComponent(["country"]);
      if (countryName) {
        const country = this.countries.find(
          (c) => c.name.toLowerCase() === countryName.toLowerCase()
        );
        if (country) {
          this.client.country = country.code;

          // Update provinces list for the selected country
          this.proviances = orderProvinces.filter(
            (province) => province.country_code === country.code
          );
        }
      }

      // Set province/state based on country
      if (this.client.country) {
        const provinceName = getComponent(["region"]);

        if (this.client.country === "CA") {
          // For Canada, find by state code (e.g., "ON")
          const province = this.proviances.find(
            (p) => p.state_code === provinceName || p.name === provinceName
          );
          if (province) this.client.province = province.state_code;
        } else {
          // For other countries, use the name
          const province = this.proviances.find(
            (p) => p.name === provinceName || p.state_code === provinceName
          );
          if (province)
            this.client.province = province.state_code || province.name;
        }
      }
    },

    // Keep the old method for backward compatibility (in case it's used elsewhere)
    processGeocodeResponse(result) {
      const addressComponents = result.address_components;

      // Helper function to find address component
      const getComponent = (types) => {
        const component = addressComponents.find((comp) =>
          types.some((type) => comp.types.includes(type))
        );
        return component ? component.long_name : "";
      };

      // Set city
      this.client.city = getComponent([
        "locality",
        "sublocality",
        "administrative_area_level_2",
        "postal_town",
      ]);

      // Set postal code (in case the API corrected it) - only if we get a valid result
      const apiPostalCode = getComponent(["postal_code"]);
      if (apiPostalCode) {
        this.client.postalCode = apiPostalCode;
      }

      // Set country
      const countryName = getComponent(["country"]);
      if (countryName) {
        const country = this.countries.find(
          (c) => c.name.toLowerCase() === countryName.toLowerCase()
        );
        if (country) {
          this.client.country = country.code;

          // Update provinces list for the selected country
          this.proviances = orderProvinces.filter(
            (province) => province.country_code === country.code
          );
        }
      }

      // Set province/state based on country
      if (this.client.country) {
        const provinceName = getComponent([
          "administrative_area_level_1",
          "administrative_area_level_2",
        ]);

        if (this.client.country === "CA") {
          // For Canada, find by state code (e.g., "ON")
          const province = this.proviances.find(
            (p) => p.state_code === provinceName || p.name === provinceName
          );
          if (province) this.client.province = province.state_code;
        } else {
          // For other countries, use the name
          const province = this.proviances.find(
            (p) => p.name === provinceName || p.state_code === provinceName
          );
          if (province)
            this.client.province = province.state_code || province.name;
        }
      }

      // Set address
      if (result.formatted_address) {
        this.client.address = result.formatted_address;
      }
    },

    afterUpdateT(e) {
      this.client.city = e.city;
      this.client.postalCode = e.postalCode;
      this.client.location = e.location;
      this.client.country = this.countries.find(
        (country) => country.name === e.country
      )?.code;
      this.client.province = this.proviances.find(
        (province) => province.name === e.province
      )?.state_code;
      // Force update driver suggestions by triggering a reactive update
      this.$nextTick(() => {
        if (this.$refs.driverSuggest) {
          this.$refs.driverSuggest.updateSuggestions();
        }
      });
    },
    afterSelectPackage(e) {
      this.selectedPackage = e.package;
      this.selectedProduct = e.product;
    },
    submit() {
      // Reset validation errors
      this.validationErrors = {
        phone: false,
      };

      // Validate phone number
      const phone = this.client.phone.replace(/\D/g, ""); // Remove all non-digits
      if (
        !this.client.phone ||
        this.client.phone.trim() === "" ||
        phone.length !== 10
      ) {
        this.validationErrors.phone = true;
        this.loading = false;
        return;
      } else {
        // Check if it's a valid Canadian area code (starts with 2-9, not 0 or 1)
        const areaCode = phone.substring(0, 3);
        if (areaCode.startsWith("0") || areaCode.startsWith("1")) {
          this.validationErrors.phone = true;
          this.loading = false;
          return;
        }
      }

      this.loading = true;
      const body = {
        _id: this.orderData._id,
        product: this.selectedProduct,
        package: this.selectedPackage,
        clientDocument: this.client,
        payingCollection: this.payingCollection,
      };
      if (this.driver) body.driver = this.driver._id || this.driver;
      if (this.clientId) body.client = this.clientId;
      this.$axios({
        url: `/api/v1/order/${this.orderData._id}`,
        method: "put",
        data: body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            this.$emit("update");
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
    formatPhoneNumber(event) {
      let input = event.target.value.replace(/\D/g, ""); // Remove non-digits
      let output = "";

      // Limit to 10 digits for Canadian phone numbers
      if (input.length > 10) {
        input = input.substring(0, 10);
      }

      if (input.length > 0) {
        if (input.length <= 3) {
          output = "(" + input;
        } else if (input.length <= 6) {
          output = "(" + input.substring(0, 3) + ") " + input.substring(3);
        } else {
          output =
            "(" +
            input.substring(0, 3) +
            ") " +
            input.substring(3, 6) +
            "-" +
            input.substring(6);
        }
      }

      this.client.phone = output;
    },
    validatePhoneNumber() {
      const phone = this.client.phone.replace(/\D/g, ""); // Remove all non-digits

      // Canadian phone number validation: exactly 10 digits
      if (phone.length !== 10) {
        this.validationErrors.phone = true;
        return;
      }

      // Check if it's a valid Canadian area code (starts with 2-9, not 0 or 1)
      const areaCode = phone.substring(0, 3);
      if (areaCode.startsWith("0") || areaCode.startsWith("1")) {
        this.validationErrors.phone = true;
        return;
      }

      this.validationErrors.phone = false;
    },
    findUnpaidCollection() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/client-search`,
        method: "post",
        data: {
          fullName: this.client.fullName,
          lastName: this.client.lastName,
          phone: this.client.phone,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.unpaidCollection = response.data.data.totalUnpaidCollection;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
  beforeDestroy() {
    // Only try to cancel if functions exist
    if (this.debouncedFindBestDriver?.cancel) {
      this.debouncedFindBestDriver.cancel();
    }
    if (this.debouncedFetchPostalData?.cancel) {
      this.debouncedFetchPostalData.cancel();
    }
  },
};
</script>

<style scoped>
.client-suggestions-dropdown {
  position: absolute;
  width: 100%;
  max-height: 200px;
  overflow-y: auto;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.suggestion-item {
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: 1px solid #eee;
}

.suggestion-item:hover {
  background-color: #f5f5f5;
}

.form-group {
  position: relative;
}

.field-error {
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
}

.field-error:focus {
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
}

.text-danger {
  color: #dc3545 !important;
}

.invalid-feedback {
  display: block;
  width: 100%;
  margin-top: 0.25rem;
  font-size: 0.875em;
  color: #dc3545;
}

input[type="tel"] {
  font-family: monospace;
  letter-spacing: 0.5px;
}
</style>
