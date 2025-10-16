<template>
  <div
    :class="{
      'sidebar-link-item has-submenu my-1': true,
      active: active,
    }"
  >
    <a class="sidebar-link" @click="toggleMenu">
      <div class="sidebar-link-icon-holder">
        <svg
          width="24"
          height="25"
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 7.53125L17 9.53125M17 9.53125L16.5 9.78125L12 12.0312M17 9.53125V13.0312M17 9.53125L7.5 4.53125M12 12.0312L3 7.53125M12 12.0312V21.5312M15.578 3.41325L17.578 4.46325C19.729 5.59225 20.805 6.15625 21.403 7.17125C22 8.18525 22 9.44825 22 11.9733V12.0903C22 14.6142 22 15.8773 21.403 16.8913C20.805 17.9063 19.729 18.4713 17.578 19.6003L15.578 20.6493C13.822 21.5703 12.944 22.0312 12 22.0312C11.056 22.0312 10.178 21.5713 8.422 20.6493L6.422 19.5993C4.271 18.4703 3.195 17.9063 2.597 16.8913C2 15.8773 2 14.6143 2 12.0913V11.9742C2 9.44925 2 8.18625 2.597 7.17225C3.195 6.15725 4.271 5.59225 6.422 4.46425L8.422 3.41425C10.178 2.49225 11.056 2.03125 12 2.03125C12.944 2.03125 13.822 2.49125 15.578 3.41325Z"
            stroke="#3F4753"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </div>
      <div class="sidebar-link-text-holder">
        <p class="sidebar-link-text">Inventory</p>
      </div>
    </a>
    <div
      :class="{
        'sidebar-link-item-submenu-holder': true,
        'd-block': paths.includes($route.path) || active,
      }"
    >
      <nuxt-link
        to="/inventories/product-summary"
        :class="{ active: $route.path === '/inventories/product-summary' }"
        class="sidebar-sublink"
        >Summary</nuxt-link
      >
      <nuxt-link
        to="/inventories/in-stock-products"
        :class="{
          active: $route.path === '/inventories/in-stock-products',
        }"
        class="sidebar-sublink"
        >In-Stock</nuxt-link
      >
      <nuxt-link
        to="/inventories/low-stock-products"
        :class="{ active: $route.path === '/inventories/low-stock-products' }"
        class="sidebar-sublink"
        >Low-Stock</nuxt-link
      >
      <nuxt-link
        to="/inventories/out-stock-products"
        :class="{ active: $route.path === '/inventories/out-stock-products' }"
        class="sidebar-sublink"
        >Out-of-Stock</nuxt-link
      >
      <nuxt-link
        to="/inventories/inventory"
        :class="{ active: $route.path === '/inventories/inventory' }"
        class="sidebar-sublink"
        >History</nuxt-link
      >
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      active: false,
      paths: [
        "/inventories/product-summary",
        "/inventories/in-stock-products",
        "/inventories/low-stock-products",
        "/inventories/out-stock-products",
        "/inventories/inventory",
      ],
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
