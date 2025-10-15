<template>
  <div>
    <v-btn
      v-if="showingStyle === 'showWithText'"
      class="black--text border-black border me-1 rounded-lg d-inline-flex align-items-center font-weight-bold py-5"
      style="border: 1px solid black !important"
      color="transparent"
      depressed
      @click="drawer = true"
      title="All Notes"
    >
      <img
        src="/images/note-icon.svg"
        alt="complaint"
        width="24"
        height="24"
        class="me-2"
      />
      <span class="font-weight-medium"> All Notes</span>
    </v-btn>

    <v-btn
      v-if="showingStyle === 'normal'"
      class="black--text me-1 d-inline-flex rounded-lg py-5 align-items-center justify-content-center position-relative font-weight-bold"
      depressed
      color="transparent"
      style="border: 1px solid black !important"
      @click="drawer = true"
      title="Notes"
    >
      <img src="/images/note-icon.svg" alt="complaint" width="24" height="24" />
      <!-- <span class="font-weight-medium"> Notes</span> -->
      <div
        v-if="items.length"
        class="bg-white shadow rounded-circle text-black d-flex align-items-center justify-content-center position-absolute"
        style="
          top: -1.3rem;
          right: -1.3rem;
          width: 22px;
          height: 22px;
          font-size: 0.8rem;
        "
      >
        <p class="mb-0">{{ items.length }}</p>
      </div>
    </v-btn>

    <v-btn
      v-if="showingStyle === 'icon'"
      icon
      color="transparent"
      class="me-1 rounded-lg py-5"
      @click="drawer = true"
      title="View Notes"
    >
      <img src="/images/note-icon.svg" width="20" height="20" alt="complaint" />
    </v-btn>
    <v-navigation-drawer
      :hide-overlay="false"
      v-model="drawer"
      fixed
      right
      width="550"
      app
    >
      <div class="slider-1 active">
        <div class="charts-header mb-3">
          <p class="charts-title-1 d-flex align-items-center">
            <img
              src="/images/complaint-icon-2.svg"
              width="20"
              height="20"
              alt="Blocked"
              class="me-2"
            />
            Notes <span class="px-1">({{ items.length }})</span>
          </p>
          <div>
            <create-complaint
              v-if="data"
              @update="getData"
              :driver="data?.driver?._id"
              :creator="data?.creator?._id"
              :client="data?.client?._id"
              :currentDriverName="
                data?.driver?.fullName + ' ' + data?.driver?.lastName
              "
              :orderId="data?.orderId"
              :order="data?._id"
            />
            <v-btn
              depressed
              title="Edit Order"
              @click="drawer = false"
              style="
                border: 1px solid black !important;
                min-width: 45px;
                padding-inline: 8px;
              "
              color="transparent"
              class="border-black transparent border black--text rounded-lg ml-1"
            >
              <i class="fas fa-times fa-xl"></i>
            </v-btn>
          </div>
        </div>
        <!-- Tabs for different notification types -->
        <v-tabs
          v-model="activeTab"
          background-color="transparent"
          color="primary"
          grow
        >
          <v-tab>Dispatcher</v-tab>
          <v-tab>Driver</v-tab>
        </v-tabs>
        <loading-card v-if="loading" />
        <!-- General Notifications Tab -->
        <div v-else-if="activeTab === 0" class="my-5">
          <div
            v-if="
              items.filter(
                (item) =>
                  item.complaintByText.includes('Creator') ||
                  item.complaintByText.includes('Dispatcher')
              ).length > 0
            "
            v-for="item in items.filter(
              (item) =>
                item.complaintByText.includes('Creator') ||
                item.complaintByText.includes('Dispatcher')
            )"
            :key="item._id"
          >
            <div
              class="complaint-item mb-3 text-decoration-none text-black d-block"
            >
              <div class="d-flex align-start justify-space-between flex-row">
                <p class="fw-semibold">{{ item.complaintByText || "-" }}</p>
                <small
                  >{{ formatTime(item.createdAt, "ddd MMM DD YYYY") }}
                  <br />
                  {{ formatTime(item.createdAt, "hh:mm A") }}
                  <br />
                  {{ $timeAgo.format(new Date(item.createdAt)) }}
                </small>
              </div>
              <p
                class="text-1 text-left my-1"
                v-html="convertText(item.description)"
              ></p>
            </div>
          </div>
          <p class="text-left" v-else>No complaint here yet...</p>
        </div>

        <div v-else-if="activeTab === 1" class="my-5">
          <div
            v-if="
              items.filter((item) => item.complaintByText.includes('Driver'))
                .length > 0
            "
            v-for="item in items.filter((item) =>
              item.complaintByText.includes('Driver')
            )"
            :key="item._id"
          >
            <div
              class="complaint-item mb-3 text-decoration-none text-black d-block"
            >
              <div class="d-flex align-start justify-space-between flex-row">
                <p class="fw-semibold">{{ item.complaintByText || "-" }}</p>
                <small
                  >{{ formatTime(item.createdAt, "ddd MMM DD YYYY hh:mma") }}
                  <br />
                  {{ formatTime(item.createdAt, "hh:mm A") }}
                  <br />
                  {{ $timeAgo.format(new Date(item.createdAt)) }}
                </small>
              </div>
              <p
                class="text-1 text-left my-1"
                v-html="convertText(item.description)"
              ></p>
            </div>
          </div>
          <p class="text-left" v-else>No complaint here yet...</p>
        </div>
      </div>
    </v-navigation-drawer>
    <div v-if="drawer" @click="drawer = false" class="backdrop"></div>
  </div>
</template>

<script>
import { formatTime } from "~/utils/utils";
import { mdiCommentQuestionOutline } from "@mdi/js";

export default {
  props: {
    showingStyle: {
      type: String,
      default: "normal",
    },
    defaultQuery: {
      type: String,
      default: "",
    },
    data: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      mdiCommentQuestionOutline,
      drawer: false,
      activeTab: 0,
      formatTime,
      loading: false,
      items: [],
    };
  },
  created() {
    this.getData();
  },
  watch: {
    drawer(newVal) {
      if (newVal) this.getData();
    },
  },
  methods: {
    convertText(text) {
      return text.replace(/(?:\r\n|\r|\n)/g, "<br />");
    },
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/complaint${this.defaultQuery}`,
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
