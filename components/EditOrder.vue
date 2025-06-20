<!-- <template>
    <div>
        Use a named slot for the trigger button
        <slot name="trigger" :openDrawer="openDrawer">
            Fallback if no slot is provided
            <a @click="drawer = true" class="text-link-1 opacity-75">View</a>
        </slot>
        <v-navigation-drawer v-model="drawer" fixed right width="1300" app>
            <div class="active" id="nc-timeline">
                <div class="co-slider active text-start">
                    <div class="co-header mb-3 pb-3 border-bottom">
                        <div class="row align-items-center">
                            <div class="col-md-6">
                                <p class="co-title-1 text-start">Edit Order</p>
                            </div>
                            <div class="col-md-6 text-end">
                                <a @click="drawer = false" class="co-closer btn-bordered-1 me-2 d-inline-block"><i
                                        class="fas fa-times me-1"></i> Close</a>
                                <a @click="saveForm" class="btn-blue-1 me-1 d-inline-block white--text"><i
                                        class="fas fa-save me-1"></i>
                                    Save</a>
                            </div>
                        </div>
                    </div>
                    <p class="co-title-2 mb-3">Client Details</p>
                    <form class="row g-3">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Full Name</label>
                                <input v-model="order.client.fullName" type="text" class="form-control shadow-none"
                                    placeholder="Enter Full Name">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Phone Number</label>
                                <div class="input-group ao-input-group">
                                    <input v-model="order.client.phoneNumber" type="text"
                                        class="form-control shadow-none" placeholder="Enter Phone Number">
                                </div>
                            </div>
                        </div>
                        <div class="col-md-12">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Home Address</label>
                                <input v-model="order.client.address" type="text" class="form-control shadow-none"
                                    placeholder="Enter Home Address">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">City</label>
                                <input v-model="order.client.city" type="text" class="form-control shadow-none"
                                    placeholder="Enter City">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Postal Code</label>
                                <input v-model="order.client.postalCode" type="text" class="form-control shadow-none"
                                    placeholder="Enter Postal Code">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Country</label>
                                <select v-model="order.client.country"
                                    class="form-control select-control-1 shadow-none">
                                    <option value="">Select Country</option>
                                    <option v-for="(name, code) in countries" :key="code" :value="code">{{ name }}
                                    </option>
                                </select>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="fw-semibold" for="">Province</label>
                                <select v-model="order.client.province" class="form-control shadow-none">
                                    <option value="">Select Province</option>
                                    <option v-for="(province, code) in provinces" :value="code">{{ province }}</option>
                                </select>
                            </div>
                        </div>
                    </form>
                    <p class="co-title-2 mt-4 mb-2">Packages</p>
                    <div class="row g-3">
                        <div class="col-md-6" v-for="pkg in order.packages" :key="pkg._id">
                            <label class="ado-package-item">
                                <div class="ado-package-item-left"></div>
                                <div class="ado-package-item-center">
                                    <p class="ado-package-price">${{ pkg.amount }}</p>
                                    <small v-if="pkg.description" class="fw-semibold mt-1 d-table">{{ pkg.description
                                        }}</small>
                                </div>
                                <div class="ado-package-item-right">
                                    <a @click="decrementPackage(pkg)"
                                        class="ado-package-btn-1 ado-package-btn-1-decrease">
                                        <i class="fas fa-minus"></i>
                                    </a>
                                    <div class="input-group ado-package-item-input-group">
                                        <input type="text" v-model="pkg.quantity"
                                            @change="updatePackageQuantity(pkg, $event.target.value)"
                                            class="form-control shadow-none px-3 ado-package-item-input"
                                            aria-label="Quantity">
                                        <select v-model="pkg.measure"
                                            class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                                            aria-label="Measure">
                                            <option value="gm">gm</option>
                                            <option value="kg">kg</option>
                                        </select>
                                    </div>
                                    <a @click="incrementPackage(pkg)"
                                        class="ado-package-btn-1 ado-package-btn-1-increase">
                                        <i class="fas fa-plus"></i>
                                    </a>
                                </div>
                            </label>
                        </div>
                    </div>
                    <p class="co-title-2 mt-4 mb-2">Driver</p>
                    <div class="ado-drivers-list">
                        <label class="ado-driver-item">
                            <input type="checkbox" :v-model="true" class="ado-driver-check">
                            <div class="ado-driver-item-left">
                                <div class="ado-driver-dp-holder">
                                    <img :src="order.driver.avatar || '/images/dp-2.webp'"
                                        class="object-fit-cover w-100 h-100">
                                </div>
                                <div class="ado-driver-cntnt-holder">
                                    <p class="ado-driver-name1 mb-1">
                                        {{ order.driver.fullName }}
                                        <span :class="['badge', 'ms-2', statusBadgeClass(order.driver.isOnline)]">{{
                                            order.driver.isOnline ? 'Online' : 'Offline' }}</span>
                                    </p>
                                    <p class="ado-driver-areacode1">Area Code: <strong>{{ getAreaCode(order.driver)
                                    }}</strong>
                                    </p>
                                </div>
                            </div>
                        </label>
                    </div>
                </div>
            </div>
        </v-navigation-drawer>
        <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
    </div>
</template>


<script>
import { countriesList, provincesList } from '~/utils/tyeps';

export default {
    props: {
        id: {
            type: String,
            default: ""
        }
    },
    data() {
        return {
            drawer: false,
            order: {
                client: {
                    fullName: "",
                    phoneNumber: "",
                    address: "",
                    city: "",
                    postalCode: "",
                    country: "",
                    province: ""
                },
                packages: [
                    { id: 1, selected: false, price: 50, quantity: 0.40, measure: "gm" },
                ],
                driver:
                    { _id: 1, selected: false, fullName: "Driver 1", isOnline: true, workingArea: ["M2N-3x1"], avatar: "images/dp-2.webp" },

            },
            loading: false
        };
    },
    computed: {
        statusBadgeClass() {
            return (isOnline, isLive) => {
                return {
                    'badge-green-1': isOnline,
                    'badge-red-1': !isOnline,
                };
            };
        },
        countries() {
            return countriesList.reduce((obj, country) => {
                obj[country.code] = country.name;
                return obj;
            }, {});
        },
        provinces() {
            return provincesList.reduce((obj, country) => {
                obj[country.code] = country.name;
                return obj;
            }, {});
        },
    },
    mounted() {
        this.getData();
    },
    methods: {
        getAreaCode(driver) {
            return driver.workingArea.map((code) => code).join(", ");
        },
        openDrawer() {
            this.drawer = true;
        },
        saveForm() {
            this.loading = true;
            delete this.order.client.phoneNumber
            this.$axios({
                url: `/api/v1/customer/${this.$route.params.id}`,
                method: "patch",
                data: this.order.client
            })
                .then((response) => {
                    this.loading = false;
                    if (response.data.status) {
                        this.$root.Notification.success("Order updated successfully");
                        this.drawer = false;
                        this.$emit('order-updated');
                        location.reload();
                    } else if (response.data.message) {
                        this.$root.Notification.error(response.data.message);
                    }
                })
                .catch((e) => {
                    this.loading = false;
                    if (e?.response?.data?.message) {
                        this.$root.Notification.error(e.response.data.message);
                    }
                });
        },
        getData() {
            this.loading = true;
            this.$axios({
                url: `/api/v1/order/${this.id}`,
                method: "get",
            })
                .then((response) => {
                    this.loading = false;
                    if (response.data.status) {
                        const data = response.data.data;
                        this.order.client = {
                            fullName: data.client?.fullName || "",
                            phoneNumber: data.client?.phone || "",
                            address: data.client?.address || "",
                            city: data.client?.city || "",
                            postalCode: data.client?.postalCode || "",
                            country: data.client?.country || "",
                            province: data.client?.province || "",
                        };
                        this.order.driver = data.driver
                        if (data.package) {
                            this.order.packages = [data.package]
                        }
                    } else if (response.data.message) {
                        this.$root.Notification.error(response.data.message);
                    }
                })
                .catch((e) => {
                    this.loading = false;
                    if (e?.response?.data?.message) {
                        this.$root.Notification.error(e.response.data.message);
                    }
                });
        },
        updatePackageQuantity(pkg, value) {
            pkg.quantity = parseFloat(value) || 0;
        },
        incrementPackage(pkg) {
            pkg.quantity = (parseFloat(pkg.quantity) || 0) + 0.1;
        },
        decrementPackage(pkg) {
            const newValue = (parseFloat(pkg.quantity) || 0) - 0.1;
            pkg.quantity = newValue > 0 ? newValue : 0;
        },
        selectDriver(driver) {
            this.order.drivers.forEach(d => {
                d.selected = d.id === driver.id;
            });
        }
    }
};
</script> -->




<template>
    <v-dialog v-model="dialog" fullscreen>
        <template v-slot:activator="{ on, attrs }">
            <!-- <v-btn outlined large depressed v-bind="attrs" v-on="on"
                class="btn-blue-bordered-1 d-inline-block co-slider-opener mx-1">Edit
                Order</v-btn> -->
            <v-btn outlined large depressed v-bind="attrs" v-on="on"
                class="btn-blue-bordered-1 d-inline-block co-slider-opener mx-1">Edit Order</v-btn>
        </template>
        <v-card class=" pa-10" rounded="xl">
            <div class="pa-10">
                <div class="co-header mb-3 pb-3 border-bottom">
                    <div class="row align-items-center">
                        <div class="col-md-6">
                            <p class="co-title-1">Edit Order</p>
                        </div>
                        <div class="col-md-6 text-end">
                            <a class="btn-bordered-1 me-2 d-inline-block" @click="dialog = false"><i
                                    class="fas fa-times me-1"></i>
                                Close</a>
                            <v-btn class="btn-blue-1 blue white--text d-inline-block" @click="submit" :loading="loading"
                                large depressed><i class="fas fa-save me-1"></i> Save</v-btn>
                        </div>
                    </div>
                </div>
                <div class="d-flex align-center justify-space-between">
                    <p class="co-title-2 mb-3">Client Details</p>
                </div>

                <form action="" class="row g-3">
                    <div class="col-md-6">
                        <div class="form-group" style="position: relative;">
                            <label class="fw-semibold" for="">First Name</label>
                            <input v-model="client.fullName" type="text" class="form-control shadow-none"
                                placeholder="Enter Full Name"
                                @focus="showClientSuggestions = clientSuggestions.length > 0"
                                @blur="hideSuggestionsWithDelay()" />

                            <div v-if="showClientSuggestions" class="client-suggestions-dropdown">
                                <div v-if="isFetchingClients" class="suggestion-item">
                                    Loading...
                                </div>
                                <div v-else>
                                    <div v-for="client in clientSuggestions" :key="client._id" class="suggestion-item"
                                        @mousedown.prevent="selectClient(client)">
                                        {{ client.fullName }} {{ client.lastName }} - {{ client.phone }}
                                    </div>
                                    <div v-if="clientSuggestions.length === 0" class="suggestion-item">
                                        No clients found
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="fw-semibold" for="">Last Name</label>
                            <input v-model="client.lastName" type="text" class="form-control shadow-none"
                                placeholder="Enter Last Name" />
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="fw-semibold" for="">Phone Number</label>
                            <div class="input-group ao-input-group">
                                <input v-model="client.phone" type="text" class="form-control shadow-none"
                                    placeholder="Enter Phone Number" />
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="fw-semibold" for="">Home Address</label>
                            <auto-complete-google id="address" :defaultValue="client.address"
                                placeholder="Enter Home address" @update="
                                    (e) => {
                                        client.address = e;
                                    }
                                " @updateT="afterUpdateT" />
                        </div>
                    </div>

                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="fw-semibold" for="">City</label>
                            <input type="text" v-model="client.city" class="form-control shadow-none"
                                placeholder="Enter City" />
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="fw-semibold" for="">Postal Code</label>
                            <input type="text" v-model="client.postalCode" class="form-control shadow-none"
                                placeholder="Enter Postal Code" />
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="fw-semibold" for="">Country</label>
                            <select v-model="client.country" class="form-control select-control-1 shadow-none"
                                name="country" id="countries">
                                <option value="">Select Country</option>
                                <option v-for="country in countries" :key="country.code" :value="country.code">
                                    {{ country.name }}
                                </option>
                            </select>
                        </div>
                    </div>

                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="fw-semibold" for="">Province</label>
                            <select v-model="client.province" class="form-control select-control-1 shadow-none"
                                name="province" id="province1">
                                <option value="">Select Province</option>
                                <option v-for="province in proviances" :key="province.state_code"
                                    :value="province.state_code">
                                    {{ province.name }}
                                </option>
                            </select>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="border rounded px-3 py-4 h-100">
                            <div class="row">
                                <div class="col-6">
                                    <p class="ado-package-price">Unpaid Collection</p>
                                </div>
                                <div class="col-6 text-end">
                                    <p class="ado-package-price">${{ unpaidCollection }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="border rounded px-3 py-2 h-100">
                            <div class="row align-items-center">
                                <div class="col-6">
                                    <p class="ado-package-price">Assign Collection</p>
                                </div>
                                <div class="col-6 text-end">
                                    <div class="d-flex align-items-center">
                                        <a href="javascript:"
                                            @click="() => { if (payingCollection > 0) payingCollection -= 10 }"
                                            class="ado-package-btn-1 ado-package-btn-1-decrease me-2"><i
                                                class="fas fa-minus"></i></a>
                                        <div class="input-group ado-package-item-input-group">
                                            <div class="input-group-text border-dark-subtle border-end-0">
                                                <p class="fw-semibold">$</p>
                                            </div>
                                            <input type="text" v-model="payingCollection"
                                                class="form-control shadow-none px-3 ado-package-item-input border-dark-subtle"
                                                placeholder="Enter Amount">
                                        </div>
                                        <a href="javascript:"
                                            @click="() => { if (payingCollection < unpaidCollection) payingCollection += 10 }"
                                            class=" ado-package-btn-1 ado-package-btn-1-increase ms-2"><i
                                                class="fas fa-plus"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
                <v-row>
                    <v-col cols="12" sm="6">
                        <p class="co-title-2">Products</p>
                        <div v-for="(entry, index) in productEntries" :key="index" class="mb-4">
                            <add-order-product-info :ref="`productEntry_${index}`"
                                @update="(data) => updateProductEntry(index, data)"
                                @remove="() => removeProductEntry(index)" 
                                :productData="entry"
                                :showRemove="productEntries.length > 1" />
                        </div>
                        <v-btn class="btn-blue-1 blue white--text" @click="addProductEntry" :loading="loading" large
                            depressed><i class="fas fa-save me-1"></i>Add Product</v-btn>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <driver-suggest :key="driverSuggestKey" :postalCode="client.postalCode"
                            @update="afterSelectDriver" />
                    </v-col>

                </v-row>
            </div>
        </v-card>
    </v-dialog>
</template>

<script>
import { orderProvinces, countriesList } from '../utils/tyeps';
import _ from 'lodash';
export default {
    name: "EditOrder",
    props: {
        orderData: {
            type: Object,
            required: true,
        },
    },
    data() {
        return {
            dialog: false,
            loading: false,
            driverSuggestKey: 1,
            proviances: [],
            countries: [],
            products: [],
            isFetchingPostalData: false,
            postalCodeDebounce: null, // Add this line
            payingCollection: 0,
            unpaidCollection: 0,
            clientSuggestions: [],
            showClientSuggestions: false,
            isFetchingClients: false,
            clientSearchDebounce: null,
            client: {
                fullName: undefined,
                lastName: undefined, // Add this if missing
                address: "",
                city: undefined,
                province: undefined,
                country: undefined,
                postalCode: "",
                phone: undefined,
            },
            selectedProduct: [], // Add these if missing
            productEntries: [{
                product: null,
                package: null
            }],
            driver: undefined,
        };
    },
    created() {
        this.countries = countriesList;
    },
    watch: {
        "client.country"(newVal) {
            this.proviances = orderProvinces.filter((province) => province.country_code === newVal);
        },
        "client.postalCode": {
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
        // "client.fullName"(newVal) {
        //   if (newVal) this.findUnpaidCollection();
        // },
        // "client.lastName"(newVal) {
        //   if (newVal) this.findUnpaidCollection();
        // },
        // "client.phone"(newVal) {
        //   if (newVal) this.findUnpaidCollection();
        // },
        "client.fullName"(newVal) {
            if (newVal && newVal.length > 2) { // Only search when at least 3 characters are entered
                this.debouncedSearchClients(newVal);
            } else {
                this.clientSuggestions = [];
                this.showClientSuggestions = false;
            }
        },
        orderData: {
            immediate: true,
            handler(newVal) {
                if (newVal) {
                    this.populateForm(newVal);
                }
            },
        },
    },
    methods: {
        populateForm(order) {
            this.client = {
                fullName: order?.client?.fullName || "",
                lastName: order?.client?.lastName || "",
                phone: order?.client?.phone || "",
                address: order?.client?.address || "",
                city: order?.client?.city || "",
                postalCode: order?.client?.postalCode || "",
                country: order?.client?.country || "",
                province: order?.client?.province || "",
            };

            this.unpaidCollection = order.unpaidCollection || 0;
            this.payingCollection = order.payingCollection || 0;

            this.productEntries = (order.product || []).map((product, index) => {
                const pkg = order.package?.[index] || null;
                return {
                    product: product,
                    package: pkg,
                };
            })
            // .filter(entry => entry.product && entry.package); // only keep valid pairs

            this.driverSuggestKey = Date.now(); // reset driver component if needed
            console.log("test", this.productEntries)
        },
        addProductEntry() {
            this.productEntries.push({
                product: null,
                package: null
            });
        },
        removeProductEntry(index) {
            this.productEntries.splice(index, 1);
            this.updateSelectedProducts();
        },
        updateProductEntry(index, data) {
            this.productEntries[index] = {
                ...this.productEntries[index],
                ...data
            };
            console.log(this.productEntries)
            this.updateSelectedProducts();
        },

        updateSelectedProducts() {
            this.selectedProduct = this.productEntries
                .filter(entry => entry.product && entry.package)
                .map(entry => ({
                    product: entry.product,
                    package: entry.package
                }));
        },
        // Determine if we should fetch based on postal code length rules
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
            this.client.city = getComponent(['locality', 'sublocality', 'administrative_area_level_2', 'postal_town']);

            // Set postal code (in case the API corrected it)
            this.client.postalCode = getComponent(['postal_code']);

            // Set country
            const countryName = getComponent(['country']);
            if (countryName) {
                const country = this.countries.find(c =>
                    c.name.toLowerCase() === countryName.toLowerCase()
                );
                if (country) {
                    this.client.country = country.code;

                    // Update provinces list for the selected country
                    this.proviances = orderProvinces.filter(
                        province => province.country_code === country.code
                    );
                }
            }

            // Set province/state based on country
            if (this.client.country) {
                const provinceName = getComponent([
                    'administrative_area_level_1',
                    'administrative_area_level_2'
                ]);

                if (this.client.country === 'CA') {
                    // For Canada, find by state code (e.g., "ON")
                    const province = this.proviances.find(p =>
                        p.state_code === provinceName ||
                        p.name === provinceName
                    );
                    if (province) this.client.province = province.state_code;
                } else {
                    // For other countries, use the name
                    const province = this.proviances.find(p =>
                        p.name === provinceName ||
                        p.state_code === provinceName
                    );
                    if (province) this.client.province = province.state_code || province.name;
                }
            }

            // Set address
            if (result.formatted_address) {
                this.client.address = result.formatted_address;
            }
        },

        afterUpdateT(e) {
            this.client.city = e.city;
            this.client.postalCode = e.postalCode;
            this.client.country = this.countries.find((country) => country.name === e.country)?.code;
            this.client.province = this.proviances.find((province) => province.name === e.province)?.state_code;
        },
        afterSelectPackage(e) {
            this.selectedPackage = e.package;
            this.selectedProduct = e.product;
        },
        afterSelectDriver(event) {
            this.driver = event;
        },
        submit() {
            this.loading = true;
            const body = {
                product: this.selectedProduct,
                package: this.selectedPackage,
                clientDocument: this.client,
                payingCollection: this.payingCollection
            };
            if (this.driver) body.driver = this.driver;
            if (this.clientId) body.client = this.clientId;
            this.$axios({
                url: `/api/v1/order`,
                method: "post",
                data: body,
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
        debouncedSearchClients: _.debounce(function (searchTerm) {
            this.searchClients(searchTerm);
        }, 300),

        async searchClients(searchTerm) {
            if (!searchTerm) return;

            this.isFetchingClients = true;
            try {
                const response = await this.$axios({
                    url: `/api/v1/order/client-search`,
                    method: "post",
                    data: {
                        fullName: searchTerm
                    },
                });

                if (response.data.status) {
                    this.clientSuggestions = response.data.data || [];
                    this.showClientSuggestions = this.clientSuggestions.length > 0;
                }
            } catch (e) {
                console.error("Error fetching client suggestions:", e);
                this.clientSuggestions = [];
            } finally {
                this.isFetchingClients = false;
            }
        },

        selectClient(client) {
            // Prevent blur from hiding dropdown before click is processed
            this.showClientSuggestions = true;
            console.log(client)
            // Update all client fields
            this.unpaidCollection = client.totalUnpaidCollection || 0;
            this.client = {
                ...this.client,
                fullName: client.fullName || this.client.fullName,
                lastName: client.lastName || this.client.lastName,
                phone: client.phone || this.client.phone,
                address: client.address || this.client.address,
                city: client.city || this.client.city,
                province: client.province || this.client.province,
                country: client.country || this.client.country,
                postalCode: client.postalCode || this.client.postalCode
            };

            // Hide dropdown after small delay
            setTimeout(() => {
                this.clientSuggestions = [];
                this.showClientSuggestions = false;
            }, 200);

        },
        hideSuggestionsWithDelay() {
            setTimeout(() => {
                this.showClientSuggestions = false;
            }, 200);
        },
        findUnpaidCollection() {
            this.loading = true;
            this.$axios({
                url: `/api/v1/order/client-search`,
                method: "post",
                data: {
                    fullName: this.client.fullName,
                    lastName: this.client.lastName,
                    phone: this.client.phone,
                },
            })
                .then((response) => {
                    this.loading = false;
                    if (response.data.status) {
                        this.unpaidCollection = response.data.data.totalUnpaidCollection
                        this.client.fullName = response.data.data.fullName;
                        this.client.lastName = response.data.data.lastName;
                        this.client.phone = response.data.data.phone;
                    } else if (response.data.message) {
                        this.$root.Notification.error(response.data.message);
                    }
                })
                .catch((e) => {
                    this.loading = false;
                    if (e?.response?.data?.message)
                        this.$root.Notification.error(e.response.data.message);
                });
        },
    },
};
</script>

<style scoped>
.client-suggestions-dropdown {
    position: absolute;
    width: 100%;
    max-height: 200px;
    overflow-y: auto;
    background: white;
    border: 1px solid #ddd;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    z-index: 1000;
}

.suggestion-item {
    padding: 8px 12px;
    cursor: pointer;
    border-bottom: 1px solid #eee;
}

.suggestion-item:hover {
    background-color: #f5f5f5;
}

.form-group {
    position: relative;
}
</style>