<template>
    <div>
        <!-- Use a named slot for the trigger button -->
        <slot name="trigger" :openDrawer="openDrawer">
            <!-- Fallback if no slot is provided -->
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
                                <!-- <div class="ado-package-item-right">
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
                                </div> -->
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
</script>