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
                    <label class="fw-medium opacity-50 mb-1" for="">Full Name</label>
                    <input
                      v-model="body.fullName"
                      type="text"
                      class="form-control shadow-none"
                      placeholder="Enter full name"
                    />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                    <label class="fw-medium opacity-50 mb-1" for="">Phone Number</label>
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
                      <div v-if="validationErrors.phone" class="invalid-feedback d-block">
                        Please enter a valid Canadian phone number
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-md-12">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Home Address</label>
                    <auto-complete-google
                      id="address"
                      :defaultValue="body.address"
                      placeholder="Enter your Home address"
                      @update="
                        (e) => {
                          body.address = e;
                        }
                      "
                    />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">City</label>
                    <input
                      type="text"
                      v-model="body.city"
                      class="form-control shadow-none"
                      placeholder="Enter your city name"
                    />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Postal Code</label>
                    <auto-complete-google
                      id="postalCode"
                      :defaultValue="body.postalCode"
                      placeholder="Enter your zip code"
                      @update="
                        (e) => {
                          body.postalCode = e;
                        }
                      "
                    />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Country</label>
                    <select
                      v-model="body.country"
                      class="form-select shadow-none head-dr-dropdown"
                      id="discountry"
                    >
                      <option value="">Select Country</option>
                      <option value="AF">Afghanistan</option>
                      <option value="AL">Albania</option>
                      <option value="DZ">Algeria</option>
                      <option value="AS">American Samoa</option>
                      <option value="AD">Andorra</option>
                      <option value="AO">Angola</option>
                      <option value="AI">Anguilla</option>
                      <option value="AQ">Antarctica</option>
                      <option value="AG">Antigua and Barbuda</option>
                      <option value="AR">Argentina</option>
                      <option value="AM">Armenia</option>
                      <option value="AW">Aruba</option>
                      <option value="AU">Australia</option>
                      <option value="AT">Austria</option>
                      <option value="AZ">Azerbaijan</option>
                      <option value="BS">Bahamas</option>
                      <option value="BH">Bahrain</option>
                      <option value="BD">Bangladesh</option>
                      <option value="BB">Barbados</option>
                      <option value="BY">Belarus</option>
                      <option value="BE">Belgium</option>
                      <option value="BZ">Belize</option>
                      <option value="BJ">Benin</option>
                      <option value="BM">Bermuda</option>
                      <option value="BT">Bhutan</option>
                      <option value="BO">Bolivia</option>
                      <option value="BA">Bosnia and Herzegovina</option>
                      <option value="BW">Botswana</option>
                      <option value="BR">Brazil</option>
                      <option value="BN">Brunei</option>
                      <option value="BG">Bulgaria</option>
                      <option value="BF">Burkina Faso</option>
                      <option value="BI">Burundi</option>
                      <option value="CV">Cabo Verde</option>
                      <option value="KH">Cambodia</option>
                      <option value="CM">Cameroon</option>
                      <option value="CA">Canada</option>
                      <option value="KY">Cayman Islands</option>
                      <option value="CF">Central African Republic</option>
                      <option value="TD">Chad</option>
                      <option value="CL">Chile</option>
                      <option value="CN">China</option>
                      <option value="CO">Colombia</option>
                      <option value="KM">Comoros</option>
                      <option value="CG">Congo</option>
                      <option value="CR">Costa Rica</option>
                      <option value="HR">Croatia</option>
                      <option value="CU">Cuba</option>
                      <option value="CY">Cyprus</option>
                      <option value="CZ">Czechia</option>
                      <option value="DK">Denmark</option>
                      <option value="DJ">Djibouti</option>
                      <option value="DM">Dominica</option>
                      <option value="DO">Dominican Republic</option>
                      <option value="EC">Ecuador</option>
                      <option value="EG">Egypt</option>
                      <option value="SV">El Salvador</option>
                      <option value="GQ">Equatorial Guinea</option>
                      <option value="ER">Eritrea</option>
                      <option value="EE">Estonia</option>
                      <option value="SZ">Eswatini</option>
                      <option value="ET">Ethiopia</option>
                      <option value="FJ">Fiji</option>
                      <option value="FI">Finland</option>
                      <option value="FR">France</option>
                      <option value="GA">Gabon</option>
                      <option value="GM">Gambia</option>
                      <option value="GE">Georgia</option>
                      <option value="DE">Germany</option>
                      <option value="GH">Ghana</option>
                      <option value="GR">Greece</option>
                      <option value="GD">Grenada</option>
                      <option value="GT">Guatemala</option>
                      <option value="GN">Guinea</option>
                      <option value="GW">Guinea-Bissau</option>
                      <option value="GY">Guyana</option>
                      <option value="HT">Haiti</option>
                      <option value="HN">Honduras</option>
                      <option value="HU">Hungary</option>
                      <option value="IS">Iceland</option>
                      <option value="IN">India</option>
                      <option value="ID">Indonesia</option>
                      <option value="IR">Iran</option>
                      <option value="IQ">Iraq</option>
                      <option value="IE">Ireland</option>
                      <option value="IL">Israel</option>
                      <option value="IT">Italy</option>
                      <option value="JM">Jamaica</option>
                      <option value="JP">Japan</option>
                      <option value="JO">Jordan</option>
                      <option value="KZ">Kazakhstan</option>
                      <option value="KE">Kenya</option>
                      <option value="KI">Kiribati</option>
                      <option value="KP">Korea (North)</option>
                      <option value="KR">Korea (South)</option>
                      <option value="KW">Kuwait</option>
                      <option value="KG">Kyrgyzstan</option>
                      <option value="LA">Laos</option>
                      <option value="LV">Latvia</option>
                      <option value="LB">Lebanon</option>
                      <option value="LS">Lesotho</option>
                      <option value="LR">Liberia</option>
                      <option value="LY">Libya</option>
                      <option value="LI">Liechtenstein</option>
                      <option value="LT">Lithuania</option>
                      <option value="LU">Luxembourg</option>
                      <option value="MG">Madagascar</option>
                      <option value="MW">Malawi</option>
                      <option value="MY">Malaysia</option>
                      <option value="MV">Maldives</option>
                      <option value="ML">Mali</option>
                      <option value="MT">Malta</option>
                      <option value="MH">Marshall Islands</option>
                      <option value="MR">Mauritania</option>
                      <option value="MU">Mauritius</option>
                      <option value="MX">Mexico</option>
                      <option value="FM">Micronesia</option>
                      <option value="MD">Moldova</option>
                      <option value="MC">Monaco</option>
                      <option value="MN">Mongolia</option>
                      <option value="ME">Montenegro</option>
                      <option value="MA">Morocco</option>
                      <option value="MZ">Mozambique</option>
                      <option value="MM">Myanmar</option>
                      <option value="NA">Namibia</option>
                      <option value="NR">Nauru</option>
                      <option value="NP">Nepal</option>
                      <option value="NL">Netherlands</option>
                      <option value="NZ">New Zealand</option>
                      <option value="NI">Nicaragua</option>
                      <option value="NE">Niger</option>
                      <option value="NG">Nigeria</option>
                      <option value="MK">North Macedonia</option>
                      <option value="NO">Norway</option>
                      <option value="OM">Oman</option>
                      <option value="PK">Pakistan</option>
                      <option value="PW">Palau</option>
                      <option value="PS">Palestine</option>
                      <option value="PA">Panama</option>
                      <option value="PG">Papua New Guinea</option>
                      <option value="PY">Paraguay</option>
                      <option value="PE">Peru</option>
                      <option value="PH">Philippines</option>
                      <option value="PL">Poland</option>
                      <option value="PT">Portugal</option>
                      <option value="QA">Qatar</option>
                      <option value="RO">Romania</option>
                      <option value="RU">Russia</option>
                      <option value="RW">Rwanda</option>
                      <option value="WS">Samoa</option>
                      <option value="SM">San Marino</option>
                      <option value="ST">Sao Tome and Principe</option>
                      <option value="SA">Saudi Arabia</option>
                      <option value="SN">Senegal</option>
                      <option value="RS">Serbia</option>
                      <option value="SC">Seychelles</option>
                      <option value="SL">Sierra Leone</option>
                      <option value="SG">Singapore</option>
                      <option value="SK">Slovakia</option>
                      <option value="SI">Slovenia</option>
                      <option value="SB">Solomon Islands</option>
                      <option value="SO">Somalia</option>
                      <option value="ZA">South Africa</option>
                      <option value="ES">Spain</option>
                      <option value="LK">Sri Lanka</option>
                      <option value="SD">Sudan</option>
                      <option value="SR">Suriname</option>
                      <option value="SE">Sweden</option>
                      <option value="CH">Switzerland</option>
                      <option value="SY">Syria</option>
                      <option value="TW">Taiwan</option>
                      <option value="TJ">Tajikistan</option>
                      <option value="TZ">Tanzania</option>
                      <option value="TH">Thailand</option>
                      <option value="TL">Timor-Leste</option>
                      <option value="TG">Togo</option>
                      <option value="TO">Tonga</option>
                      <option value="TT">Trinidad and Tobago</option>
                      <option value="TN">Tunisia</option>
                      <option value="TR">Turkey</option>
                      <option value="TM">Turkmenistan</option>
                      <option value="TV">Tuvalu</option>
                      <option value="UG">Uganda</option>
                      <option value="UA">Ukraine</option>
                      <option value="AE">United Arab Emirates</option>
                      <option value="GB">United Kingdom</option>
                      <option value="US">United States</option>
                      <option value="UY">Uruguay</option>
                      <option value="UZ">Uzbekistan</option>
                      <option value="VU">Vanuatu</option>
                      <option value="VE">Venezuela</option>
                      <option value="VN">Vietnam</option>
                      <option value="YE">Yemen</option>
                      <option value="ZM">Zambia</option>
                      <option value="ZW">Zimbabwe</option>
                    </select>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Province</label>
                    <select
                      v-model="body.province"
                      class="form-select shadow-none head-dr-dropdown"
                      id="disprovince"
                    >
                      <option value="">Select Province</option>
                      <option value="AB">Alberta</option>
                      <option value="BC">British Columbia</option>
                      <option value="MB">Manitoba</option>
                      <option value="NB">New Brunswick</option>
                      <option value="NL">Newfoundland and Labrador</option>
                      <option value="NS">Nova Scotia</option>
                      <option value="NT">Northwest Territories</option>
                      <option value="NU">Nunavut</option>
                      <option value="ON">Ontario</option>
                      <option value="PE">Prince Edward Island</option>
                      <option value="QC">Quebec</option>
                      <option value="SK">Saskatchewan</option>
                      <option value="YT">Yukon</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="col-md-12 text-end">
                <a @click="$router.go(-1)" class="btn-bordered-1 me-2 d-inline-block"
                  ><i class="fas fa-times me-1"></i> Cancel</a
                >
                <v-btn
                  class="btn-blue-1 blue d-inline-block rounded-lg white--text"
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
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Clients / Edit Client");
  },
  data() {
    return {
      body: {
        fullName: "",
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
        phone: false,
      },
    };
  },
  created() {
    this.getData();
  },
  methods: {
    formatPhoneNumber(event) {
      let input = event.target.value.replace(/\D/g, ''); // Remove non-digits
      let output = '';

      // Limit to 10 digits for Canadian phone numbers
      if (input.length > 10) {
        input = input.substring(0, 10);
      }

      if (input.length > 0) {
        if (input.length <= 3) {
          output = '(' + input;
        } else if (input.length <= 6) {
          output = '(' + input.substring(0, 3) + ') ' + input.substring(3);
        } else {
          output = '(' + input.substring(0, 3) + ') ' + input.substring(3, 6) + '-' + input.substring(6);
        }
      }
      
      this.body.phone = output;
    },
    validatePhoneNumber() {
      const phone = this.body.phone.replace(/\D/g, ''); // Remove all non-digits
      
      // Canadian phone number validation: exactly 10 digits
      if (phone.length !== 10) {
        this.validationErrors.phone = true;
        return;
      }
      
      // Check if it's a valid Canadian area code (starts with 2-9, not 0 or 1)
      const areaCode = phone.substring(0, 3);
      if (areaCode.startsWith('0') || areaCode.startsWith('1')) {
        this.validationErrors.phone = true;
        return;
      }
      
      this.validationErrors.phone = false;
    },
    submit() {
      // Reset validation errors
      this.validationErrors = {
        phone: false,
      };

      let hasErrors = false;

      // Validate phone number
      const phone = this.body.phone.replace(/\D/g, ''); // Remove all non-digits
      if (!this.body.phone || this.body.phone.trim() === '' || phone.length !== 10) {
        this.validationErrors.phone = true;
        hasErrors = true;
      } else {
        // Check if it's a valid Canadian area code (starts with 2-9, not 0 or 1)
        const areaCode = phone.substring(0, 3);
        if (areaCode.startsWith('0') || areaCode.startsWith('1')) {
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
            this.body.phone = this.formatExistingPhone(response.data.data.phone);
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
      if (!phone) return '';
      
      // Remove all non-digits
      const digits = phone.replace(/\D/g, '');
      
      // If it's already 10 digits, format it
      if (digits.length === 10) {
        return `(${digits.substring(0, 3)}) ${digits.substring(3, 6)}-${digits.substring(6)}`;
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
