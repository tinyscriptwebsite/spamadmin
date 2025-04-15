<template>
  <v-dialog max-width="350">
    <template v-slot:activator="{ on, attrs }">
      <v-btn v-bind="attrs" v-on="on" class="blue white--text rounded-lg" depressed>
        License</v-btn
      >
    </template>
    <v-card class="pa-4">
      <v-card-title>Current Front & Back</v-card-title>
      <v-divider />
      <v-row>
        <v-col cols="6" class="mt-0 pt-0">
          <v-subheader>Front</v-subheader>
          <v-img v-if="front" contain :src="'http://api.spamadmin.cloud/files/' + front">
            <template v-slot:placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-progress-circular
                  indeterminate
                  color="grey lighten-5"
                ></v-progress-circular>
              </v-row> </template
          ></v-img>
          <v-img v-else src="/images/user-placeholder.webp">
            <template v-slot:placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-progress-circular
                  indeterminate
                  color="grey lighten-5"
                ></v-progress-circular>
              </v-row> </template
          ></v-img>
        </v-col>
        <v-col cols="6" class="mt-0 pt-0">
          <v-subheader>Back</v-subheader>
          <v-img v-if="back" contain :src="'http://api.spamadmin.cloud/files/' + back">
            <template v-slot:placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-progress-circular
                  indeterminate
                  color="grey lighten-5"
                ></v-progress-circular>
              </v-row> </template
          ></v-img>
          <v-img v-else src="/images/user-placeholder.webp">
            <template v-slot:placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-progress-circular
                  indeterminate
                  color="grey lighten-5"
                ></v-progress-circular>
              </v-row> </template
          ></v-img>
        </v-col>
      </v-row>
      <v-divider />

      <div>
        <upload-file
          title="Select Driver Front Side"
          :url="`/api/v1/customer/driver-license-card-front/${this.driver}`"
          @update="afterUploadFrontSide"
        />
        <upload-file
          title="Select Driver Back Side"
          :url="`/api/v1/customer/driver-license-card-back/${this.driver}`"
          @update="afterUploadBackSide"
        />
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    driver: {
      type: String,
      default: "",
    },
    currentFrontSide: {
      type: String,
      default: "",
    },
    currentBackSide: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      front: "",
      back: "",
    };
  },
  created() {
    this.front = this.currentFrontSide;
    this.back = this.currentBackSide;
  },
  methods: {
    afterUploadFrontSide(e) {
      this.front = e;
    },
    afterUploadBackSide(e) {
      this.back = e;
    },
  },
};
</script>
