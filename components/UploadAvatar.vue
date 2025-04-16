<template>
  <v-dialog max-width="350">
    <template v-slot:activator="{ on, attrs }">
      <v-btn v-bind="attrs" v-on="on" class="grey white--text" icon>
        <v-icon>mdi-pen</v-icon>
      </v-btn>
    </template>
    <v-card class="pa-4 d-flex align-center justify-center flex-column">
      <v-avatar size="128">
        <v-img v-if="avatar" contain :src="'http://api.spamadmin.cloud/files/' + avatar">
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
      </v-avatar>
      <upload-file
        title="Select Your Avatar"
        :url="`/api/v1/customer/avatar/${this.id}`"
        @update="afterUploadAvatar"
      />
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
    avatar: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      currentAvatar: "",
    };
  },
  created() {
    this.currentAvatar = this.avatar;
  },
  methods: {
    afterUploadAvatar(e) {
      this.avatar = e;
    },
  },
};
</script>
