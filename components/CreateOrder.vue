<template>
  <v-dialog v-model="dialog" fullscreen>
    <template v-slot:activator="{ on, attrs }">
      <v-btn large depressed v-bind="attrs" v-on="on" class="blue d-table ms-auto white--text rounded-lg"><i
          class="fas fa-plus me-1"></i> Create Order</v-btn>
    </template>
    <v-card class="pa-10" rounded="xl">
      <div class="pa-10">
        <div class="co-header mb-3 pb-3 border-bottom">
          <div class="row align-items-center">
            <div class="col-md-6">
              <p class="co-title-1">Add Order</p>
            </div>
            <div class="col-md-6 text-end">
              <a class="btn-bordered-1 me-2 d-inline-block" @click="dialog = false"><i class="fas fa-times me-1"></i>
                Close</a>
              <v-btn class="btn-blue-1 blue white--text d-inline-block" @click="submit" :loading="loading" large
                depressed><i class="fas fa-save me-1"></i> Save</v-btn>
            </div>
          </div>
        </div>
        <div class="d-flex align-center justify-space-between">
          <p class="co-title-2 mb-3">Client Details</p>
          <div class="d-flex align-center">
            <input type="checkbox" v-model="isCollection" class="me-2" />
            <p class="fw-medium">Order Collection</p>
          </div>
        </div>

        <form action="" class="row g-3">
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">First Name</label>
              <input v-model="client.fullName" type="text" class="form-control shadow-none"
                placeholder="Enter Full Name" />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Last Name</label>
              <input v-model="client.lastName" type="text" class="form-control shadow-none"
                placeholder="Enter Last Name" />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Phone Number</label>
              <div class="input-group ao-input-group">
                <input v-model="client.phone" type="text" class="form-control shadow-none"
                  placeholder="Enter Phone Number" />
              </div>
            </div>
          </div>
          <div class="col-md-6" v-if="!isCollection">
            <div class="form-group">
              <label class="fw-semibold" for="">Home Address</label>
              <auto-complete-google id="address" :defaultValue="client.address" placeholder="Enter Home address"
                @update="
                  (e) => {
                    client.address = e;
                  }
                " @updateT="afterUpdateT" />
            </div>
          </div>
          <div class="col-md-6" v-else>
            <div class="form-group">
              <label class="fw-semibold">Home Address</label>
              <!-- Dynamically switch input type -->
              <component :is="isCollection && 'input'" v-bind="isCollection && {
                type: 'text',
                class: 'form-control shadow-none',
                placeholder: 'Enter Home address',
                value: client.address,
                onInput: e => client.address = e
              }" />
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">City</label>
              <input type="text" v-model="client.city" class="form-control shadow-none" placeholder="Enter City" />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Postal Code</label>
              <input type="text" v-model="client.postalCode" class="form-control shadow-none"
                placeholder="Enter Postal Code" />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Country</label>

              <!-- If isCollection is true, show input -->
              <input v-if="isCollection" v-model="client.country" type="text"
                class="form-control select-control-1 shadow-none" placeholder="Enter Country" />

              <!-- Else show dropdown -->
              <select v-else v-model="client.country" class="form-control select-control-1 shadow-none" name="country"
                id="countries">
                <option value="">Select Country</option>
                <option v-for="country in countries" :key="country.code" :value="country.code">
                  {{ country.name }}
                </option>
              </select>
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Province</label>

              <!-- If isCollection is true, show input -->
              <input v-if="isCollection" v-model="client.province" type="text"
                class="form-control select-control-1 shadow-none" placeholder="Enter Province" />

              <!-- Else show dropdown -->
              <select v-else v-model="client.province" class="form-control select-control-1 shadow-none" name="province"
                id="province1">
                <option value="">Select Province</option>
                <option v-for="province in proviances" :key="province.state_code" :value="province.state_code">
                  {{ province.name }}
                </option>
              </select>
            </div>
          </div>
        </form>
        <v-row>
          <v-col cols="12" sm="6">
            <p class="co-title-2">Products</p>
            <!-- <add-order-product-info @update="afterSelectPackage" :isCollection='isCollection' :order="order" /> -->
            <div v-for="(entry, index) in productEntries" :key="index" class="mb-4">
              <add-order-product-info :ref="`productEntry_${index}`" @update="(data) => updateProductEntry(index, data)"
                @remove="() => removeProductEntry(index)" :isCollection="isCollection" :order="order"
                :showRemove="productEntries.length > 1" />
            </div>
            <v-btn class="btn-blue-1 blue white--text" @click="addProductEntry" :loading="loading" large depressed><i
                class="fas fa-save me-1"></i>Add Product</v-btn>
          </v-col>
          <v-col cols="12" sm="6">
            <ClinetAndOrderSuggest v-if="isCollection" :fullName="client.fullName" :lastName="client.lastName"
              :phone="client.phone" @client-selected="onClientSelected" @order-selected="onOrderSelected" />

            <driver-suggest v-else :key="driverSuggestKey" v-if="clientId || client.postalCode"
              :postalCode="client.postalCode" @update="afterSelectDriver" />
          </v-col>

        </v-row>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import { orderProvinces, countriesList } from '../utils/tyeps';
import _ from 'lodash';
export default {
  data() {
    return {
      dialog: false,
      loading: false,
      driverSuggestKey: 1,
      proviances: [],
      countries: [],
      products: [],
      isCollection: false,
      isFetchingPostalData: false,
      postalCodeDebounce: null, // Add this line
      fields: {
        type: Array,
        default() {
          return [];
        },
      },
      order: null,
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
      productEntries: [],
      driver: undefined,
      clientId: undefined,
    };
  },
  created() {
    this.countries = countriesList;
  },
  watch: {
    "client.country"(newVal) {
      this.proviances = orderProvinces.filter((province) => province.country_code === newVal);
    },
    "client.postalCode": {
      handler(newVal, oldVal) {
        if (newVal === oldVal) return;
        // Only trigger if:
        // 1. Not a collection order
        // 2. Postal code has changed
        // 3. Postal code meets minimum length for the country
        if (!this.isCollection && newVal && this.shouldFetchPostalCode(newVal)) {
          this.debouncedFetchPostalData(newVal);
        }
      },
      immediate: false
    },
  },
  methods: {
    addProductEntry() {
      this.productEntries.push({
        order: null,
        product: null,
        package: null
      });
    },
    removeProductEntry(index) {
      this.productEntries.splice(index, 1);
      this.updateSelectedProducts();
    },
    updateProductEntry(index, data) {
      this.productEntries[index] = {
        ...this.productEntries[index],
        ...data
      };
      console.log(this.productEntries)
      this.updateSelectedProducts();
    },

    updateSelectedProducts() {
      this.selectedProduct = this.productEntries
        .filter(entry => entry.product && entry.package)
        .map(entry => ({
          product: entry.product,
          package: entry.package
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
      if (this.isCollection || !postalCode) return;

      this.isFetchingPostalData = true;

      try {
        const geocoder = new google.maps.Geocoder();
        const response = await new Promise((resolve, reject) => {
          geocoder.geocode({ address: postalCode }, (results, status) => {
            if (status === 'OK') resolve(results);
            else reject(status);
          });
        });

        if (response && response.length > 0) {
          this.processGeocodeResponse(response[0]);
        }
      } catch (error) {
        console.error('Geocoding error:', error);
      } finally {
        this.isFetchingPostalData = false;
      }
    },

    processGeocodeResponse(result) {
      const addressComponents = result.address_components;

      // Helper function to find address component
      const getComponent = (types) => {
        const component = addressComponents.find(comp =>
          types.some(type => comp.types.includes(type))
        );
        return component ? component.long_name : '';
      };

      // Set city
      this.client.city = getComponent(['locality', 'sublocality', 'administrative_area_level_2', 'postal_town']);

      // Set postal code (in case the API corrected it)
      this.client.postalCode = getComponent(['postal_code']);

      // Set country
      const countryName = getComponent(['country']);
      if (countryName) {
        const country = this.countries.find(c =>
          c.name.toLowerCase() === countryName.toLowerCase()
        );
        if (country) {
          this.client.country = country.code;

          // Update provinces list for the selected country
          this.proviances = orderProvinces.filter(
            province => province.country_code === country.code
          );
        }
      }

      // Set province/state based on country
      if (this.client.country) {
        const provinceName = getComponent([
          'administrative_area_level_1',
          'administrative_area_level_2'
        ]);

        if (this.client.country === 'CA') {
          // For Canada, find by state code (e.g., "ON")
          const province = this.proviances.find(p =>
            p.state_code === provinceName ||
            p.name === provinceName
          );
          if (province) this.client.province = province.state_code;
        } else {
          // For other countries, use the name
          const province = this.proviances.find(p =>
            p.name === provinceName ||
            p.state_code === provinceName
          );
          if (province) this.client.province = province.state_code || province.name;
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
      this.client.country = this.countries.find((country) => country.name === e.country)?.code;
      this.client.province = this.proviances.find((province) => province.name === e.province)?.state_code;
    },
    onOrderSelected({ order }) {
      if (!order) return;
      this.order = order
      this.selectedProduct = order.product._id
      this.selectedPackage = order.package;

      this.afterSelectPackage({
        product: this.selectedProduct,
        package: this.selectedPackage,
      });
    },
    afterSelectPackage(e) {
      this.selectedPackage = e.package;
      this.selectedProduct = e.product;
    },
    onClientInput(event) {
      this.client.fullName = event?.customer?.fullName;
      this.client.phone = event?.customer?.phone;
      this.client.lastName = event?.customer?.lastName;
    },
    afterSelectDriver(event) {
      this.driver = event;
    },
    afterFindClient(event) {
      if (event.customer) {
        this.clientId = event?.customer?._id;
        this.driverSuggestKey += 1;
        this.client.fullName = event?.customer?.fullName;
        this.client.address = event?.customer?.address;
        this.client.city = event?.customer?.city;
        this.client.province = event?.customer?.province;
        this.client.country = event?.customer?.country;
        this.client.postalCode = event?.customer?.postalCode;
        this.client.phone = event?.customer?.phone;
      }
    },
    onClientSelected({ client }) {
      if (client) {
        this.clientId = client._id;
        this.client.fullName = client.fullName;
        this.client.lastName = client.lastName;
        this.client.phone = client.phone;
        this.client.address = client.address;
        this.client.city = client.city;
        this.client.province = client.province;
        this.client.country = client.country;
        this.client.postalCode = client.postalCode;

      } else {
        // clear if no client selected
        this.client = {
          fullName: undefined,
          address: "",
          city: undefined,
          province: undefined,
          country: undefined,
          postalCode: "",
          phone: undefined,
        };
        this.clientId = undefined;
      }
    },
    submit() {
      this.loading = true;
      const body = {
        product: this.selectedProduct,
        package: this.selectedPackage,
        clientDocument: this.client,
        isCollection: this.isCollection,
        _id: this.order?._id
      };
      if (this.driver) body.driver = this.driver;
      if (this.clientId) body.client = this.clientId;
      this.$axios({
        url: `/api/v1/order`,
        method: "post",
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
  },
};
</script>
