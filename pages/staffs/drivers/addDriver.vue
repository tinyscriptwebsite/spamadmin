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
          <label class="fw-medium opacity-50 mb-1" for="">First Name</label>
          <input
            required
            v-model="body.fullName"
            type="text"
            class="form-control shadow-none"
            placeholder="Enter first name"
          />
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="">Last Name</label>
          <input
            required
            v-model="body.lastName"
            type="text"
            class="form-control shadow-none"
            placeholder="Enter last name"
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
          <input
            type="text"
            v-model="body.postalCode"
            class="form-control shadow-none"
            placeholder="Enter Postal Code"
          />
          
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="">Country</label>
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
          <label class="fw-medium opacity-50 mb-1" for="">Province</label>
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
          <label class="fw-medium opacity-50 mb-1" for=""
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
                :error="isTimeFieldError('Sunday', 'start')"
                :error-messages="
                  isTimeFieldError('Sunday', 'start')
                    ? 'Invalid time format (must be 00:00 to 23:59)'
                    : ''
                "
                @input="validateTime(sundayPayload.start, 'Sunday', 'start')"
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
                :error="isTimeFieldError('Sunday', 'end')"
                :error-messages="
                  isTimeFieldError('Sunday', 'end')
                    ? 'End time must be after start time (cross-midnight not allowed)'
                    : ''
                "
                @input="validateTime(sundayPayload.end, 'Sunday', 'end')"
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
                  :error="isTimeFieldError('Thursday', 'start')"
                  :error-messages="
                    isTimeFieldError('Thursday', 'start')
                      ? 'Invalid time format (must be 00:00 to 23:59)'
                      : ''
                  "
                  @input="validateTime(thursdayPayload.start, 'Thursday', 'start')"
                ></v-text-field>
            </template>
            <v-time-picker
              v-model="thursdayPayload.start"
              full-width
              format="24hr"
              @click:minute="
                $refs.thursdayMenuStart.save(thursdayPayload.start)
              "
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
                  :error="isTimeFieldError('Thursday', 'end')"
                  :error-messages="
                    isTimeFieldError('Thursday', 'end')
                      ? 'End time must be after start time (cross-midnight not allowed)'
                      : ''
                  "
                  @input="validateTime(thursdayPayload.end, 'Thursday', 'end')"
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
                  :error="isTimeFieldError('Friday', 'start')"
                  :error-messages="
                    isTimeFieldError('Friday', 'start')
                      ? 'Invalid time format (must be 00:00 to 23:59)'
                      : ''
                  "
                  @input="validateTime(fridayPayload.start, 'Friday', 'start')"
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
                  :error="isTimeFieldError('Friday', 'end')"
                  :error-messages="
                    isTimeFieldError('Friday', 'end')
                      ? 'End time must be after start time (cross-midnight not allowed)'
                      : ''
                  "
                  @input="validateTime(fridayPayload.end, 'Friday', 'end')"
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
                  :error="isTimeFieldError('Monday', 'start')"
                  :error-messages="
                    isTimeFieldError('Monday', 'start')
                      ? 'Invalid time format (must be 00:00 to 23:59)'
                      : ''
                  "
                  @input="validateTime(mondayPayload.start, 'Monday', 'start')"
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
                  :error="isTimeFieldError('Monday', 'end')"
                  :error-messages="
                    isTimeFieldError('Monday', 'end')
                      ? 'End time must be after start time (cross-midnight not allowed)'
                      : ''
                  "
                  @input="validateTime(mondayPayload.end, 'Monday', 'end')"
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
                  :error="isTimeFieldError('Tuesday', 'start')"
                  :error-messages="
                    isTimeFieldError('Tuesday', 'start')
                      ? 'Invalid time format (must be 00:00 to 23:59)'
                      : ''
                  "
                  @input="validateTime(tuesdayPayload.start, 'Tuesday', 'start')"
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
                  :error="isTimeFieldError('Tuesday', 'end')"
                  :error-messages="
                    isTimeFieldError('Tuesday', 'end')
                      ? 'End time must be after start time (cross-midnight not allowed)'
                      : ''
                  "
                  @input="validateTime(tuesdayPayload.end, 'Tuesday', 'end')"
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
                  :error="isTimeFieldError('Wednesday', 'start')"
                  :error-messages="
                    isTimeFieldError('Wednesday', 'start')
                      ? 'Invalid time format (must be 00:00 to 23:59)'
                      : ''
                  "
                  @input="validateTime(wednesdayPayload.start, 'Wednesday', 'start')"
                ></v-text-field>
            </template>
            <v-time-picker
              v-model="wednesdayPayload.start"
              full-width
              format="24hr"
              @click:minute="
                $refs.wednesdayMenuStart.save(wednesdayPayload.start)
              "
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
                  :error="isTimeFieldError('Wednesday', 'end')"
                  :error-messages="
                    isTimeFieldError('Wednesday', 'end')
                      ? 'End time must be after start time (cross-midnight not allowed)'
                      : ''
                  "
                  @input="validateTime(wednesdayPayload.end, 'Wednesday', 'end')"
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
                :error="isTimeFieldError('Saturday', 'start')"
                :error-messages="
                  isTimeFieldError('Saturday', 'start')
                    ? 'Invalid time format (must be 00:00 to 23:59)'
                    : ''
                "
                @input="
                  validateTime(saturdayPayload.start, 'Saturday', 'start')
                "
              ></v-text-field>
            </template>
            <v-time-picker
              v-model="saturdayPayload.start"
              full-width
              format="24hr"
              @click:minute="
                $refs.saturdayMenuStart.save(saturdayPayload.start)
              "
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
                :error="isTimeFieldError('Saturday', 'end')"
                :error-messages="
                  isTimeFieldError('Saturday', 'end')
                    ? 'End time must be after start time (cross-midnight not allowed)'
                    : ''
                "
                @input="validateTime(saturdayPayload.end, 'Saturday', 'end')"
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
      thursday: false,
      thursdayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      friday: false,
      fridayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      sunday: false,
      sundayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      monday: false,
      mondayPayload: {
        dayOfWeek: 1,
        start: "14:00",
        end: "20:00",
      },
      tuesday: false,
      tuesdayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      wednesday: false,
      wednesdayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      saturday: false,
      saturdayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      proviances: [],
      countries: [],
      isFetchingPostalData: false,
      postalCodeDebounce: null, // Add this line
      timeValidationErrors: {}, // Add validation errors tracking

      body: {
        fullName: "",
        lastName: "",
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
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(postalCode)}.json?access_token=${mapboxAccessToken}&types=postcode&limit=1`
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
        const component = context.find(comp =>
          types.some(type => comp.id.startsWith(type))
        );
        return component ? component.text : '';
      };

      // Set city
      this.body.city = getComponent(['place', 'locality', 'district']);

      // Set postal code (in case the API corrected it)
      this.body.postalCode = getComponent(['postcode']);

      // Set country
      const countryName = getComponent(['country']);
      if (countryName) {
        const country = this.countries.find(c =>
          c.name.toLowerCase() === countryName.toLowerCase()
        );
        if (country) {
          this.body.country = country.code;

          // Update provinces list for the selected country
          this.proviances = orderProvinces.filter(
            province => province.country_code === country.code
          );
        }
      }

      // Set province/state based on country
      if (this.body.country) {
        const provinceName = getComponent(['region']);

        if (this.body.country === 'CA') {
          // For Canada, find by state code (e.g., "ON")
          const province = this.proviances.find(p =>
            p.state_code === provinceName ||
            p.name === provinceName
          );
          if (province) this.body.province = province.state_code;
        } else {
          // For other countries, use the name
          const province = this.proviances.find(p =>
            p.name === provinceName ||
            p.state_code === provinceName
          );
          if (province) this.body.province = province.state_code || province.name;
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
    afterUpdateT(e) {
      this.body.city = e.city;
      this.body.postalCode = e.name;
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
      return `${utcHours.toString().padStart(2, '0')}:${utcMinutes.toString().padStart(2, '0')}`;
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
    update(e) {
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
      if (field === 'end') {
        const startTime = this.getTimeInMinutes(dayName, 'start');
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
      switch(dayName) {
        case 'Sunday': payload = this.sundayPayload; break;
        case 'Monday': payload = this.mondayPayload; break;
        case 'Tuesday': payload = this.tuesdayPayload; break;
        case 'Wednesday': payload = this.wednesdayPayload; break;
        case 'Thursday': payload = this.thursdayPayload; break;
        case 'Friday': payload = this.fridayPayload; break;
        case 'Saturday': payload = this.saturdayPayload; break;
        default: return 0;
      }
      
      if (!payload[field]) return 0;
      const [hours, minutes] = payload[field].split(':').map(Number);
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
  },
};
</script>
<!-- <template>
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
          <label class="fw-medium opacity-50 mb-1" for="">First Name</label>
          <input
            required
            v-model="body.fullName"
            type="text"
            class="form-control shadow-none"
            placeholder="Enter first name"
          />
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="">Last Name</label>
          <input
            required
            v-model="body.lastName"
            type="text"
            class="form-control shadow-none"
            placeholder="Enter last name"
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
          <input
            type="text"
            v-model="body.postalCode"
            class="form-control shadow-none"
            placeholder="Enter Postal Code"
          />
        </div>
      </div>
      <div class="col-md-6">
        <div class="form-group mb-3">
          <label class="fw-medium opacity-50 mb-1" for="">Country</label>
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
          <label class="fw-medium opacity-50 mb-1" for="">Province</label>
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
          <label class="fw-medium opacity-50 mb-1" for=""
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
      <div class="mb-4 row">
        <div v-if="sunday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Sunday) Start</label
            >
            <vue-timepicker
              v-model="sundayPayload.start"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select start time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Sunday', 'start')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="sunday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <vue-timepicker
              v-model="sundayPayload.end"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select end time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Sunday', 'end')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="thursday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Thursday) Start</label
            >
            <vue-timepicker
              v-model="thursdayPayload.start"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select start time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Thursday', 'start')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="thursday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <vue-timepicker
              v-model="thursdayPayload.end"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select end time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Thursday', 'end')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="friday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Friday) Start</label
            >
            <vue-timepicker
              v-model="fridayPayload.start"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select start time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Friday', 'start')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="friday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <vue-timepicker
              v-model="fridayPayload.end"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select end time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Friday', 'end')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="monday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Monday) Start</label
            >
            <vue-timepicker
              v-model="mondayPayload.start"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select start time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Monday', 'start')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="monday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <vue-timepicker
              v-model="mondayPayload.end"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select end time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Monday', 'end')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="tuesday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Tuesday) Start</label
            >
            <vue-timepicker
              v-model="tuesdayPayload.start"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select start time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Tuesday', 'start')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="tuesday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <vue-timepicker
              v-model="tuesdayPayload.end"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select end time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Tuesday', 'end')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="wednesday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Wednesday) Start</label
            >
            <vue-timepicker
              v-model="wednesdayPayload.start"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select start time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Wednesday', 'start')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="wednesday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <vue-timepicker
              v-model="wednesdayPayload.end"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select end time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Wednesday', 'end')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="saturday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Saturday) Start</label
            >
            <vue-timepicker
              v-model="saturdayPayload.start"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select start time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Saturday', 'start')"
            ></vue-timepicker>
          </div>
        </div>
        <div v-if="saturday" class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">End</label>
            <vue-timepicker
              v-model="saturdayPayload.end"
              format="HH:mm"
              :minute-interval="1"
              :input-width="'100%'"
              :input-height="'40px'"
              :input-class="'form-control shadow-none'"
              :placeholder="'Please select end time'"
              :hide-disabled-items="false"
              :close-on-complete="true"
              @change="(time) => validateTime(time, 'Saturday', 'end')"
            ></vue-timepicker>
          </div>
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
      thursday: false,
      thursdayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      friday: false,
      fridayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      sunday: false,
      sundayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      monday: false,
      mondayPayload: {
        dayOfWeek: 1,
        start: "14:00",
        end: "20:00",
      },
      tuesday: false,
      tuesdayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      wednesday: false,
      wednesdayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      saturday: false,
      saturdayPayload: {
        dayOfWeek: 1,
        start: "12:00",
        end: "19:00",
      },
      proviances: [],
      countries: [],
      isFetchingPostalData: false,
      postalCodeDebounce: null, // Add this line
      timeValidationErrors: {}, // Add validation errors tracking

      body: {
        fullName: "",
        lastName: "",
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

      // Set postal code (in case the API corrected it)
      this.body.postalCode = getComponent(["postcode"]);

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
    afterUpdateT(e) {
      this.body.city = e.city;
      this.body.postalCode = e.name;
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
    update(e) {
      this.body.city = e.city;
      this.body.postalCode = e.name;
    },

    // Time validation method - Updated to work with vue2-timepicker
    validateTime(timeData, dayName, field) {
      if (!timeData) return true;

      let hours, minutes;
      let formattedTime = "";

      // Handle vue2-timepicker object format
      if (typeof timeData === "object" && timeData.HH !== undefined) {
        hours = parseInt(timeData.HH, 10);
        minutes = parseInt(timeData.mm, 10);
        formattedTime = `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}`;
        // Update the payload with the formatted string
        this.updateTimePayload(dayName, field, formattedTime);
      } else if (typeof timeData === "string") {
        // Handle string format (HH:mm) - fallback
        const timeParts = timeData.split(":");
        hours = parseInt(timeParts[0], 10);
        minutes = parseInt(timeParts[1], 10);
        formattedTime = timeData;
      } else {
        return false;
      }

      // Check if time format is valid (hours: 0-23, minutes: 0-59)
      if (
        isNaN(hours) ||
        isNaN(minutes) ||
        hours < 0 ||
        hours > 23 ||
        minutes < 0 ||
        minutes > 59
      ) {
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

      // Clear any existing errors
      const errorKey = `${dayName}_${field}`;
      this.$set(this.timeValidationErrors, errorKey, false);
      return true;
    },

    // Helper method to update time payload based on day name
    updateTimePayload(dayName, field, timeString) {
      switch (dayName) {
        case "Sunday":
          this.sundayPayload[field] = timeString;
          break;
        case "Monday":
          this.mondayPayload[field] = timeString;
          break;
        case "Tuesday":
          this.tuesdayPayload[field] = timeString;
          break;
        case "Wednesday":
          this.wednesdayPayload[field] = timeString;
          break;
        case "Thursday":
          this.thursdayPayload[field] = timeString;
          break;
        case "Friday":
          this.fridayPayload[field] = timeString;
          break;
        case "Saturday":
          this.saturdayPayload[field] = timeString;
          break;
      }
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
  },
};
</script> -->
