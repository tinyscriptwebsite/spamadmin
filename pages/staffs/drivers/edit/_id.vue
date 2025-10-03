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
            <v-card-title class="py-0 my-0"
              >Device: {{ data?.device }}</v-card-title
            >
            <v-subheader>Creator</v-subheader>
            <v-card-title class="py-0 my-0"
              >FullName : {{ data?.creator?.fullName }}</v-card-title
            >
            <v-divider />
            <v-card-subtitle class="my-0 py-0">
              <v-icon small>mdi-clock-outline</v-icon>
              Last Update Of Document
              <span class="font-weight-bold">{{
                $timeAgo.format(new Date(data.updatedAt))
              }}</span>
              {{ new Date(data?.updatedAt).toTimeString() }}</v-card-subtitle
            >
          </div>
        </div>

        <div class="col-md-12">
          <div class="co-header mb-3 pb-3 border-bottom">
            <div class="row align-items-center">
              <div class="col-md-6">
                <p class="co-title-1">Driver</p>
              </div>
              <div class="col-md-6 text-end">
                <a
                  class="btn-bordered-1 me-2 d-inline-block"
                  @click="$router.go(-1)"
                >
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
            <label class="fw-medium opacity-50 mb-1" for="fullName"
              >Driver Name</label
            >
            <input
              required
              v-model="body.fullName"
              type="text"
              id="fullName"
              name="fullName"
              class="form-control shadow-none"
              placeholder="Enter full name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="phone"
              >Phone Number</label
            >
            <input
              v-model="body.phone"
              required
              type="text"
              id="phone"
              name="phone"
              class="form-control shadow-none"
              placeholder="Enter your number"
              inputmode="numeric"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="email"
              >Email Address</label
            >
            <input
              type="email"
              required
              v-model="body.email"
              id="email"
              name="email"
              class="form-control shadow-none"
              placeholder="Enter your email address"
              inputmode="email"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="salary">Salary</label>
            <input
              type="number"
              v-model="body.salary"
              id="salary"
              name="salary"
              class="form-control shadow-none"
              placeholder="Enter Salary"
              inputmode="numeric"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="address"
              >Home Address</label
            >
            <auto-complete-google
              id="address"
              placeholder="Enter your address"
              :defaultValue="body.address"
              @update="
                (e) => {
                  body.address = e;
                }
              "
              @updateT="afterUpdateT"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="city">City</label>
            <input
              v-model="body.city"
              type="text"
              id="city"
              name="city"
              class="form-control shadow-none"
              placeholder="Enter your city name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="postalCode"
              >Postal Code</label
            >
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
            <label class="fw-medium opacity-50 mb-1" for="countries"
              >Country</label
            >
            <select
              v-model="body.country"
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
            <label class="fw-medium opacity-50 mb-1" for="province1"
              >Province</label
            >
            <select
              v-model="body.province"
              class="form-control select-control-1 shadow-none"
              name="province"
              id="province1"
            >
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
              body.workingArea.length > 1 &&
              body.workingArea.length == index + 1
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
            <label class="fw-medium opacity-50 mb-1" for="working-days"
              >Select Working Days</label
            >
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
            <label class="fw-medium opacity-50" for="sunday-start"
              >Working Hours (Sunday) Start ({{ timezoneAbbr}})</label
            >
            <input
              v-model="sundayPayload.start"
              type="time"
              id="sunday-start"
              name="sunday-start"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(sundayPayload.start, 'Sunday', 'start')"
            />
          </div>
        </div>
        <div v-if="sunday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="sunday-end"
              >End</label
            >
            <input
              v-model="sundayPayload.end"
              type="time"
              id="sunday-end"
              name="sunday-end"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(sundayPayload.end, 'Sunday', 'end')"
            />
          </div>
        </div>
        <div v-if="thursday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="thursday-start"
              >Working Hours (Thursday) Start ({{ timezoneAbbr}})</label
            >
            <input
              v-model="thursdayPayload.start"
              type="time"
              id="thursday-start"
              name="thursday-start"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(thursdayPayload.start, 'Thursday', 'start')"
            />
          </div>
        </div>
        <div v-if="thursday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="thursday-end"
              >End</label
            >
            <input
              v-model="thursdayPayload.end"
              type="time"
              id="thursday-end"
              name="thursday-end"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(thursdayPayload.end, 'Thursday', 'end')"
            />
          </div>
        </div>
        <div v-if="friday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="friday-start"
              >Working Hours (Friday) Start ({{ timezoneAbbr}})</label
            >
            <input
              v-model="fridayPayload.start"
              type="time"
              id="friday-start"
              name="friday-start"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(fridayPayload.start, 'Friday', 'start')"
            />
          </div>
        </div>
        <div v-if="friday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="friday-end"
              >End</label
            >
            <input
              v-model="fridayPayload.end"
              type="time"
              id="friday-end"
              name="friday-end"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(fridayPayload.end, 'Friday', 'end')"
            />
          </div>
        </div>
        <div v-if="monday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="monday-start"
              >Working Hours (Monday) Start ({{ timezoneAbbr}})</label
            >
            <input
              v-model="mondayPayload.start"
              type="time"
              id="monday-start"
              name="monday-start"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(mondayPayload.start, 'Monday', 'start')"
            />
          </div>
        </div>
        <div v-if="monday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="monday-end"
              >End</label
            >
            <input
              v-model="mondayPayload.end"
              type="time"
              id="monday-end"
              name="monday-end"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(mondayPayload.end, 'Monday', 'end')"
            />
          </div>
        </div>
        <div v-if="tuesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="tuesday-start"
              >Working Hours (Tuesday) Start ({{ timezoneAbbr}})</label
            >
            <input
              v-model="tuesdayPayload.start"
              type="time"
              id="tuesday-start"
              name="tuesday-start"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(tuesdayPayload.start, 'Tuesday', 'start')"
            />
          </div>
        </div>
        <div v-if="tuesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="tuesday-end"
              >End</label
            >
            <input
              v-model="tuesdayPayload.end"
              type="time"
              id="tuesday-end"
              name="tuesday-end"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(tuesdayPayload.end, 'Tuesday', 'end')"
            />
          </div>
        </div>
        <div v-if="wednesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="wednesday-start"
              >Working Hours (Wednesday) Start ({{ timezoneAbbr}})</label
            >
            <input
              v-model="wednesdayPayload.start"
              type="time"
              id="wednesday-start"
              name="wednesday-start"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="
                validateTime(wednesdayPayload.start, 'Wednesday', 'start')
              "
            />
          </div>
        </div>
        <div v-if="wednesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="wednesday-end"
              >End</label
            >
            <input
              v-model="wednesdayPayload.end"
              type="time"
              id="wednesday-end"
              name="wednesday-end"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(wednesdayPayload.end, 'Wednesday', 'end')"
            />
          </div>
        </div>
        <div v-if="saturday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="saturday-start"
              >Working Hours (Saturday) Start ({{ timezoneAbbr}})</label
            >
            <input
              v-model="saturdayPayload.start"
              type="time"
              id="saturday-start"
              name="saturday-start"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(saturdayPayload.start, 'Saturday', 'start')"
            />
          </div>
        </div>
        <div v-if="saturday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="saturday-end"
              >End</label
            >
            <input
              v-model="saturdayPayload.end"
              type="time"
              id="saturday-end"
              name="saturday-end"
              class="form-control mt-2"
              placeholder="Select time"
              step="60"
              min="00:00"
              max="23:59"
              required
              @input="validateTime(saturdayPayload.end, 'Saturday', 'end')"
            />
          </div>
        </div>
        <div class="col-md-12">
          <div class="co-header mb-3 pb-3">
            <div class="row align-items-center">
              <div class="col-md-12 text-end">
                <a
                  class="btn-bordered-1 me-2 d-inline-block"
                  @click="$router.go(-1)"
                >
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
import _ from "lodash";
import { countriesList, orderProvinces } from "~/utils/tyeps";
import { mapboxAccessToken } from "~/config";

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
      timezoneAbbr: "",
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
        workingArea: [""],
        workingSchedule: [],
      },
      isFetchingPostalData: false,
      postalCodeDebounce: null, // Add this line
      timeValidationErrors: {}, // Add validation errors tracking
      proviances: [],
      countries: [],
    };
  },
  created() {
    this.getData();
    this.countries = countriesList;
  },
  mounted() {
    const now = new Date();
    // This gives full string with abbreviation (like "3:02 AM EDT")
    const formatter = new Intl.DateTimeFormat([], {
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    });
    const parts = formatter.formatToParts(now);

    // Extract the abbreviation part only
    this.timezoneAbbr =
      parts.find((p) => p.type === "timeZoneName")?.value || "";
  },
  watch: {
    "body.country"(newVal) {
      this.proviances = orderProvinces.filter(
        (province) => province.country_code === newVal
      );
    },
    "body.postalCode": {
      handler(newVal, oldVal) {
        if (newVal === oldVal) return;
        // Only trigger if:
        // 1. Not a collection order
        // 2. Postal code has changed
        // 3. Postal code meets minimum length for the country
        if (newVal && this.shouldFetchPostalCode(newVal)) {
          this.debouncedFetchPostalData(newVal);
        }
      },
      immediate: false,
    },
    // Watch for time changes to trigger validation
    "sundayPayload.start"() {
      this.validateTime(this.sundayPayload.start, "Sunday", "start");
    },
    "sundayPayload.end"() {
      this.validateTime(this.sundayPayload.end, "Sunday", "end");
    },
    "mondayPayload.start"() {
      this.validateTime(this.mondayPayload.start, "Monday", "start");
    },
    "mondayPayload.end"() {
      this.validateTime(this.mondayPayload.end, "Monday", "end");
    },
    "tuesdayPayload.start"() {
      this.validateTime(this.tuesdayPayload.start, "Tuesday", "start");
    },
    "tuesdayPayload.end"() {
      this.validateTime(this.tuesdayPayload.end, "Tuesday", "end");
    },
    "wednesdayPayload.start"() {
      this.validateTime(this.wednesdayPayload.start, "Wednesday", "start");
    },
    "wednesdayPayload.end"() {
      this.validateTime(this.wednesdayPayload.end, "Wednesday", "end");
    },
    "thursdayPayload.start"() {
      this.validateTime(this.thursdayPayload.start, "Thursday", "start");
    },
    "thursdayPayload.end"() {
      this.validateTime(this.thursdayPayload.end, "Thursday", "end");
    },
    "fridayPayload.start"() {
      this.validateTime(this.fridayPayload.start, "Friday", "start");
    },
    "fridayPayload.end"() {
      this.validateTime(this.fridayPayload.end, "Friday", "end");
    },
    "saturdayPayload.start"() {
      this.validateTime(this.saturdayPayload.start, "Saturday", "start");
    },
    "saturdayPayload.end"() {
      this.validateTime(this.saturdayPayload.end, "Saturday", "end");
    },
  },
  methods: {
    debouncedFetchPostalData: _.debounce(function (postalCode) {
      this.fetchPostalCodeData(postalCode);
    }, 500),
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
      this.body.city = getComponent(["place", "locality", "district"]);

      // Set postal code - try multiple approaches
      let postalCode = getComponent(["postcode"]);

      // If not found in context, try to extract from the feature's text or place_name
      if (!postalCode) {
        // Check if the feature itself is a postcode
        if (feature.place_type && feature.place_type.includes("postcode")) {
          postalCode = feature.text || feature.place_name;
        }
        // Try to extract postal code from place_name using regex
        else if (feature.place_name) {
          // Common postal code patterns
          const postalCodeRegex =
            /[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d|\d{5}(-\d{4})?|[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}/i;
          const match = feature.place_name.match(postalCodeRegex);
          if (match) {
            postalCode = match[0];
          }
        }
      }

      this.body.postalCode = postalCode;

      // Set country
      const countryName = getComponent(["country"]);
      if (countryName) {
        const country = this.countries.find(
          (c) => c.name.toLowerCase() === countryName.toLowerCase()
        );
        if (country) {
          this.body.country = country.code;

          // Update provinces list for the selected country
          this.proviances = orderProvinces.filter(
            (province) => province.country_code === country.code
          );
        }
      }

      // Set province/state based on country
      if (this.body.country) {
        const provinceName = getComponent(["region"]);

        if (this.body.country === "CA") {
          // For Canada, find by state code (e.g., "ON")
          const province = this.proviances.find(
            (p) => p.state_code === provinceName || p.name === provinceName
          );
          if (province) this.body.province = province.state_code;
        } else {
          // For other countries, use the name
          const province = this.proviances.find(
            (p) => p.name === provinceName || p.state_code === provinceName
          );
          if (province)
            this.body.province = province.state_code || province.name;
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
      this.body.city = getComponent([
        "locality",
        "sublocality",
        "administrative_area_level_2",
        "postal_town",
      ]);

      // Set postal code (in case the API corrected it)
      this.body.postalCode = getComponent(["postal_code"]);

      // Set country
      const countryName = getComponent(["country"]);
      if (countryName) {
        const country = this.countries.find(
          (c) => c.name.toLowerCase() === countryName.toLowerCase()
        );
        if (country) {
          this.body.country = country.code;

          // Update provinces list for the selected country
          this.proviances = orderProvinces.filter(
            (province) => province.country_code === country.code
          );
        }
      }

      // Set province/state based on country
      if (this.body.country) {
        const provinceName = getComponent([
          "administrative_area_level_1",
          "administrative_area_level_2",
        ]);

        if (this.body.country === "CA") {
          // For Canada, find by state code (e.g., "ON")
          const province = this.proviances.find(
            (p) => p.state_code === provinceName || p.name === provinceName
          );
          if (province) this.body.province = province.state_code;
        } else {
          // For other countries, use the name
          const province = this.proviances.find(
            (p) => p.name === provinceName || p.state_code === provinceName
          );
          if (province)
            this.body.province = province.state_code || province.name;
        }
      }
    },
    convertTimeStringToNumber(timeString) {
      if (typeof timeString !== "string") {
        throw new Error("Input must be a string");
      }

      // Convert local time to UTC
      const utcTimeString = this.convertLocalTimeToUTC(timeString);
      const numericTime = parseInt(utcTimeString.replace(":", ""), 10);
      return numericTime;
    },

    convertLocalTimeToUTC(timeString) {
      if (!timeString) return timeString;

      // Create a date object for today with the local time
      const today = new Date();
      const [hours, minutes] = timeString.split(":").map(Number);

      // Set the local time
      today.setHours(hours, minutes, 0, 0);

      // Convert to UTC
      const utcHours = today.getUTCHours();
      const utcMinutes = today.getUTCMinutes();

      // Format as HH:MM
      return `${utcHours.toString().padStart(2, "0")}:${utcMinutes
        .toString()
        .padStart(2, "0")}`;
    },
    convertNumberToTimeString(numericTime) {
      if (
        typeof numericTime !== "number" ||
        numericTime < 0 ||
        numericTime > 2359
      ) {
        throw new Error("Input must be a valid numeric time");
      }

      let timeString = numericTime.toString().padStart(4, "0"); // تبدیل به رشته 4 رقمی
      let hours = timeString.slice(0, 2);
      let minutes = timeString.slice(2, 4);

      return `${hours}:${minutes}`;
    },
    convertUTCToLocalTime(numericTime) {
      if (
        typeof numericTime !== "number" ||
        numericTime < 0 ||
        numericTime > 2359
      ) {
        throw new Error("Input must be a valid numeric time");
      }

      // Convert numeric time to UTC Date object
      let timeString = numericTime.toString().padStart(4, "0");
      let utcHours = parseInt(timeString.slice(0, 2));
      let utcMinutes = parseInt(timeString.slice(2, 4));

      // Create a UTC date object for today
      const utcDate = new Date();
      utcDate.setUTCHours(utcHours, utcMinutes, 0, 0);

      // Convert to local time
      const localDate = new Date(utcDate);
      const localHours = localDate.getHours();
      const localMinutes = localDate.getMinutes();

      // Format as HH:MM
      return `${localHours.toString().padStart(2, "0")}:${localMinutes
        .toString()
        .padStart(2, "0")}`;
    },
    afterUpdateT(e) {
      this.body.city = e.city;
      this.body.postalCode = e.name;
    },

    // Time validation method
    validateTime(timeString, dayName, field) {
      if (!timeString) return true;

      const [hours, minutes] = timeString.split(":").map(Number);

      // Check if time format is valid (hours: 0-23, minutes: 0-59)
      if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
        const errorKey = `${dayName}_${field}`;
        this.$set(this.timeValidationErrors, errorKey, true);
        this.$root.Notification.error(
          `${dayName} ${field} time format is invalid (must be 00:00 to 23:59)`
        );
        return false;
      }

      // For end time, check if it's less than start time (cross-midnight not allowed)
      if (field === "end") {
        const startTime = this.getTimeInMinutes(dayName, "start");
        const endTime = hours * 60 + minutes;

        if (endTime <= startTime) {
          const errorKey = `${dayName}_${field}`;
          this.$set(this.timeValidationErrors, errorKey, true);
          this.$root.Notification.error(
            `${dayName} end time cannot be earlier than or equal to start time (cross-midnight not allowed)`
          );
          return false;
        }
      }

      const errorKey = `${dayName}_${field}`;
      this.$set(this.timeValidationErrors, errorKey, false);
      return true;
    },

    getTimeInMinutes(dayName, field) {
      let payload;
      switch (dayName) {
        case "Sunday":
          payload = this.sundayPayload;
          break;
        case "Monday":
          payload = this.mondayPayload;
          break;
        case "Tuesday":
          payload = this.tuesdayPayload;
          break;
        case "Wednesday":
          payload = this.wednesdayPayload;
          break;
        case "Thursday":
          payload = this.thursdayPayload;
          break;
        case "Friday":
          payload = this.fridayPayload;
          break;
        case "Saturday":
          payload = this.saturdayPayload;
          break;
        default:
          return 0;
      }

      if (!payload[field]) return 0;
      const [hours, minutes] = payload[field].split(":").map(Number);
      return hours * 60 + minutes;
    },

    validateAllTimes() {
      let isValid = true;

      // Validate all selected days
      if (this.sunday) {
        if (!this.validateTime(this.sundayPayload.start, "Sunday", "start"))
          isValid = false;
        if (!this.validateTime(this.sundayPayload.end, "Sunday", "end"))
          isValid = false;
      }
      if (this.monday) {
        if (!this.validateTime(this.mondayPayload.start, "Monday", "start"))
          isValid = false;
        if (!this.validateTime(this.mondayPayload.end, "Monday", "end"))
          isValid = false;
      }
      if (this.tuesday) {
        if (!this.validateTime(this.tuesdayPayload.start, "Tuesday", "start"))
          isValid = false;
        if (!this.validateTime(this.tuesdayPayload.end, "Tuesday", "end"))
          isValid = false;
      }
      if (this.wednesday) {
        if (
          !this.validateTime(this.wednesdayPayload.start, "Wednesday", "start")
        )
          isValid = false;
        if (!this.validateTime(this.wednesdayPayload.end, "Wednesday", "end"))
          isValid = false;
      }
      if (this.thursday) {
        if (!this.validateTime(this.thursdayPayload.start, "Thursday", "start"))
          isValid = false;
        if (!this.validateTime(this.thursdayPayload.end, "Thursday", "end"))
          isValid = false;
      }
      if (this.friday) {
        if (!this.validateTime(this.fridayPayload.start, "Friday", "start"))
          isValid = false;
        if (!this.validateTime(this.fridayPayload.end, "Friday", "end"))
          isValid = false;
      }
      if (this.saturday) {
        if (!this.validateTime(this.saturdayPayload.start, "Saturday", "start"))
          isValid = false;
        if (!this.validateTime(this.saturdayPayload.end, "Saturday", "end"))
          isValid = false;
      }

      return isValid;
    },

    isTimeFieldError(dayName, field) {
      return this.timeValidationErrors[`${dayName}_${field}`] || false;
    },

    submit() {
      // Validate all times before submission
      if (!this.validateAllTimes()) {
        this.$root.Notification.error(
          "Please fix the time validation errors before submitting"
        );
        return;
      }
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
            this.body.fullName = this.data.fullName;
            this.body.address = this.data.address;
            this.body.city = this.data.city;
            this.body.province = this.data.province;
            this.body.country = this.data.country;
            this.body.postalCode = this.data.postalCode;
            this.body.phone = this.data.phone;
            this.body.email = this.data.email;
            this.body.salary = this.data.salary;
            this.body.workingArea = this.data.workingArea;

            this.avatar = this.data.avatar;
            this.driverLicenseFront = this.data.driverLicenseFront;
            this.driverLicenseBack = this.data.driverLicenseBack;

            this.data.workingSchedule.map((ws) => {
              if (ws.dayOfWeek === 0) {
                this.sunday = true;
                this.sundayPayload = {
                  start: this.convertUTCToLocalTime(ws.start),
                  end: this.convertUTCToLocalTime(ws.end),
                };
              }
              if (ws.dayOfWeek === 1) {
                this.monday = true;
                this.mondayPayload = {
                  start: this.convertUTCToLocalTime(ws.start),
                  end: this.convertUTCToLocalTime(ws.end),
                };
              }
              if (ws.dayOfWeek === 2) {
                this.tuesday = true;
                this.tuesdayPayload = {
                  start: this.convertUTCToLocalTime(ws.start),
                  end: this.convertUTCToLocalTime(ws.end),
                };
              }
              if (ws.dayOfWeek === 3) {
                this.wednesday = true;
                this.wednesdayPayload = {
                  start: this.convertUTCToLocalTime(ws.start),
                  end: this.convertUTCToLocalTime(ws.end),
                };
              }
              if (ws.dayOfWeek === 4) {
                this.thursday = true;
                this.thursdayPayload = {
                  start: this.convertUTCToLocalTime(ws.start),
                  end: this.convertUTCToLocalTime(ws.end),
                };
              }
              if (ws.dayOfWeek === 5) {
                this.friday = true;
                this.fridayPayload = {
                  start: this.convertUTCToLocalTime(ws.start),
                  end: this.convertUTCToLocalTime(ws.end),
                };
              }
              if (ws.dayOfWeek === 6) {
                this.saturday = true;
                this.saturdayPayload = {
                  start: this.convertUTCToLocalTime(ws.start),
                  end: this.convertUTCToLocalTime(ws.end),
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
