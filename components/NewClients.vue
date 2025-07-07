<template>
  <v-card rounded="xl" class="p-3 h-100" flat>
    <div class="card-header-1 row">
      <div class="col-8">
        <p class="title-2">New Clients</p>
      </div>
      <div class="col-4">
        <nuxt-link to="/clients/all-clients"
          class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0">View All</nuxt-link>
      </div>
    </div>
    <div v-if="loading" class="h-100 d-flex align-center justify-center">
      <v-progress-circular indeterminate />
    </div>
    <div v-else>
      <v-card v-for="item in items" :key="item._id" rounded="xl" flat :to="`/clients/details/${item._id}`"
        class="newcli-item">
        <v-avatar size="40">
          <img v-if="item.avatar" :src="`http://api.spamadmin.cloud/files/${item?.avatar}`"
            class="object-fit-cover w-100 h-100" width="40" height="40" :alt="item.fullName" />
          <img v-else src="/images/user-placeholder.webp" class="object-fit-cover w-100 h-100" width="40" height="40"
            :alt="item.fullName" />
        </v-avatar>
        <div class="newcli-item-cntnt-holder-1">
          <p class="text-3 newcli-item-title-1">{{ item.fullName }}</p>
          <p class="newcli-item-title-2">
            {{ $timeAgo.format(new Date(item.createdAt)) }}
          </p>
        </div>
        <div class="newcli-item-cntnt-holder-2 text-end">
          <p class="text-3 text-end">
            <i class="fas fa-chevron-right"></i>
          </p>
        </div>
      </v-card>
    </div>
  </v-card>
</template>

<script>
export default {
  props: {
    defaultQuery: {
      type: String,
      default: "",
    },
    originalStart: {
      type: String,
      default: "",
    },
    originalEnd: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      items: [],
      allItems: [],
    };
  },
  mounted() {
    this.getData();
  },
  watch: {
    defaultQuery(newVal) {
      this.getData();
    },
  },
  methods: {
    async getData() {
      this.items = [];
      this.loading = true;
      try {
        const { data } = await this.$axios({
          url: `/api/v1/customer?page=1&limit=5&role=CLIENT&deleted=false&sort=-createdAt${this.defaultQuery}`,
          method: "get",
        });
        this.loading = false;
        if (data.status) {
          this.items = data.data;
          this.allItems = data.data;
          const originalStart = new Date(this.originalStart);
          const originalEnd = new Date(this.originalEnd);
          this.items = this.items.filter((item) => {
            const createdAt = new Date(item.createdAt);
            return createdAt >= originalStart && createdAt <= originalEnd;
          });

        } else if (data.message) this.$root.Notification.error(response.data.message);
      } catch (e) {
        this.loading = false;
        if (e?.response?.data?.message)
          this.$root.Notification.error(e.response.data.message);
      }
    },
  },
};
</script>
