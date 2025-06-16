<template>
  <v-dialog v-model="dialog" fullscreen>
    <template v-slot:activator="{ on, attrs }">
      <v-btn large depressed v-bind="attrs" v-on="on" class="blue d-table ms-auto white--text rounded-lg"><i
          class="fas fa-plus me-1"></i> Create Order</v-btn>
    </template>
    <v-card class="pa-10" rounded="xl">
      <div class="pa-10">
        <div class="co-header mb-3 pb-3 border-bottom">
          <div class="row align-items-center">
            <div class="col-md-6">
              <p class="co-title-1">Add Order</p>
            </div>
            <div class="col-md-6 text-end">
              <a class="btn-bordered-1 me-2 d-inline-block" @click="dialog = false"><i class="fas fa-times me-1"></i>
                Close</a>
              <v-btn class="btn-blue-1 blue white--text d-inline-block" @click="submit" :loading="loading" large
                depressed><i class="fas fa-save me-1"></i> Save</v-btn>
            </div>
          </div>
        </div>
        <div class="d-flex align-center justify-space-between">
          <p class="co-title-2 mb-3">Client Details</p>
          <div class="d-flex align-center">
            <input type="checkbox" v-model="isCollection" class="me-2" />
            <p class="fw-medium">Order Collection</p>
          </div>
        </div>

        <form action="" class="row g-3">
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">First Name</label>
              <input v-model="client.fullName" type="text" class="form-control shadow-none"
                placeholder="Enter Full Name" />
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Last Name</label>
              <input v-model="client.lastName" type="text" class="form-control shadow-none"
                placeholder="Enter Full Name" />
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
          <div class="col-md-6" v-if="!isCollection">
            <div class="form-group">
              <label class="fw-semibold" for="">Home Address</label>
              <auto-complete-google id="address" :defaultValue="client.address" placeholder="Enter Home address"
                @update="
                  (e) => {
                    client.address = e;
                  }
                " />
            </div>
          </div>
          <div class="col-md-6" v-else>
            <div class="form-group">
              <label class="fw-semibold">Home Address</label>
              <!-- Dynamically switch input type -->
              <component :is="isCollection ? 'input' : 'auto-complete-google'" v-bind="isCollection ? {
                type: 'text',
                class: 'form-control shadow-none',
                placeholder: 'Enter Home address',
                value: client.address,
                onInput: e => client.address = e
              } : {
                id: 'address',
                defaultValue: client.address,
                placeholder: 'Enter Home address',
                onUpdate: e => client.address = e
              }" />
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">City</label>
              <input type="text" v-model="client.city" class="form-control shadow-none" placeholder="Enter City" />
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

              <!-- If isCollection is true, show input -->
              <input v-if="isCollection" v-model="client.country" type="text"
                class="form-control select-control-1 shadow-none" placeholder="Enter Country" />

              <!-- Else show dropdown -->
              <select v-else v-model="client.country" class="form-control select-control-1 shadow-none" name="country"
                id="countries">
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

              <!-- If isCollection is true, show input -->
              <input v-if="isCollection" v-model="client.province" type="text"
                class="form-control select-control-1 shadow-none" placeholder="Enter Province" />

              <!-- Else show dropdown -->
              <select v-else v-model="client.province" class="form-control select-control-1 shadow-none" name="province"
                id="province1">
                <option value="">Select Province</option>
                <option v-for="province in proviances" :key="province.state_code" :value="province.state_code">
                  {{ province.name }}
                </option>
              </select>
            </div>
          </div>

          <!-- <div class="col-md-6">
            <div class="form-group">
              <label class="fw-semibold" for="">Country</label>
              <select v-model="client.country" class="form-control select-control-1 shadow-none" name="country"
                id="countries">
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
              <select v-model="client.province" class="form-control select-control-1 shadow-none" name="province"
                id="province1">
                <option v-for="province in proviances" :key="province.state_code" :value="province.state_code">
                  {{ province.name }}
                </option>
              </select>
            </div>
          </div> -->
        </form>
        <v-row>
          <v-col cols="12" sm="6">
            <add-order-product-info @update="afterSelectPackage" :isCollection='isCollection' :order="order" />
          </v-col>
          <v-col cols="12" sm="6">
            <ClinetAndOrderSuggest v-if="isCollection" :fullName="client.fullName" :lastName="client.lastName"
              :phone="client.phone" @client-selected="onClientSelected" @order-selected="onOrderSelected" />

            <driver-suggest v-else :key="driverSuggestKey" v-if="clientId || client.postalCode"
              :postalCode="client.postalCode" @update="afterSelectDriver" />
          </v-col>

        </v-row>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import { orderProvinces, countriesList } from '../utils/tyeps';
import ClinetAndOrderSuggest from './ClinetAndOrderSuggest.vue';

export default {
  data() {
    return {
      dialog: false,
      loading: false,
      driverSuggestKey: 1,
      proviances: [],
      countries: [],
      isCollection: false,
      order: null,
      client: {
        fullName: undefined,
        address: "",
        city: undefined,
        province: undefined,
        country: undefined,
        postalCode: "",
        phone: undefined,
      },
      driver: undefined,
      clientId: undefined,
    };
  },
  mounted() {
    this.countries = countriesList;
  },
  watch: {
    "client.country"(newVal) {
      this.proviances = orderProvinces.filter((province) => province.country_code === newVal);
    }
  },
  methods: {
    onOrderSelected({ order }) {
      if (!order) return;
      console.log("order,", order.product)
      this.order = order
      this.selectedProduct = order.product._id
      this.selectedPackage = order.package;

      this.afterSelectPackage({
        product: this.selectedProduct,
        package: this.selectedPackage,
      });
    },
    afterSelectPackage(e) {
      this.selectedPackage = e.package;
      this.selectedProduct = e.product;
    },
    onClientInput(event) {
      this.client.fullName = event?.customer?.fullName;
      this.client.phone = event?.customer?.phone;
      this.client.lastName = event?.customer?.lastName;
    },
    afterSelectDriver(event) {
      this.driver = event;
    },
    afterFindClient(event) {
      if (event.customer) {
        this.clientId = event?.customer?._id;
        this.driverSuggestKey += 1;
        this.client.fullName = event?.customer?.fullName;
        this.client.address = event?.customer?.address;
        this.client.city = event?.customer?.city;
        this.client.province = event?.customer?.province;
        this.client.country = event?.customer?.country;
        this.client.postalCode = event?.customer?.postalCode;
        this.client.phone = event?.customer?.phone;
      }
    },

    onClientSelected({ client }) {
      if (client) {
        this.clientId = client._id;
        this.client.fullName = client.fullName;
        this.client.lastName = client.lastName;
        this.client.phone = client.phone;
        this.client.address = client.address;
        this.client.city = client.city;
        this.client.province = client.province;
        this.client.country = client.country;
        this.client.postalCode = client.postalCode;

      } else {
        // clear if no client selected
        this.client = {
          fullName: undefined,
          address: "",
          city: undefined,
          province: undefined,
          country: undefined,
          postalCode: "",
          phone: undefined,
        };
        this.clientId = undefined;
      }
    },
    // onOrderSelected({ order }) {
    //   this.afterSelectPackage({
    //     product: order.product,
    //     package: order.packages, // assuming 'packages' is an array of full objects
    //   });
    //   // this.selectedPackage = e.package;
    //   this.selectedProduct = order.product.name;
    //   console.log("Order selected:", order);
    //   // this.selectedOrder = order;
    // },
    submit() {
      this.loading = true;
      const body = {
        product: this.selectedProduct,
        package: this.selectedPackage,
        clientDocument: this.client,
        isCollection: this.isCollection,
        _id: this.order?._id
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
  },
};
</script>
