<template>
  <v-dialog v-model="dialog">
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="btn-blue-1 text-decoration-none d-table ms-auto text-center white--text"
      >
        <i v-if="!isEdit" class="fas fa-plus me-1"></i>
        <i v-if="isEdit" class="fas fa-pen me-1"></i>
        {{ isEdit ? "Edit" : "Add" }} Dispatcher</a
      >
    </template>
    <div class="card rounded-4 p-3 h-100">
      <div
        class="d-inline-flex gap-2 align-items-center justify-content-between"
      >
        <p class="co-title-1 mb-3">Dispatcher Details</p>

        <div class="col-md-6 text-end">
          <a
            class="btn-bordered-1 me-2 black--text d-inline-block"
            @click="dialog = false"
            ><i class="fas fa-times me-1"></i> Close</a
          >
          <v-btn
            class="btn-blue-1 white--text d-inline-block"
            @click="submit"
            :loading="loading"
            :disabled="prefillLoading"
            large
            depressed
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
              v-model="body.fullName"
              type="text"
              id="fullName"
              name="fullName"
              class="form-control shadow-none"
              :class="{ 'is-invalid': validationErrors.fullName }"
              placeholder="Enter first name"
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
              id="lastName"
              name="lastName"
              class="form-control shadow-none"
              :class="{ 'is-invalid': validationErrors.lastName }"
              placeholder="Enter last name"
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
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="phone"
              >Phone Number</label
            >
            <input
              v-model="body.phone"
              type="text"
              id="phone"
              name="phone"
              class="form-control shadow-none"
              :class="{ 'is-invalid': validationErrors.phone }"
              placeholder="Enter your number"
              inputmode="numeric"
            />
            <div v-if="validationErrors.phone" class="invalid-feedback d-block">
              {{ validationErrors.phone }}
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="email"
              >Email Address</label
            >
            <input
              type="email"
              v-model="body.email"
              id="email"
              name="email"
              class="form-control shadow-none"
              :class="{ 'is-invalid': validationErrors.email }"
              placeholder="Enter your email address"
              inputmode="email"
            />
            <div v-if="validationErrors.email" class="invalid-feedback d-block">
              {{ validationErrors.email }}
            </div>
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
              :class="{ 'is-invalid': validationErrors.salary }"
              placeholder="Enter Salary"
              inputmode="numeric"
            />
            <div
              v-if="validationErrors.salary"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.salary }}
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
              placeholder="Enter your address"
              :class="{ 'is-invalid': validationErrors.address }"
              :defaultValue="body.address"
              :validationErrors="validationErrors"
              @update="
                (e) => {
                  body.address = e;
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
            <label class="fw-medium opacity-50 mb-1" for="city">City</label>
            <input
              v-model="body.city"
              type="text"
              id="city"
              name="city"
              class="form-control shadow-none"
              :class="{ 'is-invalid': validationErrors.city }"
              placeholder="Enter your city name"
            />
            <div v-if="validationErrors.city" class="invalid-feedback d-block">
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
              :class="{ 'is-invalid': validationErrors.postalCode }"
              placeholder="Enter Postal Code"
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
              :class="{ 'is-invalid': validationErrors.country }"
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
              :class="{ 'is-invalid': validationErrors.province }"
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
            <div
              v-if="validationErrors.province"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.province }}
            </div>
          </div>
        </div>
      </div>
      <!-- Username and password -->
      <v-divider />
      <p class="co-title-1 mb-3" v-if="!isEdit">Credentials</p>
      <div class="row" v-if="!isEdit">
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="userName"
              >Username</label
            >
            <input
              v-model="body.userName"
              type="text"
              id="userName"
              name="userName"
              class="form-control shadow-none"
              :class="{ 'is-invalid': validationErrors.userName }"
              placeholder="Enter Username"
            />
            <div
              v-if="validationErrors.userName"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.userName }}
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="password"
              >Password</label
            >
            <input
              v-model="body.password"
              type="text"
              id="password"
              name="password"
              class="form-control shadow-none"
              :class="{ 'is-invalid': validationErrors.password }"
              placeholder="Enter Password"
            />
            <div
              v-if="validationErrors.password"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.password }}
            </div>
          </div>
        </div>
        <div class="d-flex flex-wrap justify-content-between">
          <a class="btn-blue-1 white--text" @click="copyToClipboard"
            >Copy Details</a
          >
          <a
            :loading="autoGenerateButtonLoading"
            class="btn-bordered-1 me-2 black--text d-inline-block"
            @click="autoGenerateButton"
          >
            Auto Generate</a
          >
        </div>
      </div>
      <v-divider />

      <p class="co-title-1 mb-3">Working Area</p>
      <div
        v-for="(item, index) in body.workingArea"
        :key="`working_area_${index}_${item}`"
      >
        <working-area
          :mapKey="`map_working_area_${index}`"
          :initValue="item"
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
        class="text-link-2 text-black-1 border-0 my-3 d-table postal-area-adder-1"
        ><i class="fas fa-plus me-1"></i> Add more...</a
      >

      <div v-if="validationErrors.workingArea" class="invalid-feedback d-block">
        {{ validationErrors.workingArea }}
      </div>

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
          <div
            v-if="validationErrors.workingSchedule"
            class="invalid-feedback d-block"
          >
            {{ validationErrors.workingSchedule }}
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
              @change="validateWorkingDayTiming"
            />
          </div>
        </div>
        <div v-if="sunday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="sunday-end"
              >End</label
            >
            <a-time-picker
              v-model="sundayPayload.end"
              format="HH:mm"
              placeholder="Select end time"
              class="custom-time-picker"
              :class="{ 'is-invalid': validationErrors.timing_sunday }"
              :show-second="false"
              :minute-step="1"
              @change="validateWorkingDayTiming"
            />
            <div
              v-if="validationErrors.timing_sunday"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.timing_sunday }}
            </div>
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
              @change="validateWorkingDayTiming"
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
              :class="{ 'is-invalid': validationErrors.timing_thursday }"
              :show-second="false"
              :minute-step="1"
              @change="validateWorkingDayTiming"
            />
            <div
              v-if="validationErrors.timing_thursday"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.timing_thursday }}
            </div>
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
              @change="validateWorkingDayTiming"
            />
          </div>
        </div>
        <div v-if="friday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="friday-end"
              >End</label
            >
            <a-time-picker
              v-model="fridayPayload.end"
              format="HH:mm"
              placeholder="Select end time"
              class="custom-time-picker"
              :class="{ 'is-invalid': validationErrors.timing_friday }"
              :show-second="false"
              :minute-step="1"
              @change="validateWorkingDayTiming"
            />
            <div
              v-if="validationErrors.timing_friday"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.timing_friday }}
            </div>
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
              @change="validateWorkingDayTiming"
            />
          </div>
        </div>
        <div v-if="monday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="monday-end"
              >End</label
            >
            <a-time-picker
              v-model="mondayPayload.end"
              format="HH:mm"
              placeholder="Select end time"
              class="custom-time-picker"
              :class="{ 'is-invalid': validationErrors.timing_monday }"
              :show-second="false"
              :minute-step="1"
              @change="validateWorkingDayTiming"
            />
            <div
              v-if="validationErrors.timing_monday"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.timing_monday }}
            </div>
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
              @change="validateWorkingDayTiming"
            />
          </div>
        </div>
        <div v-if="tuesday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="tuesday-end"
              >End</label
            >
            <a-time-picker
              v-model="tuesdayPayload.end"
              format="HH:mm"
              placeholder="Select end time"
              class="custom-time-picker"
              :class="{ 'is-invalid': validationErrors.timing_tuesday }"
              :show-second="false"
              :minute-step="1"
              @change="validateWorkingDayTiming"
            />
            <div
              v-if="validationErrors.timing_tuesday"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.timing_tuesday }}
            </div>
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
              @change="validateWorkingDayTiming"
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
              :class="{ 'is-invalid': validationErrors.timing_wednesday }"
              :show-second="false"
              :minute-step="1"
              @change="validateWorkingDayTiming"
            />
            <div
              v-if="validationErrors.timing_wednesday"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.timing_wednesday }}
            </div>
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
              @change="validateWorkingDayTiming"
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
              :class="{ 'is-invalid': validationErrors.timing_saturday }"
              :show-second="false"
              :minute-step="1"
              @change="validateWorkingDayTiming"
            />
            <div
              v-if="validationErrors.timing_saturday"
              class="invalid-feedback d-block"
            >
              {{ validationErrors.timing_saturday }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </v-dialog>
</template>
<script>
import moment from "moment";
import { orderProvinces, countriesList } from "~/utils/tyeps";
import { mapboxAccessToken } from "~/config";
import _ from "lodash";

const createDefaultWorkingPayload = () => ({
  dayOfWeek: 1,
  start: null,
  end: null,
});

const createDefaultBody = () => ({
  fullName: "",
  lastName: "",
  userName: "",
  password: "",
  address: "",
  city: "",
  province: "",
  country: "",
  postalCode: "",
  salary: 0,
  phone: "",
  email: "",
  workingArea: [""],
  workingSchedule: [],
});

export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Staff / Dispatcher");
  },
  props: {
    isEdit: {
      type: Boolean,
      default: false,
    },
    id: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      dialog: false,
      loading: false,
      activeTimePicker: null,
      thursday: false,
      thursdayPayload: createDefaultWorkingPayload(),
      friday: false,
      fridayPayload: createDefaultWorkingPayload(),
      sunday: false,
      sundayPayload: createDefaultWorkingPayload(),
      monday: false,
      mondayPayload: createDefaultWorkingPayload(),
      tuesday: false,
      tuesdayPayload: createDefaultWorkingPayload(),
      wednesday: false,
      wednesdayPayload: createDefaultWorkingPayload(),
      saturday: false,
      saturdayPayload: createDefaultWorkingPayload(),
      proviances: [],
      countries: [],
      isFetchingPostalData: false,
      postalCodeDebounce: null, // Add this line
      timezoneAbbr: "",
      autoGenerateButtonLoading: false,
      prefillLoading: false,
      validationErrors: {},
      body: createDefaultBody(),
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
    dialog(val) {
      if (val) {
        this.handleDialogOpen();
      } else if (!this.isEdit) {
        this.resetFormState();
      }
    },
    "body.country"(newVal) {
      this.proviances = orderProvinces.filter(
        (province) => province.country_code === newVal
      );
    },
    "body.postalCode": {
      handler(newVal, oldVal) {
        if (newVal === oldVal) return;
        if (newVal && this.shouldFetchPostalCode(newVal)) {
          this.debouncedFetchPostalData(newVal);
        }
      },
      immediate: false,
    },
  },
  methods: {
    handleDialogOpen() {
      if (this.isEdit) {
        this.fetchDispatcherDetails();
      } else {
        this.resetFormState();
      }
    },
    resetFormState() {
      Object.assign(this.body, createDefaultBody());
      this.resetWorkingDayState();
      this.validationErrors = {};
      this.proviances = [];
      this.autoGenerateButtonLoading = false;
    },
    resetWorkingDayState() {
      this.sunday = false;
      this.monday = false;
      this.tuesday = false;
      this.wednesday = false;
      this.thursday = false;
      this.friday = false;
      this.saturday = false;

      this.sundayPayload = createDefaultWorkingPayload();
      this.mondayPayload = createDefaultWorkingPayload();
      this.tuesdayPayload = createDefaultWorkingPayload();
      this.wednesdayPayload = createDefaultWorkingPayload();
      this.thursdayPayload = createDefaultWorkingPayload();
      this.fridayPayload = createDefaultWorkingPayload();
      this.saturdayPayload = createDefaultWorkingPayload();
    },
    async fetchDispatcherDetails() {
      if (!this.id) return;
      this.prefillLoading = true;
      try {
        const response = await this.$axios({
          url: `/api/v1/customer/${this.id}`,
          method: "get",
        });
        if (response?.data?.status) {
          this.populateForm(response.data.data);
        } else if (response?.data?.message) {
          this.$root.Notification.error(response.data.message);
        }
      } catch (error) {
        const message =
          error?.response?.data?.message || "Failed to load dispatcher details";
        this.$root.Notification.error(message);
      } finally {
        this.prefillLoading = false;
      }
    },
    populateForm(data) {
      if (!data) return;
      const workingArea =
        Array.isArray(data.workingArea) && data.workingArea.length
          ? [...data.workingArea]
          : [""];
      const workingSchedule = Array.isArray(data.workingSchedule)
        ? data.workingSchedule
        : [];

      Object.assign(this.body, {
        fullName: data.fullName || "",
        lastName: data.lastName || "",
        address: data.address || "",
        city: data.city || "",
        province: data.province || "",
        country: data.country || "",
        postalCode: data.postalCode || "",
        salary: data.salary ?? 0,
        phone: data.phone || "",
        email: data.email || "",
        workingArea,
        workingSchedule,
      });

      if (this.body.country) {
        this.proviances = orderProvinces.filter(
          (province) => province.country_code === this.body.country
        );
      } else {
        this.proviances = [];
      }

      this.populateWorkingSchedule(workingSchedule);
      this.validationErrors = {};
      this.autoGenerateButtonLoading = false;
    },
    populateWorkingSchedule(schedule = []) {
      this.resetWorkingDayState();
      if (!Array.isArray(schedule)) return;

      schedule.forEach((entry) => {
        const dayName = this.getDayNameFromIndex(entry.dayOfWeek);
        if (!dayName) return;

        const startTime =
          typeof entry.start === "number"
            ? this.convertUTCToLocalTime(entry.start)
            : entry.start;
        const endTime =
          typeof entry.end === "number"
            ? this.convertUTCToLocalTime(entry.end)
            : entry.end;

        this[dayName] = true;
        this[`${dayName}Payload`] = {
          dayOfWeek: entry.dayOfWeek,
          start: this.createMomentFromTime(startTime),
          end: this.createMomentFromTime(endTime),
        };
      });
    },
    getDayNameFromIndex(index) {
      const days = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
      ];
      return days[index] || null;
    },
    convertUTCToLocalTime(numericTime) {
      if (
        typeof numericTime !== "number" ||
        numericTime < 0 ||
        numericTime > 2359
      ) {
        return null;
      }
      const timeString = numericTime.toString().padStart(4, "0");
      const utcHours = parseInt(timeString.slice(0, 2), 10);
      const utcMinutes = parseInt(timeString.slice(2), 10);

      const utcDate = new Date();
      utcDate.setUTCHours(utcHours, utcMinutes, 0, 0);

      const localDate = new Date(utcDate);
      const localHours = localDate.getHours();
      const localMinutes = localDate.getMinutes();

      return `${localHours.toString().padStart(2, "0")}:${localMinutes
        .toString()
        .padStart(2, "0")}`;
    },
    createMomentFromTime(timeString) {
      if (!timeString) return null;
      if (typeof timeString.format === "function") {
        return timeString;
      }
      if (typeof timeString === "string") {
        return moment(timeString, "HH:mm");
      }
      return null;
    },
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
        console.warn(
          "Unexpected time value type:",
          typeof timeValue,
          timeValue
        );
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
    // Validation methods
    validateCanadianPhone(phone) {
      if (!phone) return false;

      // Remove all non-digits
      const cleanPhone = phone.replace(/\D/g, "");

      // Canadian phone number validation: exactly 10 digits
      if (cleanPhone.length !== 10) return false;

      // Check if it's a valid Canadian area code (starts with 2-9, not 0 or 1)
      const areaCode = cleanPhone.substring(0, 3);
      return !areaCode.startsWith("0") && !areaCode.startsWith("1");
    },

    // Validate timing to prevent cross-midnight scenarios
    validateTiming(startTime, endTime) {
      if (!startTime || !endTime) return true; // Allow empty times during input

      let startTimeString, endTimeString;

      // Handle moment object from Ant Design TimePicker
      if (startTime && typeof startTime.format === "function") {
        startTimeString = startTime.format("HH:mm");
      } else if (typeof startTime === "string") {
        startTimeString = startTime;
      } else {
        return true; // Skip validation for invalid start time
      }

      if (endTime && typeof endTime.format === "function") {
        endTimeString = endTime.format("HH:mm");
      } else if (typeof endTime === "string") {
        endTimeString = endTime;
      } else {
        return true; // Skip validation for invalid end time
      }

      // Convert time strings to minutes for comparison
      const startMinutes = this.timeStringToMinutes(startTimeString);
      const endMinutes = this.timeStringToMinutes(endTimeString);

      // Check if end time is before start time (cross-midnight scenario)
      return endMinutes > startMinutes;
    },

    // Convert time string (HH:mm) to total minutes
    timeStringToMinutes(timeString) {
      if (!timeString) return 0;
      const [hours, minutes] = timeString.split(":").map(Number);
      return (hours || 0) * 60 + (minutes || 0);
    },

    // Get timing validation error message for a specific day
    getTimingValidationError(dayName, startTime, endTime) {
      if (!this.validateTiming(startTime, endTime)) {
        return `${dayName} end time must be after start time`;
      }
      return null;
    },

    validateEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    },

    validateForm() {
      let isValid = true;

      // Clear previous errors
      this.validationErrors = {};

      // Validate required fields
      const requiredFields = [
        "fullName",
        "lastName",
        "phone",
        "address",
        "email",
        "city",
        "postalCode",
        "country",
        "province",
        "salary",
      ];
      if (!this.isEdit) {
        requiredFields.push("userName", "password");
      }

      requiredFields.forEach((field) => {
        const value = this.body[field];
        if (!value || (typeof value === "string" && value.trim() === "")) {
          this.$set(
            this.validationErrors,
            field,
            `${this.getFieldLabel(field)} is required`
          );
          isValid = false;
        }
      });

      // Validate phone number
      if (this.body.phone && !this.validateCanadianPhone(this.body.phone)) {
        this.$set(
          this.validationErrors,
          "phone",
          "Please enter a valid Canadian phone number"
        );
        isValid = false;
      }

      // Validate email
      if (this.body.email && !this.validateEmail(this.body.email)) {
        this.$set(
          this.validationErrors,
          "email",
          "Please enter a valid email address"
        );
        isValid = false;
      }

      // Validate salary
      if (
        this.body.salary &&
        (isNaN(this.body.salary) || this.body.salary < 0)
      ) {
        this.$set(
          this.validationErrors,
          "salary",
          "Salary must be a positive number"
        );
        isValid = false;
      }

      // Validate working area - at least one working area must be defined
      const hasValidWorkingArea = this.body.workingArea.some(
        (area) =>
          area &&
          area !== "" &&
          (typeof area === "string" ? area.trim() !== "" : true)
      );
      if (!hasValidWorkingArea) {
        this.$set(
          this.validationErrors,
          "workingArea",
          "At least one working area is required"
        );
        isValid = false;
      }

      // Validate work schedule - at least one working day must be selected
      const hasWorkingDay =
        this.sunday ||
        this.monday ||
        this.tuesday ||
        this.wednesday ||
        this.thursday ||
        this.friday ||
        this.saturday;
      if (!hasWorkingDay) {
        this.$set(
          this.validationErrors,
          "workingSchedule",
          "At least one working day must be selected"
        );
        isValid = false;
      }

      // Validate timing for each selected working day
      this.validateWorkingDayTiming();

      return isValid;
    },

    // Validate timing for all selected working days
    validateWorkingDayTiming() {
      const workingDays = [
        { name: "Sunday", selected: this.sunday, payload: this.sundayPayload },
        { name: "Monday", selected: this.monday, payload: this.mondayPayload },
        {
          name: "Tuesday",
          selected: this.tuesday,
          payload: this.tuesdayPayload,
        },
        {
          name: "Wednesday",
          selected: this.wednesday,
          payload: this.wednesdayPayload,
        },
        {
          name: "Thursday",
          selected: this.thursday,
          payload: this.thursdayPayload,
        },
        { name: "Friday", selected: this.friday, payload: this.fridayPayload },
        {
          name: "Saturday",
          selected: this.saturday,
          payload: this.saturdayPayload,
        },
      ];

      workingDays.forEach((day) => {
        if (day.selected && day.payload.start && day.payload.end) {
          const errorMessage = this.getTimingValidationError(
            day.name,
            day.payload.start,
            day.payload.end
          );

          if (errorMessage) {
            this.$set(
              this.validationErrors,
              `timing_${day.name.toLowerCase()}`,
              errorMessage
            );
          } else {
            // Clear any existing timing error for this day
            this.$delete(
              this.validationErrors,
              `timing_${day.name.toLowerCase()}`
            );
          }
        }
      });
    },

    getFieldLabel(field) {
      const labels = {
        fullName: "First Name",
        lastName: "Last Name",
        phone: "Phone Number",
        email: "Email Address",
        city: "City",
        address: "Home Address",
        postalCode: "Postal Code",
        country: "Country",
        province: "Province",
        salary: "Salary",
        userName: "Username",
        password: "Password",
        workingArea: "Working Area",
        workingSchedule: "Work Schedule",
      };
      return labels[field] || field;
    },

    submit() {
      if (this.prefillLoading) {
        return;
      }
      // Use custom validation to validate the entire form
      if (!this.validateForm()) {
        this.$root.Notification.error(
          "Please fix the validation errors before submitting"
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
      if (
        this.wednesday &&
        this.wednesdayPayload.start &&
        this.wednesdayPayload.end
      )
        this.body.workingSchedule.push({
          dayOfWeek: 3,
          start: this.convertTimeStringToNumber(this.wednesdayPayload.start),
          end: this.convertTimeStringToNumber(this.wednesdayPayload.end),
        });
      if (
        this.thursday &&
        this.thursdayPayload.start &&
        this.thursdayPayload.end
      )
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
      if (
        this.saturday &&
        this.saturdayPayload.start &&
        this.saturdayPayload.end
      )
        this.body.workingSchedule.push({
          dayOfWeek: 6,
          start: this.convertTimeStringToNumber(this.saturdayPayload.start),
          end: this.convertTimeStringToNumber(this.saturdayPayload.end),
        });
      const url = this.isEdit
        ? `/api/v1/customer/${this.id}`
        : `/api/v1/customer/dispatcher`;

      if (this.isEdit) {
        delete this.body.userName;
        delete this.body.password;
      }
      this.$axios({
        url: url,
        method: this.isEdit ? "PATCH" : "post",
        data: this.body,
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
