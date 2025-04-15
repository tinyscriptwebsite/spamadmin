<template>
  <div>
    <v-btn
      text
      @click="drawer = true"
      class="black--text d-flex align-center justify-center"
      rounded
    >
      <div class="d-flex"><i class="fas fa-eye me-1"></i> View</div>
      <v-divider />
    </v-btn>
    <v-navigation-drawer v-model="drawer" fixed right width="450" app>
      <div class="charts-slider-1 active" id="nc-timeline">
        <div class="charts-header mb-3">
          <p class="charts-title-1">{{ title }}</p>
          <a @click="drawer = false" class="charts-closer" title="Close"
            ><i class="fas fa-times"></i
          ></a>
        </div>
        <div class="accordion cust-acc-1">
          <div v-for="(item, index) in items" :key="item._id" class="accordion-item">
            <button
              class="accordion-button shadow-none collapsed"
              type="button"
              data-bs-toggle="collapse"
              :data-bs-target="`#pq-acc-${index}`"
              aria-expanded="false"
              :aria-controls="`pq-acc-${index}`"
            >
              <div class="col-6">
                <p class="pq-title-1">{{ new Date(item._id).toDateString() }}</p>
              </div>
              <div class="col-6 text-end">
                <p class="pq-text-1 pe-4">{{ item.count }}</p>
              </div>
            </button>
            <div :id="`pq-acc-${index}`" class="accordion-collapse collapse" style="">
              <div class="accordion-body">
                <div v-for="user in item.users" :key="user._id" class="row mb-1">
                  <div class="col-12 py-0 my-0">
                    <p class="pq-title-2 py-0 my-0">
                      {{ user.fullName }} - At
                      {{
                        new Date(user.createdAt).toLocaleTimeString({ hourCycle: "h12" })
                      }}
                      by {{ user.creator?.role }} {{ user.creator?.fullName }}
                    </p>
                  </div>
                  <!-- <div class="col-1 text-end">
                    <p class="pq-text-2 pe-3"></p>
                  </div> -->
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: "",
    },
    items: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      drawer: false,
    };
  },
};
</script>
