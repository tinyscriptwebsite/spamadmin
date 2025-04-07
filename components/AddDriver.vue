<template>
  <v-dialog v-model="dialog" fullscreen>
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="btn-blue-1 text-decoration-none d-table ms-auto w-100 text-center white--text"
        ><i class="fas fa-plus me-1"></i> Add Driver</a
      >
    </template>
    <v-card rounded="xl">
      <div class="pa-10">
        <div class="co-header mb-3 pb-3 border-bottom">
          <div class="row align-items-center">
            <div class="col-md-6">
              <p class="co-title-1">Add Driver</p>
            </div>
            <div class="col-md-6 text-end">
              <a class="btn-bordered-1 me-2 d-inline-block" @click="dialog = false"
                ><i class="fas fa-times me-1"></i> Close</a
              >
              <v-btn
                :loading="loading"
                large
                class="blue rounded-lg white--text"
                depressed
                @click="submit"
                ><i class="fas fa-save me-1"></i> Save</v-btn
              >
            </div>
          </div>
        </div>
        <p class="co-title-1 mb-3">Driver Details</p>
        <div class="row">
          <div class="col-md-6">
            <div class="form-group mb-3">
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
            <div class="form-group mb-3">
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
            <div class="form-group mb-3">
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
            <div class="form-group mb-3">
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
            <div class="form-group mb-3">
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
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for="">Home Address</label>
              <!-- <input
                v-model="body.address"
                type="text"
                class="form-control shadow-none"
                placeholder="Enter your address"
              /> -->
              <auto-complete-google
                id="address"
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
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for=""
                >Driver License Number</label
              >
              <input
                v-model="body.driverLicenseNumber"
                type="text"
                class="form-control shadow-none"
                placeholder="Enter your Driver License Number"
              />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group mb-3">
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
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for="">Postal Code</label>
              <!-- <input
                v-model="body.postalCode"
                type="text"
                class="form-control shadow-none"
                placeholder="Enter your zip code"
              /> -->
              <auto-complete-google
                id="postalCode"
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

        <p class="co-title-1 mb-3">Working Area</p>
        <div v-for="(item, index) in body.workingArea" :key="`working_area_${index}`">
          <working-area
            :mapKey="`map_working_area_${index}`"
            :showRemove="
              body.workingArea.length > 1 && body.workingArea.length == index + 1
            "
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
        </div>

        <a
          @click="body.workingArea.push('')"
          class="text-link-2 text-blue-1 border-0 my-3 d-table postal-area-adder-1"
          ><i class="fas fa-plus me-1"></i> Add more...</a
        >

        <v-divider />

        <!-- <p class="co-title-2 mt-4 mb-2">Personal Identification</p>
        <label class="fw-medium opacity-50 mb-1" for=""
          >Upload Driver License (Font and back side)</label
        >
        <div class="row mt-4 mb-3">
          <div class="col-md-6">
            <form action="/" class="dropzone dz-clickable h-100" id="dlfront">
              <div class="dz-default dz-message">
                <img
                  src="/images/upload.webp"
                  alt="Upload"
                  width="100"
                  height="100"
                  class="dl-upload-img-placeholder-1"
                />
                <p class="dlupload-text-1">Select your file or drag and drop it here</p>
                <p class="dlupload-text-2">Front side</p>
              </div>
            </form>
          </div>
          <div class="col-md-6">
            <form action="/" class="dropzone dz-clickable h-100" id="dlback">
              <div class="dz-default dz-message">
                <img
                  src="/images/upload.webp"
                  alt="Upload"
                  width="100"
                  height="100"
                  class="dl-upload-img-placeholder-1"
                />
                <p class="dlupload-text-1">Select your file or drag and drop it here</p>
                <p class="dlupload-text-2">Back side</p>
              </div>
            </form>
          </div>
        </div> -->

        <p class="co-title-1 mb-3">Work Schedule</p>
        <div class="row">
          <div class="col-md-12">
            <div class="form-group mb-3">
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
          <div v-if="sunday" class="col-md-6">
            <div class="form-group mb-3">
              <label class="fw-medium opacity-50 mb-1" for=""
                >Working Hours (Sunday) Start</label
              >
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
          <div v-if="sunday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="thursday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="thursday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="friday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="friday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="monday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="monday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="tuesday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="tuesday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="wednesday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="wednesday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="saturday" class="col-md-6">
            <div class="form-group mb-3">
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
          <div v-if="saturday" class="col-md-6">
            <div class="form-group mb-3">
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
      thursday: false,
      thursdayPayload: {
        dayOfWeek: 1,
        start: undefined,
        end: undefined,
      },
      friday: false,
      fridayPayload: {
        dayOfWeek: 1,
        start: undefined,
        end: undefined,
      },
      sunday: false,
      sundayPayload: {
        dayOfWeek: 1,
        start: undefined,
        end: undefined,
      },
      monday: false,
      mondayPayload: {
        dayOfWeek: 1,
        start: undefined,
        end: undefined,
      },
      tuesday: false,
      tuesdayPayload: {
        dayOfWeek: 1,
        start: undefined,
        end: undefined,
      },
      wednesday: false,
      wednesdayPayload: {
        dayOfWeek: 1,
        start: undefined,
        end: undefined,
      },
      saturday: false,
      saturdayPayload: {
        dayOfWeek: 1,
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
  methods: {
    convertTimeStringToNumber(timeString) {
      if (typeof timeString !== "string") {
        throw new Error("Input must be a string");
      }

      // حذف کردن دو نقطه از رشته و تبدیل به عدد
      const numericTime = parseInt(timeString.replace(":", ""), 10);

      return numericTime;
    },
    submit() {
      this.loading = true;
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
        url: `/api/v1/customer/driver`,
        method: "post",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            // location.reload(true);
            this.$emit('update');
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
