<template>
  <div
    :class="{
      'sidebar-link-item has-submenu my-1': true,
      active: active,
    }"
  >
    <a class="sidebar-link" @click="toggleMenu">
      <div class="sidebar-link-icon-holder" style="display: block">
        <svg
          width="24"
          height="25"
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 15.0312H8M18 15.0312V18.0312C18 19.9173 18 20.8592 17.531 21.4452C17.084 22.0052 16.376 22.0302 15 22.0312M18.008 6.03125H17.998M8 22.0312H6C4.114 22.0312 3.172 22.0312 2.586 21.4452C2 20.8592 2 19.9173 2 18.0312V16.0312C2 14.1452 2 13.2033 2.586 12.6173C3.172 12.0313 4.114 12.0312 6 12.0312H8C9.886 12.0312 10.828 12.0313 11.414 12.6173C12 13.2033 12 14.1452 12 16.0312V18.0312C12 19.9173 12 20.8592 11.414 21.4452C10.828 22.0312 9.886 22.0312 8 22.0312ZM18 2.03125C15.79 2.03125 14 3.84025 14 6.07125C14 7.34725 14.5 8.33925 15.5 9.22525C16.205 9.85025 17.059 10.8882 17.571 11.7282C17.817 12.1322 18.165 12.1322 18.429 11.7282C18.967 10.9042 19.795 9.85025 20.5 9.22625C21.5 8.33925 22 7.34725 22 6.07125C22 3.84125 20.21 2.03125 18 2.03125Z"
            stroke="#3F4753"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <div class="sidebar-link-text-holder">
        <p class="sidebar-link-text">Deliveries</p>
      </div>
    </a>

    <div
      :class="{
        'sidebar-link-item-submenu-holder': true,
        'd-block': paths.includes($route.path) || active,
      }"
    >
      <nuxt-link
        to="/deliveries/all-deliveries"
        :class="{ active: $route.path === '/deliveries/all-deliveries' }"
        class="sidebar-sublink white--text"
        >All Deliveries</nuxt-link
      >
      <!-- <nuxt-link
            to="/deliveries/pending-deliveries"
            class="sidebar-sublink white--text"
            >Pending Deliveries</nuxt-link
          >
          <nuxt-link
            to="/deliveries/delivery-in-progress"
            class="sidebar-sublink white--text"
            >Delivery in-progress</nuxt-link
          >
          <nuxt-link to="/deliveries/delivered" class="sidebar-sublink white--text"
            >Delivered</nuxt-link
          >
          <nuxt-link to="/deliveries/cancelled" class="sidebar-sublink white--text"
            >Cancelled</nuxt-link
          >
          <nuxt-link to="/deliveries/online-drivers" class="sidebar-sublink white--text"
            >Online Drivers</nuxt-link
          >
          <nuxt-link to="/deliveries/offline-drivers" class="sidebar-sublink white--text"
            >Offline Drivers</nuxt-link
          > -->
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      active: false,
      paths: ["/deliveries/all-deliveries"],
    };
  },
  mounted() {
    if (this.paths.includes(this.$route.path)) this.active = true;
  },
  watch: {
    $route(to, from) {
      this.active = this.paths.includes(to.path);
    },
  },
  methods: {
    toggleMenu() {
      if (!this.paths.includes(this.$route.path)) this.active = !this.active;
    },
  },
};
</script>
