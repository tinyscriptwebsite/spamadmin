<template>
  <div class="crm-page-area d-flex flex-column">
    <div class="row gx-3">
      <div class="col-12 mb-3">
        <div class="card rounded-4 p-3 h-100">
          <!-- <div class="profile-dp-updater">
            <input type="file" class="profile-dp-input" />
            <div class="profile-dp">
              <img
                src="images/dp-2.webp"
                alt="Username"
                width="200"
                height="200"
                class="object-fit-cover w-100 h-100"
              />
            </div>
            <img
              src="images/camera-icon-1.png"
              alt="Camera"
              width="30"
              height="30"
              class="profile-dp-cam-icon"
            />
          </div> -->
          <div class="row">
            <div class="col-md-6">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for="">Name</label>
                <input
                  disabled
                  type="text"
                  :value="$auth.user.data.fullName"
                  class="form-control shadow-none"
                  placeholder="Enter First name"
                />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for="">Name</label>
                <input
                  disabled
                  type="text"
                  :value="$auth.user.data.lastName"
                  class="form-control shadow-none"
                  placeholder="Enter Last name"
                />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for=""
                  >Phone Number</label
                >
                <input
                  type="text"
                  disabled
                  class="form-control shadow-none"
                  placeholder="Enter your number"
                  inputmode="numeric"
                />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for=""
                  >Email Address</label
                >
                <input
                  type="email"
                  disabled
                  class="form-control shadow-none"
                  placeholder="Enter your email address"
                  inputmode="email"
                />
              </div>
            </div>
            <!-- <div class="col-md-12">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for=""
                  >Home Address</label
                >
                <textarea
                  rows="4"
                  class="form-control shadow-none"
                  placeholder="Enter your Home address"
                ></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for="">City</label>
                <input
                  type="text"
                  class="form-control shadow-none"
                  placeholder="Enter your city name"
                />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for=""
                  >Postal Code</label
                >
                <input
                  type="text"
                  class="form-control shadow-none"
                  placeholder="Enter your zip code"
                />
              </div>
            </div> -->
            <!-- <div class="col-md-6">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for="">Country</label>
                <select
                  class="form-select shadow-none head-dr-dropdown select2-hidden-accessible"
                  id="discountry"
                  data-select2-id="select2-data-discountry"
                  tabindex="-1"
                  aria-hidden="true"
                >
                  <option value="" data-select2-id="select2-data-2-1oux">
                    Select Country
                  </option>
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
                  <option value="ZW">Zimbabwe</option></select
                ><span
                  class="select2 select2-container select2-container--default"
                  dir="ltr"
                  data-select2-id="select2-data-1-5nqs"
                  style="width: 657.637px"
                  ><span class="selection"
                    ><span
                      class="select2-selection select2-selection--single"
                      role="combobox"
                      aria-haspopup="true"
                      aria-expanded="false"
                      tabindex="0"
                      aria-disabled="false"
                      aria-labelledby="select2-discountry-container"
                      aria-controls="select2-discountry-container"
                      ><span
                        class="select2-selection__rendered"
                        id="select2-discountry-container"
                        role="textbox"
                        aria-readonly="true"
                        title="Select Country"
                        >Select Country</span
                      ><span class="select2-selection__arrow" role="presentation"
                        ><b role="presentation"></b></span></span></span
                  ><span class="dropdown-wrapper" aria-hidden="true"></span
                ></span>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group mb-3">
                <label class="fw-medium opacity-50 mb-1" for="">Province</label>
                <select
                  class="form-select shadow-none head-dr-dropdown select2-hidden-accessible"
                  id="disprovince"
                  data-select2-id="select2-data-disprovince"
                  tabindex="-1"
                  aria-hidden="true"
                >
                  <option value="" data-select2-id="select2-data-4-xork">
                    Select Province
                  </option>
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
                  <option value="YT">Yukon</option></select
                ><span
                  class="select2 select2-container select2-container--default"
                  dir="ltr"
                  data-select2-id="select2-data-3-epos"
                  style="width: 657.637px"
                  ><span class="selection"
                    ><span
                      class="select2-selection select2-selection--single"
                      role="combobox"
                      aria-haspopup="true"
                      aria-expanded="false"
                      tabindex="0"
                      aria-disabled="false"
                      aria-labelledby="select2-disprovince-container"
                      aria-controls="select2-disprovince-container"
                      ><span
                        class="select2-selection__rendered"
                        id="select2-disprovince-container"
                        role="textbox"
                        aria-readonly="true"
                        title="Select Province"
                        >Select Province</span
                      ><span class="select2-selection__arrow" role="presentation"
                        ><b role="presentation"></b></span></span></span
                  ><span class="dropdown-wrapper" aria-hidden="true"></span
                ></span>
              </div>
            </div> -->
          </div>
          <!-- <div class="col-md-12 text-end">
            <a href="index.php" class="dis-add-closer btn-bordered-1 me-2 d-inline-block"
              ><i class="fas fa-times me-1"></i> Cancel</a
            >
            <a href="javascript:" class="dis-add-closer btn-blue-1 d-inline-block"
              ><i class="fas fa-save me-1"></i> Save</a
            >
          </div> -->
        </div>
      </div>
    </div>
    <div class="row gx-3 mt-auto mb-0">
      <div class="col-12">
        <p class="text-center mt-3 line-height-1">
          <small>Copyright @ 2025 SpamFolder</small>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Profile");
  },
};
</script>

<style></style>
