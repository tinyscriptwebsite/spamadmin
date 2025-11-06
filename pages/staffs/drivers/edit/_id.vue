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
                  class="black rounded-lg white--text"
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
              :class="{ 'is-invalid': validationErrors.fullName }"
              placeholder="Enter full name"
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
          <div class="form-group">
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
          <div class="form-group">
            <label class="fw-medium opacity-50 mb-1" for="address"
              >Home Address</label
            >
            <auto-complete-google
              id="address"
              placeholder="Enter your address"
              :defaultValue="body.address"
              :class="{ 'is-invalid': validationErrors.address }"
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
          <div class="form-group">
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
              :class="{ 'is-invalid': validationErrors.postalCode }"
              @update="
                (e) => {
                  body.postalCode = e;
                }
              "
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
          <div class="form-group">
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
          <div class="form-group">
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
        <div
          v-if="validationErrors.workingSchedule"
          class="invalid-feedback d-block"
        >
          {{ validationErrors.workingSchedule }}
        </div>
        <div v-if="sunday" class="col-md-6 py-0 my-0">
          <div class="form-group">
            <label class="fw-medium opacity-50" for="sunday-start"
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
        <div v-if="sunday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="thursday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="thursday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="friday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="friday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="monday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="monday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="tuesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="tuesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="wednesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="wednesday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="saturday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
        <div v-if="saturday" class="col-md-6 py-0 my-0">
          <div class="form-group">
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
                  class="black rounded-lg white--text"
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
        start: null,
        end: null,
      },
      friday: false,
      fridayPayload: {
        start: null,
        end: null,
      },
      sunday: false,
      sundayPayload: {
        start: null,
        end: null,
      },
      monday: false,
      mondayPayload: {
        start: null,
        end: null,
      },
      tuesday: false,
      tuesdayPayload: {
        start: null,
        end: null,
      },
      wednesday: false,
      wednesdayPayload: {
        start: null,
        end: null,
      },
      saturday: false,
      saturdayPayload: {
        start: null,
        end: null,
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
      validationErrors: {}, // Add form validation errors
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
    // Watch for day checkbox changes to reset time picker values
    sunday(newVal) {
      if (!newVal) this.resetTimePickerValues("sunday");
    },
    monday(newVal) {
      if (!newVal) this.resetTimePickerValues("monday");
    },
    tuesday(newVal) {
      if (!newVal) this.resetTimePickerValues("tuesday");
    },
    wednesday(newVal) {
      if (!newVal) this.resetTimePickerValues("wednesday");
    },
    thursday(newVal) {
      if (!newVal) this.resetTimePickerValues("thursday");
    },
    friday(newVal) {
      if (!newVal) this.resetTimePickerValues("friday");
    },
    saturday(newVal) {
      if (!newVal) this.resetTimePickerValues("saturday");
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
    convertTimeStringToNumber(timeValue) {
      // Handle null, undefined, or empty values
      if (!timeValue || timeValue === null) {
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

      // Ensure we have a valid time string
      if (!timeString || typeof timeString !== "string") {
        return 0;
      }

      // Convert local time to UTC
      const utcTimeString = this.convertLocalTimeToUTC(timeString);
      const numericTime = parseInt(utcTimeString.replace(":", ""), 10);
      return numericTime;
    },

    convertLocalTimeToUTC(timeValue) {
      if (!timeValue || timeValue === null) return "00:00"; // Return default time for null/undefined

      let timeString;

      // Handle moment object from Ant Design TimePicker
      if (timeValue && typeof timeValue.format === "function") {
        timeString = timeValue.format("HH:mm");
      } else if (typeof timeValue === "string") {
        timeString = timeValue;
      } else {
        return "00:00"; // Return default time for unexpected types
      }

      // Ensure we have a valid time string before splitting
      if (!timeString || typeof timeString !== "string") {
        return "00:00";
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
        return null; // Return null for invalid times instead of throwing error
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

    // Helper method to create moment objects for TimePicker
    createMomentFromTime(timeString) {
      if (!timeString || timeString === null) {
        return null;
      }

      // If it's already a moment object, return it
      if (timeString && typeof timeString.format === "function") {
        return timeString;
      }

      // If it's a string, create a moment object
      if (typeof timeString === "string") {
        const moment = require("moment");
        return moment(timeString, "HH:mm");
      }

      return null;
    },

    // Reset time picker values when day is unchecked
    resetTimePickerValues(dayName) {
      switch (dayName) {
        case "sunday":
          this.sundayPayload = { start: null, end: null };
          break;
        case "monday":
          this.mondayPayload = { start: null, end: null };
          break;
        case "tuesday":
          this.tuesdayPayload = { start: null, end: null };
          break;
        case "wednesday":
          this.wednesdayPayload = { start: null, end: null };
          break;
        case "thursday":
          this.thursdayPayload = { start: null, end: null };
          break;
        case "friday":
          this.fridayPayload = { start: null, end: null };
          break;
        case "saturday":
          this.saturdayPayload = { start: null, end: null };
          break;
      }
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

      let hasError = false;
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
            hasError = true;
          } else {
            // Clear any existing timing error for this day
            this.$delete(
              this.validationErrors,
              `timing_${day.name.toLowerCase()}`
            );
          }
        }
      });
      return hasError;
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
        "phone",
        "email",
        "salary",
        "address",
        "city",
        "postalCode",
        "country",
        "province",
      ];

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
      const isValidTiming = this.validateWorkingDayTiming();
      if (isValidTiming) {
        isValid = false;
      }
      return isValid;
    },

    getFieldLabel(field) {
      const labels = {
        fullName: "Driver Name",
        phone: "Phone Number",
        email: "Email Address",
        city: "City",
        address: "Home Address",
        postalCode: "Postal Code",
        country: "Country",
        province: "Province",
        workingArea: "Working Area",
        workingSchedule: "Work Schedule",
      };
      return labels[field] || field;
    },

    submit() {
      // Use custom validation to validate the entire form
      if (!this.validateForm()) {
        this.$root.Notification.error(
          "Please fix the validation errors before submitting"
        );
        return;
      }
      this.loadingButton = true;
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
                const startTime = ws.start
                  ? this.convertUTCToLocalTime(ws.start)
                  : null;
                const endTime = ws.end
                  ? this.convertUTCToLocalTime(ws.end)
                  : null;
                this.sundayPayload = {
                  start: this.createMomentFromTime(startTime),
                  end: this.createMomentFromTime(endTime),
                };
              }
              if (ws.dayOfWeek === 1) {
                this.monday = true;
                const startTime = ws.start
                  ? this.convertUTCToLocalTime(ws.start)
                  : null;
                const endTime = ws.end
                  ? this.convertUTCToLocalTime(ws.end)
                  : null;
                this.mondayPayload = {
                  start: this.createMomentFromTime(startTime),
                  end: this.createMomentFromTime(endTime),
                };
              }
              if (ws.dayOfWeek === 2) {
                this.tuesday = true;
                const startTime = ws.start
                  ? this.convertUTCToLocalTime(ws.start)
                  : null;
                const endTime = ws.end
                  ? this.convertUTCToLocalTime(ws.end)
                  : null;
                this.tuesdayPayload = {
                  start: this.createMomentFromTime(startTime),
                  end: this.createMomentFromTime(endTime),
                };
              }
              if (ws.dayOfWeek === 3) {
                this.wednesday = true;
                const startTime = ws.start
                  ? this.convertUTCToLocalTime(ws.start)
                  : null;
                const endTime = ws.end
                  ? this.convertUTCToLocalTime(ws.end)
                  : null;
                this.wednesdayPayload = {
                  start: this.createMomentFromTime(startTime),
                  end: this.createMomentFromTime(endTime),
                };
              }
              if (ws.dayOfWeek === 4) {
                this.thursday = true;
                const startTime = ws.start
                  ? this.convertUTCToLocalTime(ws.start)
                  : null;
                const endTime = ws.end
                  ? this.convertUTCToLocalTime(ws.end)
                  : null;
                this.thursdayPayload = {
                  start: this.createMomentFromTime(startTime),
                  end: this.createMomentFromTime(endTime),
                };
              }
              if (ws.dayOfWeek === 5) {
                this.friday = true;
                const startTime = ws.start
                  ? this.convertUTCToLocalTime(ws.start)
                  : null;
                const endTime = ws.end
                  ? this.convertUTCToLocalTime(ws.end)
                  : null;
                this.fridayPayload = {
                  start: this.createMomentFromTime(startTime),
                  end: this.createMomentFromTime(endTime),
                };
              }
              if (ws.dayOfWeek === 6) {
                this.saturday = true;
                const startTime = ws.start
                  ? this.convertUTCToLocalTime(ws.start)
                  : null;
                const endTime = ws.end
                  ? this.convertUTCToLocalTime(ws.end)
                  : null;
                this.saturdayPayload = {
                  start: this.createMomentFromTime(startTime),
                  end: this.createMomentFromTime(endTime),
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
