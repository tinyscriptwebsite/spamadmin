<template>
  <div class="header-right-side">
    <enable-push-notification />
    <div class="header-noti-link-item">
      <header-notifications />
    </div>

    <div class="header-user-item dropdown">
      <v-menu rounded="xl" offset-y>
        <template v-slot:activator="{ attrs, on }">
          <a
            class="header-user-dropdown dropdown-toggle"
            title="Username"
            data-bs-toggle="dropdown"
            v-bind="attrs"
            v-on="on"
            aria-expanded="false"
          >
            <!-- <div class="header-user-dp-holder">
              <img
                src="/images/dp-1.webp"
                width="34"
                height="34"
                class="object-fit-cover w-100 h-100"
                alt="username"
              />
            </div> -->
            <div class="header-user-info-holder">
              <p class="header-username">{{ $auth.user.data.fullName }}</p>
              <p class="header-userrole">{{ $auth.user.data.role }}</p>
            </div>
            <div class="header-user-arrow-holder">
              <i class="fas fa-chevron-down"></i>
            </div>
          </a>
        </template>

        <v-list>
          <v-list-item to="/profile" link>
            <v-list-item-title>Profile</v-list-item-title>
          </v-list-item>
          <v-list-item @click="logout" link>
            <v-list-item-title>Log Out</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    getInterval() {
      return this.$store.state.pool.interval;
    },
  },
  methods: {
    async logout() {
      let interval = this.getInterval ? true : false;
      // console.log(interval);
      if (interval) {
        console.log("interval has been cleared.");
        clearInterval(this.getInterval);
        this.$store.commit("pool/interval", undefined);
      }
      await this.$auth.logout();
      this.$router.push("/");
      this.$root.Notification.success("LogOut successfully");
    },
  },
};
</script>
