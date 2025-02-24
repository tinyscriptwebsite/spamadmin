<template>
  <v-dialog v-model="dialog" fullscreen>
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="btn-blue-1 text-decoration-none d-table ms-auto white--text"
        ><i class="fas fa-plus me-1"></i> Create Order</a
      >
    </template>
    <v-card class="pa-10" rounded="xl">
      <div class="pa-10">
        <div class="co-header mb-3 pb-3 border-bottom">
          <div class="row align-items-center">
            <div class="col-md-6">
              <p class="co-title-1">Add Order</p>
            </div>
            <div class="col-md-6 text-end">
              <a class="btn-bordered-1 me-2 d-inline-block" @click="dialog = false"
                ><i class="fas fa-times me-1"></i> Close</a
              >
              <v-btn
                class="btn-blue-1 blue white--text d-inline-block"
                @click="submit"
                :loading="loading"
                large
                :disabled="!clientId"
                depressed
                ><i class="fas fa-save me-1"></i> Save</v-btn
              >
            </div>
          </div>
        </div>
        <div class="d-flex align-center justify-space-between">
          <p class="co-title-2 mb-3">Client Details</p>
          <search-by-number @update="afterFindClient" />
        </div>

        <form action="" class="row g-3">
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Full Name</label>
              <input
                v-model="client.fullName"
                type="text"
                class="form-control shadow-none"
                placeholder="Enter Full Name"
              />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Phone Number</label>
              <div class="input-group ao-input-group">
                <input
                  v-model="client.phone"
                  type="text"
                  class="form-control shadow-none"
                  placeholder="Enter Phone Number"
                />
              </div>
            </div>
          </div>
          <div class="col-md-12">
            <div class="form-group">
              <label class="fw-semibold" for="">Home Address</label>
              <input
                type="text"
                v-model="client.address"
                class="form-control shadow-none"
                placeholder="Enter Home Address"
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
                v-model="client.postalCode"
                type="text"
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
            <div class="form-group">
              <label class="fw-semibold" for="">Province</label>
              <select
                v-model="client.province"
                class="form-control select-control-1 shadow-none"
                name="province"
                id="province1"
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
        </form>
        <!-- <p class="co-title-2 mt-4 mb-2">Packages</p>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="ado-package-item" for="checkmark1">
              <input type="checkbox" name="" id="checkmark1" class="ado-package-check" />
              <div class="ado-package-item-left"></div>
              <div class="ado-package-item-center">
                <p class="ado-package-price">$50</p>
              </div>
              <div class="ado-package-item-right">
                <a class="ado-package-btn-1 ado-package-btn-1-decrease"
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
                <a class="ado-package-btn-1 ado-package-btn-1-increase"
                  ><i class="fas fa-plus"></i
                ></a>
              </div>
            </label>
          </div>
          <div class="col-md-6">
            <label class="ado-package-item" for="checkmark2">
              <input type="checkbox" name="" id="checkmark2" class="ado-package-check" />
              <div class="ado-package-item-left"></div>
              <div class="ado-package-item-center">
                <p class="ado-package-price">$100</p>
              </div>
              <div class="ado-package-item-right">
                <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"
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
                <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"
                  ><i class="fas fa-plus"></i
                ></a>
              </div>
            </label>
          </div>
          <div class="col-md-6">
            <label class="ado-package-item" for="checkmark3">
              <input type="checkbox" name="" id="checkmark3" class="ado-package-check" />
              <div class="ado-package-item-left"></div>
              <div class="ado-package-item-center">
                <p class="ado-package-price">$300</p>
                <small class="fw-semibold mt-1 d-table"
                  >includes 3 x 0.90g + 1 x 0.40g or 8 x 0.40g</small
                >
              </div>
              <div class="ado-package-item-right">
                <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"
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
                <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"
                  ><i class="fas fa-plus"></i
                ></a>
              </div>
            </label>
          </div>
          <div class="col-md-6">
            <label class="ado-package-item" for="checkmark4">
              <input type="checkbox" name="" id="checkmark4" class="ado-package-check" />
              <div class="ado-package-item-left"></div>
              <div class="ado-package-item-center">
                <p class="ado-package-price">$500</p>
                <small class="fw-semibold mt-1 d-table">typically 7 x 0.90g</small>
              </div>
              <div class="ado-package-item-right">
                <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-decrease"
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
                <a href="javascript:" class="ado-package-btn-1 ado-package-btn-1-increase"
                  ><i class="fas fa-plus"></i
                ></a>
              </div>
            </label>
          </div>
        </div> -->
        <driver-suggest
          :key="driverSuggestKey"
          v-if="clientId"
          :postalCode="client.postalCode"
          @update="afterSelectDriver"
        />
        <div class="row align-items-center mt-4 mb-3">
          <div class="col-md-6"></div>
          <div class="col-md-6 text-end">
            <a class="btn-bordered-1 me-2 d-inline-block" @click="dialog = false"
              ><i class="fas fa-times me-1"></i> Close</a
            >
            <v-btn
              class="btn-blue-1 blue white--text d-inline-block"
              @click="submit"
              :loading="loading"
              :disabled="!clientId"
              large
              depressed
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
      driverSuggestKey: 1,
      client: {
        fullName: undefined,
        address: undefined,
        city: undefined,
        province: undefined,
        country: undefined,
        postalCode: undefined,
        phone: undefined,
      },
      driver: undefined,
      clientId: undefined,
    };
  },
  methods: {
    afterSelectDriver(event) {
      this.driver = event;
    },
    afterFindClient(event) {
      console.log(event);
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
    submit() {
      this.loading = true;
      const body = {
        client: this.clientId,
      };
      if (this.driver) body.driver = this.driver;
      this.$axios({
        url: `/api/v1/order`,
        method: "post",
        data: body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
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
