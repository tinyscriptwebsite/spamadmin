<template>
  <div class="card rounded-4 p-3 h-100">
    <div class="d-inline-flex gap-2 align-items-center justify-content-between">
      <p class="co-title-1 mb-3">Driver Details</p>
      <div class="col-md-6 text-end">
        <a class="btn-bordered-1 me-2 d-inline-block" @click="$router.go(-1)"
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
    <div class="row">
      <div class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="fullName"
            >First Name</label
          >
          <input
            required
            v-model="body.fullName"
            type="text"
            id="fullName"
            name="fullName"
            class="form-control shadow-none"
            placeholder="Enter first name"
          />
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="lastName"
            >Last Name</label
          >
          <input
            required
            v-model="body.lastName"
            type="text"
            id="lastName"
            name="lastName"
            class="form-control shadow-none"
            placeholder="Enter last name"
          />
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group mb-3">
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
        <div class="form-group mb-3">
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
        <div class="form-group mb-3">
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
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="address"
            >Home Address</label
          >
          <auto-complete-google
            id="address"
            placeholder="Enter your address"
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
        <div class="form-group mb-3">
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
            placeholder="Enter Postal Code"
          />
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
        <div class="form-group mb-3">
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
    <!-- Username and password -->
    <v-divider />
    <p class="co-title-1 mb-3">Credentials</p>
    <div class="row">
      <div class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="userName"
            >Username</label
          >
          <input
            required
            v-model="body.userName"
            type="text"
            id="userName"
            name="userName"
            class="form-control shadow-none"
            placeholder="Enter Username"
          />
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="password"
            >Password</label
          >
          <input
            required
            v-model="body.password"
            type="text"
            id="password"
            name="password"
            class="form-control shadow-none"
            placeholder="Enter Password"
          />
        </div>
      </div>
      <div class="d-flex flex-wrap justify-content-between">
        <a class="btn-blue-1 white--text" @click="copyToClipboard"
          >Copy Details</a
        >
        <v-btn
          :loading="autoGenerateButtonLoading"
          class="blue white--text rounded-lg"
          outlined
          large
          @click="autoGenerateButton"
          >Auto Generate</v-btn
        >
      </div>
    </div>
    <v-divider />

    <p class="co-title-1 mb-3">Working Area</p>
    <div
      v-for="(item, index) in body.workingArea"
      :key="`working_area_${index}`"
    >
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
    <p class="co-title-1 mb-3">Work Schedule</p>
    <div class="row">
      <div class="col-md-12">
        <div class="form-group mb-3">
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
      <div v-if="sunday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="sunday-start"
            >Working Hours (Sunday) Start ({{ timezoneAbbr }})</label
          >
          <a-time-picker
            v-model="sundayPayload.start"
            format="HH:mm"
            placeholder="Select start time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(sundayPayload.start, 'Sunday', 'start')"
          />
        </div>
      </div>
      <div v-if="sunday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="sunday-end">End</label>
          <a-time-picker
            v-model="sundayPayload.end"
            format="HH:mm"
            placeholder="Select end time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(sundayPayload.end, 'Sunday', 'end')"
          />
        </div>
      </div>
      <div v-if="thursday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="thursday-start"
            >Working Hours (Thursday) Start ({{ timezoneAbbr }})</label
          >
          <a-time-picker
            v-model="thursdayPayload.start"
            format="HH:mm"
            placeholder="Select start time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(thursdayPayload.start, 'Thursday', 'start')"
          />
        </div>
      </div>
      <div v-if="thursday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="thursday-end"
            >End</label
          >
          <a-time-picker
            v-model="thursdayPayload.end"
            format="HH:mm"
            placeholder="Select end time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(thursdayPayload.end, 'Thursday', 'end')"
          />
        </div>
      </div>
      <div v-if="friday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="friday-start"
            >Working Hours (Friday) Start ({{ timezoneAbbr }})</label
          >
          <a-time-picker
            v-model="fridayPayload.start"
            format="HH:mm"
            placeholder="Select start time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(fridayPayload.start, 'Friday', 'start')"
          />
        </div>
      </div>
      <div v-if="friday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="friday-end">End</label>
          <a-time-picker
            v-model="fridayPayload.end"
            format="HH:mm"
            placeholder="Select end time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(fridayPayload.end, 'Friday', 'end')"
          />
        </div>
      </div>
      <div v-if="monday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="monday-start"
            >Working Hours (Monday) Start ({{ timezoneAbbr }})</label
          >
          <a-time-picker
            v-model="mondayPayload.start"
            format="HH:mm"
            placeholder="Select start time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(mondayPayload.start, 'Monday', 'start')"
          />
        </div>
      </div>
      <div v-if="monday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="monday-end">End</label>
          <a-time-picker
            v-model="mondayPayload.end"
            format="HH:mm"
            placeholder="Select end time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(mondayPayload.end, 'Monday', 'end')"
          />
        </div>
      </div>
      <div v-if="tuesday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="tuesday-start"
            >Working Hours (Tuesday) Start ({{ timezoneAbbr }})</label
          >
          <a-time-picker
            v-model="tuesdayPayload.start"
            format="HH:mm"
            placeholder="Select start time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(tuesdayPayload.start, 'Tuesday', 'start')"
          />
        </div>
      </div>
      <div v-if="tuesday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="tuesday-end">End</label>
          <a-time-picker
            v-model="tuesdayPayload.end"
            format="HH:mm"
            placeholder="Select end time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(tuesdayPayload.end, 'Tuesday', 'end')"
          />
        </div>
      </div>
      <div v-if="wednesday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="wednesday-start"
            >Working Hours (Wednesday) Start ({{ timezoneAbbr }})</label
          >
          <a-time-picker
            v-model="wednesdayPayload.start"
            format="HH:mm"
            placeholder="Select start time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(wednesdayPayload.start, 'Wednesday', 'start')"
          />
        </div>
      </div>
      <div v-if="wednesday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="wednesday-end"
            >End</label
          >
          <a-time-picker
            v-model="wednesdayPayload.end"
            format="HH:mm"
            placeholder="Select end time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(wednesdayPayload.end, 'Wednesday', 'end')"
          />
        </div>
      </div>
      <div v-if="saturday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="saturday-start"
            >Working Hours (Saturday) Start ({{ timezoneAbbr }})</label
          >
          <a-time-picker
            v-model="saturdayPayload.start"
            format="HH:mm"
            placeholder="Select start time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(saturdayPayload.start, 'Saturday', 'start')"
          />
        </div>
      </div>
      <div v-if="saturday" class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="saturday-end"
            >End</label
          >
          <a-time-picker
            v-model="saturdayPayload.end"
            format="HH:mm"
            placeholder="Select end time"
            class="custom-time-picker"
            :show-second="false"
            :minute-step="1"
            @change="validateTime(saturdayPayload.end, 'Saturday', 'end')"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { orderProvinces, countriesList } from "~/utils/tyeps";
import { mapboxAccessToken } from "~/config";

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Drivers / Add Driver");
  },
  data() {
    return {
      dialog: false,
      loading: false,
      activeTimePicker: null,
      thursday: false,
      thursdayPayload: {
        dayOfWeek: 1,
        start: null,
        end: null,
      },
      friday: false,
      fridayPayload: {
        dayOfWeek: 1,
        start: null,
        end: null,
      },
      sunday: false,
      sundayPayload: {
        dayOfWeek: 1,
        start: null,
        end: null,
      },
      monday: false,
      mondayPayload: {
        dayOfWeek: 1,
        start: null,
        end: null,
      },
      tuesday: false,
      tuesdayPayload: {
        dayOfWeek: 1,
        start: null,
        end: null,
      },
      wednesday: false,
      wednesdayPayload: {
        dayOfWeek: 1,
        start: null,
        end: null,
      },
      saturday: false,
      saturdayPayload: {
        dayOfWeek: 1,
        start: null,
        end: null,
      },
      proviances: [],
      countries: [],
      isFetchingPostalData: false,
      postalCodeDebounce: null, // Add this line
      timeValidationErrors: {}, // Add validation errors tracking
      timezoneAbbr: "",
      autoGenerateButtonLoading: false,
      body: {
        fullName: "",
        lastName: "",
        userName: "",
        password: "",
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
    };
  },
  created() {
    this.countries = countriesList;
  },
  mounted() {
    // Add global error handler for vue-ctk-date-time-picker
    this.setupGlobalErrorHandler();

    // Ensure DOM is ready before initializing time pickers
    this.$nextTick(() => {
      // Add a small delay to ensure all components are fully mounted
      setTimeout(() => {
        this.initializeTimePickers();
        this.timePickersReady = true;
      }, 100);
    });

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
  beforeDestroy() {
    // Clean up error handler
    if (this.originalConsoleError) {
      console.error = this.originalConsoleError;
    }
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
    autoGenerateButton() {
      this.autoGenerateButtonLoading = true;
      this.$axios({
        url: `/api/v1/customer/new-credentials/DRIVER`,
        method: "get",
      })
        .then((response) => {
          this.autoGenerateButtonLoading = false;
          if (response.data.status) {
            this.body.userName = response.data.data.userName;
            this.body.password = response.data.data.password;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          this.autoGenerateButtonLoading = false;
          this.drawer = false;
        });
    },
       async copyToClipboard() {
      try {
        await navigator.clipboard.writeText(
          `user name : ${this.body.userName} \npassword : ${this.body.password}`
        );
        this.$root.Notification.info("Copied to clipboard");
        // this.drawer = false;
      } catch (err) {
        this.$root.Notification.error(
          "Failed to copy text to clipboard: ",
          err
        );
      }
    },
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
    },
    convertTimeStringToNumber(timeValue) {
      // Handle null, undefined, or empty values
      if (!timeValue) {
        return 0; // Return 0 for null/undefined values
      }
      
      let timeString;

      // Handle moment object from Ant Design TimePicker
      if (timeValue && typeof timeValue.format === "function") {
        timeString = timeValue.format("HH:mm");
      } else if (typeof timeValue === "string") {
        timeString = timeValue;
      } else {
        console.warn("Unexpected time value type:", typeof timeValue, timeValue);
        return 0; // Return 0 for unexpected types instead of throwing error
      }

      // Convert local time to UTC
      const utcTimeString = this.convertLocalTimeToUTC(timeString);
      const numericTime = parseInt(utcTimeString.replace(":", ""), 10);
      return numericTime;
    },

    convertLocalTimeToUTC(timeValue) {
      if (!timeValue) return "00:00"; // Return default time for null/undefined

      let timeString;

      // Handle moment object from Ant Design TimePicker
      if (timeValue && typeof timeValue.format === "function") {
        timeString = timeValue.format("HH:mm");
      } else if (typeof timeValue === "string") {
        timeString = timeValue;
      } else {
        return "00:00"; // Return default time for unexpected types
      }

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
    submit() {
      // Validate all times before submission
      if (!this.validateAllTimes()) {
        this.$root.Notification.error(
          "Please fix the time validation errors before submitting"
        );
        return;
      }

      this.loading = true;
      this.body.workingSchedule = [];
      if (this.sunday && this.sundayPayload.start && this.sundayPayload.end)
        this.body.workingSchedule.push({
          dayOfWeek: 0,
          start: this.convertTimeStringToNumber(this.sundayPayload.start),
          end: this.convertTimeStringToNumber(this.sundayPayload.end),
        });
      if (this.monday && this.mondayPayload.start && this.mondayPayload.end)
        this.body.workingSchedule.push({
          dayOfWeek: 1,
          start: this.convertTimeStringToNumber(this.mondayPayload.start),
          end: this.convertTimeStringToNumber(this.mondayPayload.end),
        });
      if (this.tuesday && this.tuesdayPayload.start && this.tuesdayPayload.end)
        this.body.workingSchedule.push({
          dayOfWeek: 2,
          start: this.convertTimeStringToNumber(this.tuesdayPayload.start),
          end: this.convertTimeStringToNumber(this.tuesdayPayload.end),
        });
      if (this.wednesday && this.wednesdayPayload.start && this.wednesdayPayload.end)
        this.body.workingSchedule.push({
          dayOfWeek: 3,
          start: this.convertTimeStringToNumber(this.wednesdayPayload.start),
          end: this.convertTimeStringToNumber(this.wednesdayPayload.end),
        });
      if (this.thursday && this.thursdayPayload.start && this.thursdayPayload.end)
        this.body.workingSchedule.push({
          dayOfWeek: 4,
          start: this.convertTimeStringToNumber(this.thursdayPayload.start),
          end: this.convertTimeStringToNumber(this.thursdayPayload.end),
        });
      if (this.friday && this.fridayPayload.start && this.fridayPayload.end)
        this.body.workingSchedule.push({
          dayOfWeek: 5,
          start: this.convertTimeStringToNumber(this.fridayPayload.start),
          end: this.convertTimeStringToNumber(this.fridayPayload.end),
        });
      if (this.saturday && this.saturdayPayload.start && this.saturdayPayload.end)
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
            this.$router.push("/staffs/drivers");
            // location.reload(true);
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
    // Time validation method - updated for Ant Design TimePicker (moment objects)
    validateTime(timeValue, dayName, field) {
      if (!timeValue) return true;

      let hours, minutes;

      // Handle moment object from Ant Design TimePicker
      if (timeValue && typeof timeValue.format === "function") {
        const timeString = timeValue.format("HH:mm");
        [hours, minutes] = timeString.split(":").map(Number);
      } else if (typeof timeValue === "string") {
        // Fallback for string format
        [hours, minutes] = timeValue.split(":").map(Number);
      } else {
        return true; // Skip validation if format is unexpected
      }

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

      let hours, minutes;

      // Handle moment object from Ant Design TimePicker
      if (payload[field] && typeof payload[field].format === "function") {
        const timeString = payload[field].format("HH:mm");
        [hours, minutes] = timeString.split(":").map(Number);
      } else if (typeof payload[field] === "string") {
        // Fallback for string format
        [hours, minutes] = payload[field].split(":").map(Number);
      } else {
        return 0;
      }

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

    // Initialize time pickers after DOM is ready
    initializeTimePickers() {
      try {
        // Check if DOM elements exist before initializing
        const timePickerElements = document.querySelectorAll(
          ".vue-ctk-date-time-picker"
        );
        if (timePickerElements.length > 0) {
          // Force re-render of time pickers to ensure proper DOM mounting
          this.$forceUpdate();
        }
      } catch (error) {
        console.warn("Time picker initialization error:", error);
        // If vue-ctk-date-time-picker fails, fall back to native inputs
        this.timePickersReady = false;
      }
    },

    // Handle time picker errors
    handleTimePickerError(error, dayName, field) {
      console.warn(`Time picker error for ${dayName} ${field}:`, error);
      // If there's a DOM access error, fall back to native inputs
      if (error.message && error.message.includes("getBoundingClientRect")) {
        this.timePickersReady = false;
        this.$forceUpdate();
      }
    },

    // Custom time picker methods
    openTimePicker(pickerId) {
      this.activeTimePicker = pickerId;
    },

    closeTimePicker(pickerId) {
      if (this.activeTimePicker === pickerId) {
        this.activeTimePicker = null;
      }
    },

    getHour(timeString) {
      if (!timeString) return 0;
      const [hour] = timeString.split(":");
      return parseInt(hour) || 0;
    },

    getMinute(timeString) {
      if (!timeString) return 0;
      const [, minute] = timeString.split(":");
      return parseInt(minute) || 0;
    },

    updateTime(payloadPath, type, value) {
      const payload = this[payloadPath];
      const currentHour = this.getHour(payload.start || payload.end);
      const currentMinute = this.getMinute(payload.start || payload.end);

      let newHour = currentHour;
      let newMinute = currentMinute;

      if (type === "hour") {
        newHour = Math.max(0, Math.min(23, parseInt(value) || 0));
      } else if (type === "minute") {
        newMinute = Math.max(0, Math.min(59, parseInt(value) || 0));
      }

      const newTime = `${newHour.toString().padStart(2, "0")}:${newMinute
        .toString()
        .padStart(2, "0")}`;

      if (payloadPath.includes("start")) {
        this.$set(payload, "start", newTime);
      } else {
        this.$set(payload, "end", newTime);
      }
    },

    // Setup global error handler for vue-ctk-date-time-picker
    setupGlobalErrorHandler() {
      // Store original console.error
      this.originalConsoleError = console.error;

      // Override console.error to catch vue-ctk-date-time-picker errors
      console.error = (...args) => {
        const errorMessage = args.join(" ");
        if (
          errorMessage.includes("getBoundingClientRect") ||
          errorMessage.includes("Cannot read properties of undefined") ||
          errorMessage.includes("reading 'id'")
        ) {
          console.warn(
            "Vue-ctk-date-time-picker error caught, falling back to native inputs:",
            errorMessage
          );
          this.timePickersReady = false;
          this.$forceUpdate();
        } else {
          this.originalConsoleError.apply(console, args);
        }
      };
    },
  },
};
</script>

<style scoped>
/* Custom Time Picker Styling for Ant Design */
.custom-time-picker {
  position: relative;
  width: 100%;
}

/* Ant Design TimePicker styling - Professional Design */
.custom-time-picker >>> .ant-time-picker {
  width: 100%;
  border: 2px solid #e9ecef !important;
  border-radius: 8px !important;
  background: #ffffff !important;
  transition: all 0.3s ease !important;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05) !important;
  height: 48px !important;
}

.custom-time-picker >>> .ant-time-picker:hover {
  border-color: #007bff !important;
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.15) !important;
}

.custom-time-picker >>> .ant-time-picker:focus-within,
.custom-time-picker >>> .ant-time-picker.ant-time-picker-focused {
  border-color: #007bff !important;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1) !important;
  outline: none !important;
}

/* Input field styling */
.custom-time-picker >>> .ant-time-picker-input {
  border: none !important;
  background: transparent !important;
  padding: 12px 16px !important;
  font-size: 16px !important;
  font-weight: 500 !important;
  text-align: left !important;
  width: 100% !important;
  height: 44px !important;
  line-height: 1.5 !important;
}
</style>
