<template>
  <div>
    <loading-card v-if="loading" />
    <div v-else>
      <div class="crm-page-area d-flex flex-column">
        <div class="row gx-3">
          <div class="col-12 mb-3">
            <div class="card rounded-4 p-3 h-100">
              <p class="co-title-1 mb-3">Client Details</p>
              <div class="row">
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="fullName"
                      >Full Name</label
                    >
                    <input
                      v-model="body.fullName"
                      type="text"
                      class="form-control shadow-none"
                      :class="{ 'field-error': validationErrors.fullName }"
                      placeholder="Enter full name"
                      @blur="validateField('fullName')"
                    />
                    <div
                      v-if="validationErrors.fullName"
                      class="invalid-feedback d-block"
                    >
                      {{ validationErrors.fullName }}
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="lastName"
                      >Last Name</label
                    >
                    <input
                      v-model="body.lastName"
                      type="text"
                      class="form-control shadow-none"
                      :class="{ 'field-error': validationErrors.lastName }"
                      placeholder="Enter last name"
                      @blur="validateField('lastName')"
                    />
                    <div
                      v-if="validationErrors.lastName"
                      class="invalid-feedback d-block"
                    >
                      {{ validationErrors.lastName }}
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="fw-medium opacity-50 mb-1" for="phone"
                      >Phone Number</label
                    >
                    <div class="input-group ao-input-group">
                      <input
                        v-model="body.phone"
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
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="address"
                      >Home Address</label
                    >
                    <auto-complete-google
                      id="address"
                      :defaultValue="body.address"
                      placeholder="Enter your Home address"
                      :class="{ 'field-error': validationErrors.address }"
                      @update="
                        (e) => {
                          body.address = e;
                          validateField('address');
                        }
                      "
                      @updateT="afterUpdateT"
                    />
                    <div
                      v-if="validationErrors.address"
                      class="invalid-feedback d-block"
                    >
                      {{ validationErrors.address }}
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="city"
                      >City</label
                    >
                    <input
                      v-model="body.city"
                      type="text"
                      id="city"
                      name="city"
                      class="form-control shadow-none"
                      :class="{ 'field-error': validationErrors.city }"
                      placeholder="Enter your city name"
                      @blur="validateField('city')"
                    />
                    <div
                      v-if="validationErrors.city"
                      class="invalid-feedback d-block"
                    >
                      {{ validationErrors.city }}
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="postalCode"
                      >Postal Code</label
                    >
                    <input
                      type="text"
                      v-model="body.postalCode"
                      id="postalCode"
                      name="postalCode"
                      class="form-control shadow-none"
                      :class="{ 'field-error': validationErrors.postalCode }"
                      placeholder="Enter Postal Code"
                      @blur="validateField('postalCode')"
                    />
                    <div
                      v-if="validationErrors.postalCode"
                      class="invalid-feedback d-block"
                    >
                      {{ validationErrors.postalCode }}
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="countries"
                      >Country</label
                    >
                    <select
                      v-model="body.country"
                      class="form-control select-control-1 shadow-none"
                      :class="{ 'field-error': validationErrors.country }"
                      name="country"
                      id="countries"
                      @change="validateField('country')"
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
                    <div
                      v-if="validationErrors.country"
                      class="invalid-feedback d-block"
                    >
                      {{ validationErrors.country }}
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="province1"
                      >Province</label
                    >
                    <select
                      v-model="body.province"
                      class="form-control select-control-1 shadow-none"
                      :class="{ 'field-error': validationErrors.province }"
                      name="province"
                      id="province1"
                      @change="validateField('province')"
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
                    <div
                      v-if="validationErrors.province"
                      class="invalid-feedback d-block"
                    >
                      {{ validationErrors.province }}
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-md-12 text-end">
                <a
                  @click="$router.go(-1)"
                  class="btn-bordered-1 me-2 d-inline-block"
                  ><i class="fas fa-times me-1"></i> Cancel</a
                >
                <v-btn
                  class="btn-black-1 black d-inline-block rounded-lg white--text"
                  depressed
                  large
                  :loading="submitLoading"
                  @click="submit"
                  ><i class="fas fa-save me-1"></i> Save</v-btn
                >
              </div>
            </div>
          </div>
        </div>
        <div class="row gx-3 mt-auto mb-0">
          <div class="col-12">
            <page-footer />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapboxAccessToken } from "~/config";
import { orderProvinces, countriesList } from "~/utils/tyeps";
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Clients / Edit Client");
  },
  data() {
    return {
      countries: countriesList,
      proviances: [],
      body: {
        fullName: "",
        lastName: "",
        phone: "",
        address: "",
        city: "",
        postalCode: "",
        country: "",
        province: "",
      },
      loading: false,
      submitLoading: false,
      validationErrors: {
        fullName: "",
        lastName: "",
        phone: "",
        address: "",
        city: "",
        postalCode: "",
        country: "",
        province: "",
      },
    };
  },
  created() {
    this.getData();
  },
  computed: {
    isFormValid() {
      return Object.values(this.validationErrors).every(
        (error) => error === ""
      );
    },
  },
  watch: {
    "body.country"(newVal) {
      this.proviances = orderProvinces.filter(
        (province) => province.country_code === newVal
      );
      this.validateField("country");
    },
    "body.postalCode": {
      handler(newVal, oldVal) {
        if (newVal === oldVal) return;
        if (newVal && this.shouldFetchPostalCode(newVal)) {
          this.debouncedFetchPostalData(newVal);
        }
        this.validateField("postalCode");
      },
      immediate: false,
    },
  },
  methods: {
    validateField(field) {
      const value = this.body[field];

      switch (field) {
        case "fullName":
          if (!value || value.trim() === "") {
            this.validationErrors.fullName = "Full name is required";
          } else if (value.length < 2) {
            this.validationErrors.fullName =
              "Full name must be at least 2 characters";
          } else if (!/^[a-zA-Z\s\-']+$/.test(value)) {
            this.validationErrors.fullName =
              "Full name can only contain letters, spaces, hyphens, and apostrophes";
          } else {
            this.validationErrors.fullName = "";
          }
          break;

        case "lastName":
          if (!value || value.trim() === "") {
            this.validationErrors.lastName = "Last name is required";
          } else if (value.length < 2) {
            this.validationErrors.lastName =
              "Last name must be at least 2 characters";
          } else if (!/^[a-zA-Z\s\-']+$/.test(value)) {
            this.validationErrors.lastName =
              "Last name can only contain letters, spaces, hyphens, and apostrophes";
          } else {
            this.validationErrors.lastName = "";
          }
          break;

        case "phone":
          this.validatePhoneNumber();
          break;

        case "address":
          if (!value || value.trim() === "") {
            this.validationErrors.address = "Address is required";
          } else if (value.length < 5) {
            this.validationErrors.address = "Please enter a valid address";
          } else {
            this.validationErrors.address = "";
          }
          break;

        case "city":
          if (!value || value.trim() === "") {
            this.validationErrors.city = "City is required";
          } else if (value.length < 2) {
            this.validationErrors.city = "Please enter a valid city name";
          } else if (!/^[a-zA-Z\s\-']+$/.test(value)) {
            this.validationErrors.city =
              "City name can only contain letters, spaces, hyphens, and apostrophes";
          } else {
            this.validationErrors.city = "";
          }
          break;

        case "postalCode":
          if (!value || value.trim() === "") {
            this.validationErrors.postalCode = "Postal code is required";
          } else {
            // Basic postal code validation for different countries
            const country = this.body.country;
            let isValid = false;

            if (country === "CA") {
              // Canadian postal code: A1A 1A1 format
              isValid = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(value);
              if (!isValid) {
                this.validationErrors.postalCode =
                  "Please enter a valid Canadian postal code (e.g., A1A 1A1)";
              }
            } else if (country === "US") {
              // US ZIP code: 12345 or 12345-6789
              isValid = /^\d{5}(-\d{4})?$/.test(value);
              if (!isValid) {
                this.validationErrors.postalCode =
                  "Please enter a valid US ZIP code (e.g., 12345 or 12345-6789)";
              }
            } else {
              // Generic validation for other countries - at least 3 characters
              isValid = value.length >= 3;
              if (!isValid) {
                this.validationErrors.postalCode =
                  "Please enter a valid postal code";
              }
            }

            if (isValid) {
              this.validationErrors.postalCode = "";
            }
          }
          break;

        case "country":
          if (!value || value.trim() === "") {
            this.validationErrors.country = "Country is required";
          } else {
            this.validationErrors.country = "";
          }
          break;

        case "province":
          if (!value || value.trim() === "") {
            this.validationErrors.province = "Province is required";
          } else {
            this.validationErrors.province = "";
          }
          break;
      }
    },

    validateAllFields() {
      const fields = [
        "fullName",
        "lastName",
        "phone",
        "address",
        "city",
        "postalCode",
        "country",
        "province",
      ];
      fields.forEach((field) => this.validateField(field));
    },

    shouldFetchPostalCode(postalCode) {
      if (!postalCode) return false;
      if (/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(postalCode)) return true;
      if (/^\d{5}(-\d{4})?$/.test(postalCode)) return true;
      if (/^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/i.test(postalCode)) return true;
      return postalCode.length >= 3;
    },

    debouncedFetchPostalData: _.debounce(function (postalCode) {
      this.fetchPostalCodeData(postalCode);
    }, 500),

    async fetchPostalCodeData(postalCode) {
      if (!postalCode) return;
      this.isFetchingPostalData = true;

      try {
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

      const getComponent = (types) => {
        const component = context.find((comp) =>
          types.some((type) => comp.id.startsWith(type))
        );
        return component ? component.text : "";
      };

      this.body.city = getComponent(["place", "locality", "district"]);
      this.validateField("city");

      const countryName = getComponent(["country"]);
      if (countryName) {
        const country = this.countries.find(
          (c) => c.name.toLowerCase() === countryName.toLowerCase()
        );
        if (country) {
          this.body.country = country.code;
          this.validateField("country");

          this.proviances = orderProvinces.filter(
            (province) => province.country_code === country.code
          );
        }
      }

      if (this.body.country) {
        const provinceName = getComponent(["region"]);
        if (this.body.country === "CA") {
          const province = this.proviances.find(
            (p) => p.state_code === provinceName || p.name === provinceName
          );
          if (province) {
            this.body.province = province.state_code;
            this.validateField("province");
          }
        } else {
          const province = this.proviances.find(
            (p) => p.name === provinceName || p.state_code === provinceName
          );
          if (province) {
            this.body.province = province.state_code || province.name;
            this.validateField("province");
          }
        }
      }
    },

    afterUpdateT(e) {
      this.body.city = e.city;
      this.body.postalCode = e.postalCode;
      this.body.country = this.countries.find(
        (country) => country.name === e.country
      )?.code;

      if (this.proviances && this.proviances.length === 0) {
        this.proviances = orderProvinces.filter(
          (province) => province.country_code === this.body.country
        );
      }

      this.body.province = this.proviances.find((province) => {
        return (
          province.name === e.province || province.state_code === e.province
        );
      })?.state_code;

      // Validate the updated fields
      this.validateField("city");
      this.validateField("postalCode");
      this.validateField("country");
      this.validateField("province");
    },

    formatPhoneNumber(event) {
      let input = event.target.value.replace(/\D/g, "");
      let output = "";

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

      this.body.phone = output;
    },

    validatePhoneNumber() {
      const phone = this.body.phone.replace(/\D/g, ""); // Remove all non-digits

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
      this.validationErrors.phone = "";
    },
    submit() {
      // Reset validation errors
      this.validationErrors = {
        phone: false,
      };

      let hasErrors = false;

      // Validate phone number
      const phone = this.body.phone.replace(/\D/g, ""); // Remove all non-digits
      if (
        !this.body.phone ||
        this.body.phone.trim() === "" ||
        phone.length !== 10
      ) {
        this.validationErrors.phone = true;
        hasErrors = true;
      } else {
        // Check if it's a valid Canadian area code (starts with 2-9, not 0 or 1)
        const areaCode = phone.substring(0, 3);
        if (areaCode.startsWith("0") || areaCode.startsWith("1")) {
          this.validationErrors.phone = true;
          hasErrors = true;
        }
      }

      if (hasErrors) {
        return;
      }

      this.submitLoading = true;
      this.$axios({
        url: `/api/v1/customer/${this.$route.params.id}`,
        method: "patch",
        data: this.body,
      })
        .then((response) => {
          this.submitLoading = false;
          if (response.data.status) {
            this.$router.push("/clients/all-clients");
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.submitLoading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.$route.params.id}`,
        method: "get",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.body.fullName = response.data.data.fullName;
            this.body.lastName = response.data.data.lastName;
            this.body.phone = this.formatExistingPhone(
              response.data.data.phone
            );
            this.body.address = response.data.data.address;
            this.body.city = response.data.data.city;
            this.body.postalCode = response.data.data.postalCode;
            this.body.country = response.data.data.country;
            this.body.province = response.data.data.province;
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
    formatExistingPhone(phone) {
      if (!phone) return "";

      // Remove all non-digits
      const digits = phone.replace(/\D/g, "");

      // If it's already 10 digits, format it
      if (digits.length === 10) {
        return `(${digits.substring(0, 3)}) ${digits.substring(
          3,
          6
        )}-${digits.substring(6)}`;
      }

      // If it's not 10 digits, return as is (might be international or incomplete)
      return phone;
    },
  },
};
</script>

<style scoped>
.field-error {
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
}

.field-error:focus {
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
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
