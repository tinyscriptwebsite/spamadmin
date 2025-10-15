<!-- <template>
  <div :class="{
    'sidebar-link-item has-submenu my-1': true,
    active: active,
  }">
    <a class="sidebar-link" @click="toggleMenu">
      <div class="sidebar-link-icon-holder">
        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 3.03174C9.10875 3.03174 6.75 5.39049 6.75 8.28174C6.75 10.066 7.6575 11.6447 9.02325 12.5942C5.9445 13.7957 3.75 16.7957 3.75 20.2817H5.25C5.25 16.9832 7.64325 14.2262 10.7812 13.6487L11.25 15.0317H12.75L13.2188 13.6487C16.3568 14.2262 18.75 16.9832 18.75 20.2817H20.25C20.25 16.7957 18.0555 13.7957 14.9767 12.5942C16.3418 11.6447 17.25 10.066 17.25 8.28174C17.25 5.39049 14.8912 3.03174 12 3.03174ZM12 4.53174C14.0798 4.53174 15.75 6.20199 15.75 8.28174C15.75 10.3615 14.0798 12.0317 12 12.0317C9.92025 12.0317 8.25 10.3615 8.25 8.28174C8.25 6.20199 9.92025 4.53174 12 4.53174ZM11.25 15.7817L10.5 20.2817H13.5L12.75 15.7817H11.25Z"
            fill="#3F4753" />
        </svg>
      </div>
      <div class="sidebar-link-text-holder">
        <p class="sidebar-link-text">Clients</p>
      </div>
    </a>
    <div :class="{
      'sidebar-link-item-submenu-holder': true,
      'd-block': paths.includes($route.path) || active,
    }">
      <nuxt-link to="/clients/all-clients" :class="{ active: $route.path === '/clients/all-clients' }"
        class="sidebar-sublink white--text">Clients</nuxt-link>
      <nuxt-link to="/clients/add-client" :class="{ active: $route.path === '/clients/add-client' }"
        class="sidebar-sublink white--text">New Clients</nuxt-link>
    </div>
  </div>
</template> -->

<!-- <script>
export default {
  data() {
    return {
      active: false,
      paths: ["/clients/all-clients", "/clients/add-client"],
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
</script> -->
