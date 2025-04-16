<template>
  <div>
    <loading-card v-if="loading" />
    <div v-else>
      <back-button />
      <div class="row">
        <div class="col-md-12 d-flex align-start justify-space-between">
          <div
            class="white rounded-xl d-flex align-start justify-center flex-column pa-4 h-100 w-100 mr-3"
          >
            <v-avatar size="128">
              <img
                v-if="avatar"
                :src="`http://api.spamadmin.cloud/files/${avatar}`"
                :alt="body?.fullName"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
              <img
                v-else
                src="/images/user-placeholder.webp"
                :alt="body?.fullname"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
            </v-avatar>
            <upload-avatar :id="$route.params.id" :avatar="avatar" />
            <v-subheader>Document Information</v-subheader>
            <v-card-title class="py-0 my-0">
              CreatedAt: {{ new Date(data?.createdAt).toLocaleDateString() }}
            </v-card-title>
            <v-card-title class="py-0 my-0"
              >UpdatedAt:
              {{ new Date(data?.updatedAt).toLocaleDateString() }}</v-card-title
            >
            <v-card-title class="py-0 my-0">Device: {{ data?.device }}</v-card-title>
            <v-subheader>Creator</v-subheader>
            <v-card-title class="py-0 my-0"
              >FullName : {{ data?.creator?.fullName }}</v-card-title
            >
            <v-divider />
            <v-card-subtitle class="my-0 py-0"
              >
              <v-icon small>mdi-clock-outline</v-icon>
              Last Update Of Document
              <span class="font-weight-bold">{{ $timeAgo.format(new Date(data.updatedAt)) }}</span> {{new Date(data?.updatedAt).toTimeString()}}</v-card-subtitle
            >
          </div>
          <driver-license
            :driver="$route.params.id"
            :currentFrontSide="driverLicenseFront"
            :currentBackSide="driverLicenseBack"
          />
        </div>

        <div class="col-md-12">
          <div class="co-header mb-3 pb-3 border-bottom">
            <div class="row align-items-center">
              <div class="col-md-6">
                <p class="co-title-1">Driver</p>
              </div>
              <div class="col-md-6 text-end">
                <a class="btn-bordered-1 me-2 d-inline-block" @click="$router.go(-1)">
                  Back</a
                >
                <v-btn
                  :loading="loadingButton"
                  large
                  class="blue rounded-lg white--text"
                  depressed
                  @click="submit"
                  ><i class="fas fa-save me-1"></i> Save</v-btn
                >
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Driver Name</label>
            <input
              required
              v-model="body.fullName"
              type="text"
              class="form-control shadow-none"
              placeholder="Enter full name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Date of Birth</label>
            <input
              required
              v-model="body.dob"
              type="text"
              class="form-control shadow-none"
              placeholder="DD/MM/YYYY"
              id="dob1"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Phone Number</label>
            <input
              v-model="body.phone"
              required
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your number"
              inputmode="numeric"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Email Address</label>
            <input
              type="email"
              required
              v-model="body.email"
              class="form-control shadow-none"
              placeholder="Enter your email address"
              inputmode="email"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Salary</label>
            <input
              type="number"
              v-model="body.salary"
              class="form-control shadow-none"
              placeholder="Enter Salary"
              inputmode="numeric"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Home Address</label>
            <!-- <input
                v-model="body.address"
                type="text"
                class="form-control shadow-none"
                placeholder="Enter your address"
              /> -->
            <auto-complete-google
              id="address"
              :defaultValue="body.address"
              placeholder="Enter your address"
              @update="
                (e) => {
                  body.address = e;
                }
              "
            />
          </div>
        </div>
        <div class="col-md-12">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Driver License Number</label>
            <input
              v-model="body.driverLicenseNumber"
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your Driver License Number"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">City</label>
            <input
              v-model="body.city"
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your city name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Postal Code</label>
            <!-- <input
                v-model="body.postalCode"
                type="text"
                class="form-control shadow-none"
                placeholder="Enter your zip code"
              /> -->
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
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Country</label>
            <select
              class="form-select shadow-none head-dr-dropdown"
              id="discountry"
              v-model="body.country"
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

      <p class="co-title-1 my-3">Working Area</p>
      <v-row>
        <v-col
          cols="12"
          sm="4"
          class="pa-1 ma-0"
          v-for="(item, index) in body.workingArea"
          :key="`working_area_${index}`"
        >
          <working-area
            :mapKey="`map_working_area_${index}`"
            :showRemove="
              body.workingArea.length > 1 && body.workingArea.length == index + 1
            "
            :initValue="item"
            @remove="
              (e) => {
                body.workingArea.pop();
              }
            "
            @update="
              (event) => {
                if (event) body.workingArea[index] = event;
              }
            "
          />
        </v-col>
      </v-row>

      <a
        @click="body.workingArea.push('')"
        class="text-link-2 text-blue-1 border-0 my-3 d-table postal-area-adder-1"
        ><i class="fas fa-plus me-1"></i> Add more...</a
      >

      <v-divider />

      <p class="co-title-1 mb-3">Work Schedule</p>
      <div class="row">
        <div class="col-md-12">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">Select Working Days</label>
            <div class="row g-3">
              <div class="col-md-4 flex-grow-1">
                <label class="swd-item" for="swdSunday">
                  <input
                    v-model="sunday"
                    type="checkbox"
                    name=""
                    id="swdSunday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Sunday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-4 flex-grow-1">
                <label class="swd-item" for="swdMonday">
                  <input
                    v-model="monday"
                    type="checkbox"
                    name=""
                    id="swdMonday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Monday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-4 flex-grow-1">
                <label class="swd-item" for="swdTuesday">
                  <input
                    v-model="tuesday"
                    type="checkbox"
                    name=""
                    id="swdTuesday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Tuesday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-4 flex-grow-1">
                <label class="swd-item" for="swdWednesday">
                  <input
                    v-model="wednesday"
                    type="checkbox"
                    name=""
                    id="swdWednesday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Wednesday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-4 flex-grow-1">
                <label class="swd-item" for="swdThursday">
                  <input
                    type="checkbox"
                    v-model="thursday"
                    name=""
                    id="swdThursday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Thursday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-4 flex-grow-1">
                <label class="swd-item" for="swdFriday">
                  <input
                    v-model="friday"
                    type="checkbox"
                    name=""
                    id="swdFriday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Friday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-6 flex-grow-1">
                <label class="swd-item" for="swdSaturday">
                  <input
                    v-model="saturday"
                    type="checkbox"
                    name=""
                    id="swdSaturday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Saturday</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>
        <div v-if="sunday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50">Working Hours (Sunday) Start</label>
            <v-menu
              ref="sundayMenuStart"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="sundayPayload.start"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="sundayPayload.start"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  hide-details
                  placeholder="Please select"
                  persistent-placeholder
                  readonly
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="sundayPayload.start"
                full-width
                format="24hr"
                @click:minute="$refs.sundayMenuStart.save(sundayPayload.start)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="sunday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <v-menu
              ref="sundayMenuEnd"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="sundayPayload.end"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="sundayPayload.end"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  readonly
                  placeholder="Please select"
                  persistent-placeholder
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="sundayPayload.end"
                full-width
                format="24hr"
                @click:minute="$refs.sundayMenuEnd.save(sundayPayload.end)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="thursday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Thursday) Start</label
            >
            <v-menu
              ref="thursdayMenuStart"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="thursdayPayload.start"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="thursdayPayload.start"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  placeholder="Please select"
                  persistent-placeholder
                  readonly
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="thursdayPayload.start"
                full-width
                format="24hr"
                @click:minute="$refs.thursdayMenuStart.save(thursdayPayload.start)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="thursday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <v-menu
              ref="thursdayMenuEnd"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="thursdayPayload.end"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="thursdayPayload.end"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  readonly
                  placeholder="Please select"
                  persistent-placeholder
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="thursdayPayload.end"
                full-width
                format="24hr"
                @click:minute="$refs.thursdayMenuEnd.save(thursdayPayload.end)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="friday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Friday) Start</label
            >
            <v-menu
              ref="fridayMenuStart"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="fridayPayload.start"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="fridayPayload.start"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  placeholder="Please select"
                  persistent-placeholder
                  readonly
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="fridayPayload.start"
                full-width
                format="24hr"
                @click:minute="$refs.fridayMenuStart.save(fridayPayload.start)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="friday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <v-menu
              ref="fridayMenuEnd"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="fridayPayload.end"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="fridayPayload.end"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  readonly
                  placeholder="Please select"
                  persistent-placeholder
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="fridayPayload.end"
                full-width
                format="24hr"
                @click:minute="$refs.fridayMenuEnd.save(fridayPayload.end)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="monday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Monday) Start</label
            >
            <v-menu
              ref="mondayMenuStart"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="mondayPayload.start"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="mondayPayload.start"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  placeholder="Please select"
                  persistent-placeholder
                  readonly
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="mondayPayload.start"
                full-width
                format="24hr"
                @click:minute="$refs.mondayMenuStart.save(mondayPayload.start)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="monday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <v-menu
              ref="mondayMenuEnd"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="mondayPayload.end"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="mondayPayload.end"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  readonly
                  placeholder="Please select"
                  persistent-placeholder
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="mondayPayload.end"
                full-width
                format="24hr"
                @click:minute="$refs.mondayMenuEnd.save(mondayPayload.end)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="tuesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Tuesday) Start</label
            >
            <v-menu
              ref="tuesdayMenuStart"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="tuesdayPayload.start"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="tuesdayPayload.start"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  placeholder="Please select"
                  persistent-placeholder
                  readonly
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="tuesdayPayload.start"
                full-width
                format="24hr"
                @click:minute="$refs.tuesdayMenuStart.save(tuesdayPayload.start)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="tuesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <v-menu
              ref="tuesdayMenuEnd"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="tuesdayPayload.end"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="tuesdayPayload.end"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  readonly
                  placeholder="Please select"
                  persistent-placeholder
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="tuesdayPayload.end"
                full-width
                format="24hr"
                @click:minute="$refs.tuesdayMenuEnd.save(tuesdayPayload.end)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="wednesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Wednesday) Start</label
            >
            <v-menu
              ref="wednesdayMenuStart"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="wednesdayPayload.start"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="wednesdayPayload.start"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  placeholder="Please select"
                  persistent-placeholder
                  readonly
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="wednesdayPayload.start"
                full-width
                format="24hr"
                @click:minute="$refs.wednesdayMenuStart.save(wednesdayPayload.start)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="wednesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <v-menu
              ref="wednesdayMenuEnd"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="wednesdayPayload.end"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="wednesdayPayload.end"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  readonly
                  placeholder="Please select"
                  persistent-placeholder
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="wednesdayPayload.end"
                full-width
                format="24hr"
                @click:minute="$refs.wednesdayMenuEnd.save(wednesdayPayload.end)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="saturday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Saturday) Start</label
            >
            <v-menu
              ref="saturdayMenuStart"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="saturdayPayload.start"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="saturdayPayload.start"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  placeholder="Please select"
                  persistent-placeholder
                  readonly
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="saturdayPayload.start"
                full-width
                format="24hr"
                @click:minute="$refs.saturdayMenuStart.save(saturdayPayload.start)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div v-if="saturday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <v-menu
              ref="saturdayMenuEnd"
              :close-on-content-click="false"
              :nudge-right="40"
              :return-value.sync="saturdayPayload.end"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  v-model="saturdayPayload.end"
                  label=""
                  outlined
                  class="rounded-lg mt-2"
                  dense
                  readonly
                  placeholder="Please select"
                  persistent-placeholder
                  v-bind="attrs"
                  v-on="on"
                ></v-text-field>
              </template>
              <v-time-picker
                v-model="saturdayPayload.end"
                full-width
                format="24hr"
                @click:minute="$refs.saturdayMenuEnd.save(saturdayPayload.end)"
              ></v-time-picker>
            </v-menu>
          </div>
        </div>
        <div class="col-md-12">
          <div class="co-header mb-3 pb-3">
            <div class="row align-items-center">
              <div class="col-md-12 text-end">
                <a class="btn-bordered-1 me-2 d-inline-block" @click="$router.go(-1)">
                  Back</a
                >
                <v-btn
                  :loading="loadingButton"
                  large
                  class="blue rounded-lg white--text"
                  depressed
                  @click="submit"
                  ><i class="fas fa-save me-1"></i> Save</v-btn
                >
              </div>
            </div>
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
    this.$store.commit("page/updateTitle", "Drivers / Edit");
  },
  data() {
    return {
      loading: false,
      loadingButton: false,
      avatar: null,
      data: null,
      driverLicenseFront: null,
      driverLicenseBack: null,
      thursday: false,
      thursdayPayload: {
        start: undefined,
        end: undefined,
      },
      friday: false,
      fridayPayload: {
        start: undefined,
        end: undefined,
      },
      sunday: false,
      sundayPayload: {
        start: undefined,
        end: undefined,
      },
      monday: false,
      mondayPayload: {
        start: undefined,
        end: undefined,
      },
      tuesday: false,
      tuesdayPayload: {
        start: undefined,
        end: undefined,
      },
      wednesday: false,
      wednesdayPayload: {
        start: undefined,
        end: undefined,
      },
      saturday: false,
      saturdayPayload: {
        start: undefined,
        end: undefined,
      },
      body: {
        fullName: "",
        address: "",
        city: "",
        province: "",
        country: "",
        postalCode: "",
        phone: "",
        email: "",
        salary: undefined,
        dob: undefined,
        driverLicenseNumber: "",
        workingArea: [""],
        workingSchedule: [],
      },
    };
  },
  created() {
    this.getData();
  },
  methods: {
    convertTimeStringToNumber(timeString) {
      if (typeof timeString !== "string") {
        throw new Error("Input must be a string");
      }
      const numericTime = parseInt(timeString.replace(":", ""), 10);
      return numericTime;
    },
    convertNumberToTimeString(numericTime) {
      if (typeof numericTime !== "number" || numericTime < 0 || numericTime > 2359) {
        throw new Error("Input must be a valid numeric time");
      }

      let timeString = numericTime.toString().padStart(4, "0"); // تبدیل به رشته 4 رقمی
      let hours = timeString.slice(0, 2);
      let minutes = timeString.slice(2, 4);

      return `${hours}:${minutes}`;
    },
    submit() {
      this.loadingButton = true;
      this.body.workingSchedule = [];
      if (this.sunday)
        this.body.workingSchedule.push({
          dayOfWeek: 0,
          start: this.convertTimeStringToNumber(this.sundayPayload.start),
          end: this.convertTimeStringToNumber(this.sundayPayload.end),
        });
      if (this.monday)
        this.body.workingSchedule.push({
          dayOfWeek: 1,
          start: this.convertTimeStringToNumber(this.mondayPayload.start),
          end: this.convertTimeStringToNumber(this.mondayPayload.end),
        });
      if (this.tuesday)
        this.body.workingSchedule.push({
          dayOfWeek: 2,
          start: this.convertTimeStringToNumber(this.tuesdayPayload.start),
          end: this.convertTimeStringToNumber(this.tuesdayPayload.end),
        });
      if (this.wednesday)
        this.body.workingSchedule.push({
          dayOfWeek: 3,
          start: this.convertTimeStringToNumber(this.wednesdayPayload.start),
          end: this.convertTimeStringToNumber(this.wednesdayPayload.end),
        });
      if (this.thursday)
        this.body.workingSchedule.push({
          dayOfWeek: 4,
          start: this.convertTimeStringToNumber(this.thursdayPayload.start),
          end: this.convertTimeStringToNumber(this.thursdayPayload.end),
        });
      if (this.friday)
        this.body.workingSchedule.push({
          dayOfWeek: 5,
          start: this.convertTimeStringToNumber(this.fridayPayload.start),
          end: this.convertTimeStringToNumber(this.fridayPayload.end),
        });
      if (this.saturday)
        this.body.workingSchedule.push({
          dayOfWeek: 6,
          start: this.convertTimeStringToNumber(this.saturdayPayload.start),
          end: this.convertTimeStringToNumber(this.saturdayPayload.end),
        });
      this.$axios({
        url: `/api/v1/customer/${this.$route.params.id}`,
        method: "patch",
        data: this.body,
      })
        .then((response) => {
          this.loadingButton = false;
          if (response.data.status) {
            this.$root.Notification.success("Driver has been updated");
            this.$router.go(-1);
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loadingButton = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.$route.params.id}`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.data = response.data.data;
            this.body.fullName = response.data.data.fullName;
            this.body.address = response.data.data.address;
            this.body.city = response.data.data.city;
            this.body.province = response.data.data.province;
            this.body.country = response.data.data.country;
            this.body.postalCode = response.data.data.postalCode;
            this.body.phone = response.data.data.phone;
            this.body.email = response.data.data.email;
            this.body.salary = response.data.data.salary;
            this.body.dob = response.data.data.dob?.split("T")[0];
            this.body.driverLicenseNumber = response.data.data.driverLicenseNumber;
            this.body.workingArea = response.data.data.workingArea;

            this.avatar = response.data.data.avatar;
            this.driverLicenseFront = response.data.data.driverLicenseFront;
            this.driverLicenseBack = response.data.data.driverLicenseBack;

            response.data.data.workingSchedule.map((ws) => {
              if (ws.dayOfWeek === 0) {
                this.sunday = true;
                this.sundayPayload = {
                  start: this.convertNumberToTimeString(ws.start),
                  end: this.convertNumberToTimeString(ws.end),
                };
              }
              if (ws.dayOfWeek === 1) {
                this.monday = true;
                this.mondayPayload = {
                  start: this.convertNumberToTimeString(ws.start),
                  end: this.convertNumberToTimeString(ws.end),
                };
              }
              if (ws.dayOfWeek === 2) {
                this.tuesday = true;
                this.tuesdayPayload = {
                  start: this.convertNumberToTimeString(ws.start),
                  end: this.convertNumberToTimeString(ws.end),
                };
              }
              if (ws.dayOfWeek === 3) {
                this.wednesday = true;
                this.wednesdayPayload = {
                  start: this.convertNumberToTimeString(ws.start),
                  end: this.convertNumberToTimeString(ws.end),
                };
              }
              if (ws.dayOfWeek === 4) {
                this.thursday = true;
                this.thursdayPayload = {
                  start: this.convertNumberToTimeString(ws.start),
                  end: this.convertNumberToTimeString(ws.end),
                };
              }
              if (ws.dayOfWeek === 5) {
                this.friday = true;
                this.fridayPayload = {
                  start: this.convertNumberToTimeString(ws.start),
                  end: this.convertNumberToTimeString(ws.end),
                };
              }
              if (ws.dayOfWeek === 6) {
                this.saturday = true;
                this.saturdayPayload = {
                  start: this.convertNumberToTimeString(ws.start),
                  end: this.convertNumberToTimeString(ws.end),
                };
              }
            });
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.$router.go(-1);
        });
    },
  },
};
</script>
