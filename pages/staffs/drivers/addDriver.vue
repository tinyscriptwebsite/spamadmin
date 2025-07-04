<template>
    <div class="card rounded-4 p-3 h-100">
        <div class="d-inline-flex gap-2 align-items-center justify-content-between">
            <p class="co-title-1 mb-3">Driver Details</p>
            <div class="col-md-6 text-end">
                <a class="btn-bordered-1 me-2 d-inline-block" @click="$router.go(-1)"><i class="fas fa-times me-1"></i>
                    Close</a>
                <v-btn :loading="loading" large class="blue rounded-lg white--text" depressed @click="submit"><i
                        class="fas fa-save me-1"></i> Save</v-btn>
            </div>
        </div>
        <div class="row">
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">First Name</label>
                    <input required v-model="body.fullName" type="text" class="form-control shadow-none"
                        placeholder="Enter first name" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Last Name</label>
                    <input required v-model="body.lastName" type="text" class="form-control shadow-none"
                        placeholder="Enter last name" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Date of Birth</label>
                    <!-- <v-date-input label="Date input"></v-date-input> -->
                    <input required v-model="body.dob" type="date" class="form-control shadow-none"
                        placeholder="DD/MM/YYYY" id="dob1" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Phone Number</label>
                    <input v-model="body.phone" required type="text" class="form-control shadow-none"
                        placeholder="Enter your number" inputmode="numeric" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Email Address</label>
                    <input type="email" required v-model="body.email" class="form-control shadow-none"
                        placeholder="Enter your email address" inputmode="email" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Salary</label>
                    <input type="number" v-model="body.salary" class="form-control shadow-none"
                        placeholder="Enter Salary" inputmode="numeric" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Home Address</label>
                    <auto-complete-google id="address" placeholder="Enter your address" @update="
                        (e) => {
                            body.address = e;
                        }
                    " @updateT="afterUpdateT" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Driver License Number</label>
                    <input v-model="body.driverLicenseNumber" type="text" class="form-control shadow-none"
                        placeholder="Enter your Driver License Number" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">City</label>
                    <input v-model="body.city" type="text" class="form-control shadow-none"
                        placeholder="Enter your city name" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Postal Code</label>
                    <input type="text" v-model="body.postalCode" class="form-control shadow-none"
                        placeholder="Enter Postal Code" />
                    <!-- <auto-complete-google id="postalCode" placeholder="Enter your zip code" @update="
                        (e) => {
                            body.postalCode = e;
                        }
                    " /> -->
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Country</label>
                    <select v-model="body.country" class="form-control select-control-1 shadow-none" name="country"
                        id="countries">
                        <option value="">Select Country</option>
                        <option v-for="country in countries" :key="country.code" :value="country.code">
                            {{ country.name }}
                        </option>
                    </select>
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Province</label>
                    <select v-model="body.province" class="form-control select-control-1 shadow-none" name="province"
                        id="province1">
                        <option v-for="province in proviances" :key="province.state_code" :value="province.state_code">
                            {{ province.name }}
                        </option>
                    </select>
                    <!-- <select v-model="body.province" class="form-select shadow-none head-dr-dropdown" id="disprovince">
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
                    </select> -->
                </div>
            </div>
        </div>

        <p class="co-title-1 mb-3">Working Area</p>
        <div v-for="(item, index) in body.workingArea" :key="`working_area_${index}`">
            <working-area :mapKey="`map_working_area_${index}`" :showRemove="body.workingArea.length > 1 && body.workingArea.length == index + 1
                " @remove="
                    (e) => {
                        body.workingArea.pop();
                    }
                " @update="
                    (event) => {
                        if (event) body.workingArea[index] = event;
                    }
                " />
        </div>

        <a @click="body.workingArea.push('')"
            class="text-link-2 text-blue-1 border-0 my-3 d-table postal-area-adder-1"><i class="fas fa-plus me-1"></i>
            Add
            more...</a>

        <v-divider />
        <p class="co-title-2 mt-4 mb-2">Personal Identification</p>
        <label class="fw-medium opacity-50 mb-1" for="">Upload Driver License (Font and back side)</label>
        <div class="row mt-4 mb-3">
            <div class="col-md-6">
                <form action="/" class="dropzone dz-clickable h-100 dz-max-files-reached" id="dlfront">
                    <div class="dz-default dz-message">
                        <img src="/images/upload.webp" alt="Upload" width="100" height="100"
                            class="dl-upload-img-placeholder-1">
                        <p class="dlupload-text-1">Select your file or drag and drop it here</p>
                        <p class="dlupload-text-2">Front side</p>
                    </div>
                </form>
            </div>
            <div class="col-md-6">
                <form action="/" class="dropzone dz-clickable h-100 dz-max-files-reached" id="dlback">
                    <div class="dz-default dz-message">
                        <img src="/images/upload.webp" alt="Upload" width="100" height="100"
                            class="dl-upload-img-placeholder-1">
                        <p class="dlupload-text-1">Select your file or drag and drop it here</p>
                        <p class="dlupload-text-2">Back side</p>
                    </div>
                </form>
            </div>
        </div>
        <p class="co-title-1 mb-3">Work Schedule</p>
        <div class="row">
            <div class="col-md-12">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Select Working Days</label>
                    <div class="row g-3">
                        <div class="col-md-4 flex-grow-1">
                            <label class="swd-item" for="swdSunday">
                                <input v-model="sunday" type="checkbox" name="" id="swdSunday" class="swd-check" />
                                <div class="swd-item-left"></div>
                                <div class="swd-item-right">
                                    <p class="swd-item-text">Sunday</p>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-4 flex-grow-1">
                            <label class="swd-item" for="swdMonday">
                                <input v-model="monday" type="checkbox" name="" id="swdMonday" class="swd-check" />
                                <div class="swd-item-left"></div>
                                <div class="swd-item-right">
                                    <p class="swd-item-text">Monday</p>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-4 flex-grow-1">
                            <label class="swd-item" for="swdTuesday">
                                <input v-model="tuesday" type="checkbox" name="" id="swdTuesday" class="swd-check" />
                                <div class="swd-item-left"></div>
                                <div class="swd-item-right">
                                    <p class="swd-item-text">Tuesday</p>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-4 flex-grow-1">
                            <label class="swd-item" for="swdWednesday">
                                <input v-model="wednesday" type="checkbox" name="" id="swdWednesday"
                                    class="swd-check" />
                                <div class="swd-item-left"></div>
                                <div class="swd-item-right">
                                    <p class="swd-item-text">Wednesday</p>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-4 flex-grow-1">
                            <label class="swd-item" for="swdThursday">
                                <input type="checkbox" v-model="thursday" name="" id="swdThursday" class="swd-check" />
                                <div class="swd-item-left"></div>
                                <div class="swd-item-right">
                                    <p class="swd-item-text">Thursday</p>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-4 flex-grow-1">
                            <label class="swd-item" for="swdFriday">
                                <input v-model="friday" type="checkbox" name="" id="swdFriday" class="swd-check" />
                                <div class="swd-item-left"></div>
                                <div class="swd-item-right">
                                    <p class="swd-item-text">Friday</p>
                                </div>
                            </label>
                        </div>
                        <div class="col-md-6 flex-grow-1">
                            <label class="swd-item" for="swdSaturday">
                                <input v-model="saturday" type="checkbox" name="" id="swdSaturday" class="swd-check" />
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
                    <label class="fw-medium opacity-50 mb-1" for="">Working Hours (Sunday) Start</label>
                    <v-menu ref="sundayMenuStart" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="sundayPayload.start" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="sundayPayload.start" label="" outlined class="rounded-lg mt-2" dense
                                placeholder="Please select" persistent-placeholder readonly v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="sundayPayload.start" full-width format="24hr"
                            @click:minute="$refs.sundayMenuStart.save(sundayPayload.start)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="sunday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">End</label>
                    <v-menu ref="sundayMenuEnd" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="sundayPayload.end" transition="scale-transition" offset-y max-width="290px"
                        min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="sundayPayload.end" label="" outlined class="rounded-lg mt-2" dense
                                readonly placeholder="Please select" persistent-placeholder v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="sundayPayload.end" full-width format="24hr"
                            @click:minute="$refs.sundayMenuEnd.save(sundayPayload.end)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="thursday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Working Hours (Thursday) Start</label>
                    <v-menu ref="thursdayMenuStart" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="thursdayPayload.start" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="thursdayPayload.start" label="" outlined class="rounded-lg mt-2"
                                dense placeholder="Please select" persistent-placeholder readonly v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="thursdayPayload.start" full-width format="24hr"
                            @click:minute="$refs.thursdayMenuStart.save(thursdayPayload.start)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="thursday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">End</label>
                    <v-menu ref="thursdayMenuEnd" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="thursdayPayload.end" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="thursdayPayload.end" label="" outlined class="rounded-lg mt-2" dense
                                readonly placeholder="Please select" persistent-placeholder v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="thursdayPayload.end" full-width format="24hr"
                            @click:minute="$refs.thursdayMenuEnd.save(thursdayPayload.end)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="friday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Working Hours (Friday) Start</label>
                    <v-menu ref="fridayMenuStart" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="fridayPayload.start" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="fridayPayload.start" label="" outlined class="rounded-lg mt-2" dense
                                placeholder="Please select" persistent-placeholder readonly v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="fridayPayload.start" full-width format="24hr"
                            @click:minute="$refs.fridayMenuStart.save(fridayPayload.start)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="friday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">End</label>
                    <v-menu ref="fridayMenuEnd" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="fridayPayload.end" transition="scale-transition" offset-y max-width="290px"
                        min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="fridayPayload.end" label="" outlined class="rounded-lg mt-2" dense
                                readonly placeholder="Please select" persistent-placeholder v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="fridayPayload.end" full-width format="24hr"
                            @click:minute="$refs.fridayMenuEnd.save(fridayPayload.end)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="monday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Working Hours (Monday) Start</label>
                    <v-menu ref="mondayMenuStart" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="mondayPayload.start" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="mondayPayload.start" label="" outlined class="rounded-lg mt-2" dense
                                placeholder="Please select" persistent-placeholder readonly v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="mondayPayload.start" full-width format="24hr"
                            @click:minute="$refs.mondayMenuStart.save(mondayPayload.start)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="monday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">End</label>
                    <v-menu ref="mondayMenuEnd" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="mondayPayload.end" transition="scale-transition" offset-y max-width="290px"
                        min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="mondayPayload.end" label="" outlined class="rounded-lg mt-2" dense
                                readonly placeholder="Please select" persistent-placeholder v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="mondayPayload.end" full-width format="24hr"
                            @click:minute="$refs.mondayMenuEnd.save(mondayPayload.end)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="tuesday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Working Hours (Tuesday) Start</label>
                    <v-menu ref="tuesdayMenuStart" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="tuesdayPayload.start" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="tuesdayPayload.start" label="" outlined class="rounded-lg mt-2" dense
                                placeholder="Please select" persistent-placeholder readonly v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="tuesdayPayload.start" full-width format="24hr"
                            @click:minute="$refs.tuesdayMenuStart.save(tuesdayPayload.start)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="tuesday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">End</label>
                    <v-menu ref="tuesdayMenuEnd" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="tuesdayPayload.end" transition="scale-transition" offset-y max-width="290px"
                        min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="tuesdayPayload.end" label="" outlined class="rounded-lg mt-2" dense
                                readonly placeholder="Please select" persistent-placeholder v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="tuesdayPayload.end" full-width format="24hr"
                            @click:minute="$refs.tuesdayMenuEnd.save(tuesdayPayload.end)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="wednesday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Working Hours (Wednesday) Start</label>
                    <v-menu ref="wednesdayMenuStart" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="wednesdayPayload.start" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="wednesdayPayload.start" label="" outlined class="rounded-lg mt-2"
                                dense placeholder="Please select" persistent-placeholder readonly v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="wednesdayPayload.start" full-width format="24hr"
                            @click:minute="$refs.wednesdayMenuStart.save(wednesdayPayload.start)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="wednesday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">End</label>
                    <v-menu ref="wednesdayMenuEnd" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="wednesdayPayload.end" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="wednesdayPayload.end" label="" outlined class="rounded-lg mt-2" dense
                                readonly placeholder="Please select" persistent-placeholder v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="wednesdayPayload.end" full-width format="24hr"
                            @click:minute="$refs.wednesdayMenuEnd.save(wednesdayPayload.end)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="saturday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">Working Hours (Saturday) Start</label>
                    <v-menu ref="saturdayMenuStart" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="saturdayPayload.start" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="saturdayPayload.start" label="" outlined class="rounded-lg mt-2"
                                dense placeholder="Please select" persistent-placeholder readonly v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="saturdayPayload.start" full-width format="24hr"
                            @click:minute="$refs.saturdayMenuStart.save(saturdayPayload.start)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
            <div v-if="saturday" class="col-md-6">
                <div class="form-group mb-3">
                    <label class="fw-medium opacity-50 mb-1" for="">End</label>
                    <v-menu ref="saturdayMenuEnd" :close-on-content-click="false" :nudge-right="40"
                        :return-value.sync="saturdayPayload.end" transition="scale-transition" offset-y
                        max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                            <v-text-field v-model="saturdayPayload.end" label="" outlined class="rounded-lg mt-2" dense
                                readonly placeholder="Please select" persistent-placeholder v-bind="attrs"
                                v-on="on"></v-text-field>
                        </template>
                        <v-time-picker v-model="saturdayPayload.end" full-width format="24hr"
                            @click:minute="$refs.saturdayMenuEnd.save(saturdayPayload.end)"></v-time-picker>
                    </v-menu>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import { orderProvinces, countriesList } from '~/utils/tyeps';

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
                end: "07:00",
            },
            friday: false,
            fridayPayload: {
                dayOfWeek: 1,
                start: "12:00",
                end: "07:00",
            },
            sunday: false,
            sundayPayload: {
                dayOfWeek: 1,
                start: "12:00",
                end: "07:00",
            },
            monday: false,
            mondayPayload: {
                dayOfWeek: 1,
                start: "14:00",
                end: "02:00",
            },
            tuesday: false,
            tuesdayPayload: {
                dayOfWeek: 1,
                start: "12:00",
                end: "07:00",
            },
            wednesday: false,
            wednesdayPayload: {
                dayOfWeek: 1,
                start: "12:00",
                end: "07:00",
            },
            saturday: false,
            saturdayPayload: {
                dayOfWeek: 1,
                start: "12:00",
                end: "07:00",
            },
            provinces: [],
            countries: [],
            isFetchingPostalData: false,
            postalCodeDebounce: null, // Add this line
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
                dob: undefined,
                driverLicenseNumber: "",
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
            this.proviances = orderProvinces.filter((province) => province.country_code === newVal);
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
            immediate: false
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
                const geocoder = new google.maps.Geocoder();
                const response = await new Promise((resolve, reject) => {
                    geocoder.geocode({ address: postalCode }, (results, status) => {
                        if (status === 'OK') resolve(results);
                        else reject(status);
                    });
                });

                if (response && response.length > 0) {
                    this.processGeocodeResponse(response[0]);
                }
            } catch (error) {
                console.error('Geocoding error:', error);
            } finally {
                this.isFetchingPostalData = false;
            }
        },

        processGeocodeResponse(result) {
            const addressComponents = result.address_components;

            // Helper function to find address component
            const getComponent = (types) => {
                const component = addressComponents.find(comp =>
                    types.some(type => comp.types.includes(type))
                );
                return component ? component.long_name : '';
            };

            // Set city
            this.body.city = getComponent(['locality', 'sublocality', 'administrative_area_level_2', 'postal_town']);

            // Set postal code (in case the API corrected it)
            this.body.postalCode = getComponent(['postal_code']);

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
                const provinceName = getComponent([
                    'administrative_area_level_1',
                    'administrative_area_level_2'
                ]);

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
        afterUpdateT(e) {
            this.body.city = e.city;
            this.body.postalCode = e.name;
        },
        convertTimeStringToNumber(timeString) {
            if (typeof timeString !== "string") {
                throw new Error("Input must be a string");
            }
            const numericTime = parseInt(timeString.replace(":", ""), 10);
            return numericTime;
        },
        submit() {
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
    },
};
</script>