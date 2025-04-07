<template>
  <v-bottom-sheet v-model="sheet" max-width="350" class="rounded-xl">
    <template v-slot:activator="{ on, attrs }">
      <v-list-item
        v-bind="attrs"
        v-on="on"
        class="rounded-xl grey lighten-5"
        active-class="red"
      >
        <v-list-item-title>{{ title }}</v-list-item-title>
      </v-list-item>
    </template>
    <v-sheet class="text-center pt-5 rounded-t-xl" height="130px">
      <v-form v-model="valid" ref="formUpdateProfile" @submit.prevent="updateInfo">
        <div class="px-4">
          <v-file-input
            v-if="!loading"
            :loading="loading"
            v-model="file"
            outlined
            show-size
            class="rounded-xl"
            hide-details
            prepend-icon=""
            persistent-hint
            persistent-placeholder
            :rules="rules"
            counter
            accept="image/png, image/jpeg"
            placeholder="Pick an image"
            label="Image"
          >
            <template v-slot:selection="{ index, text }">
              <v-chip v-if="index < 2" color="deep-purple accent-4" dark label small>
                {{ text }}
              </v-chip>

              <span
                v-else-if="index === 2"
                class="text-overline grey--text text--darken-3 mx-2"
              >
                +{{ file.length - 2 }} File(s)
              </span>
            </template></v-file-input
          >
          <v-progress-linear
            color="amber"
            height="60"
            class="rounded-xl"
            :value="progress"
            v-else
          >
            <template v-slot:default="{ value }">
              <strong>{{ Math.ceil(value) }}%</strong>
            </template>
          </v-progress-linear>
        </div>
      </v-form>
    </v-sheet>
  </v-bottom-sheet>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      default: "Upload Male default",
    },
    url: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      sheet: false,
      loading: false,
      valid: false,
      rules: [
        (value) =>
          !value || value.size < 10000000 || "File size should be less than 10 MB!",
      ],
      file: undefined,
      progress: 0,
    };
  },
  watch: {
    sheet(newVal) {
      this.progress = 0;
    },
    file() {
      if (this.file) {
        if (this.file.size > 10000000)
          return this.$root.Notification.error("File size should be less than 10 MB!");
        this.updateInfo();
      }
    },
  },
  methods: {
    updateInfo() {
      this.$refs.formUpdateProfile.validate();
      if (!this.valid) return;
      this.loading = true;
      const formData = new FormData();
      formData.append("file", this.file);
      this.$axios({
        url: this.url,
        method: "PATCH",
        data: formData,
        onUploadProgress: (progressEvent) => {
          this.progress = ((progressEvent.loaded / progressEvent.total) * 100).toFixed(0);
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$root.Notification.success("File has been uploaded");
            this.$emit("update", response.data.data);
            this.sheet = false;
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          else this.$root.Notification.error(e.response.data);
        });
    },
  },
};
</script>
