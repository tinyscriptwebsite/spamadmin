<template>
  <v-dialog v-model="dialog" max-width="450">
    <template v-slot:activator="{ on, attrs }">
      <v-speed-dial bottom right absolute class="ma-15">
        <template v-slot:activator>
          <v-btn color="blue darken-2" dark fab v-bind="attrs" v-on="on">
            <v-icon> {{ mdiPlus }} </v-icon>
          </v-btn>
        </template>
      </v-speed-dial>
    </template>
    <v-card rounded="xl" class="pa-4">
      <div class="d-flex align-center justify-space-between">
        <v-card-title>Contacts</v-card-title>
        <v-card-title>{{ items.length }}</v-card-title>
      </div>
      <v-divider />
      <loading-card v-if="loading" />
      <v-list v-else>
        <contact-list-item
          v-for="item in items"
          :key="item._id"
          :item="item"
          @update="afterSelectContact"
        />
      </v-list>
    </v-card>
  </v-dialog>
</template>
<script>
import { mdiChevronRight, mdiPlus } from "@mdi/js";
import ContactListItem from "./ContactListItem.vue";
export default {
  components: { ContactListItem },
  data() {
    return {
      mdiPlus,
      mdiChevronRight,
      dialog: false,
      loading: false,
      items: [],
    };
  },
  watch: {
    dialog(newVal) {
      if (newVal) this.getData();
    },
  },
  methods: {
    afterSelectContact(e) {
      this.$emit("update", e);
      this.dialog = false;
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/chat/contacts?page=1&limit=500&fields=fullName,lastName,role,isLive`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.items = response.data.data;
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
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
