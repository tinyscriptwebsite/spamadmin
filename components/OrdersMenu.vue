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
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10.945 1.28125H13.055C14.422 1.28125 15.525 1.28125 16.392 1.39825C17.292 1.51825 18.05 1.77825 18.652 2.37925C18.95 2.67825 19.164 3.01525 19.319 3.38925C20.251 3.50525 21.034 3.76125 21.652 4.37925C22.254 4.98125 22.512 5.73925 22.634 6.63925C22.75 7.50625 22.75 8.60925 22.75 9.97625V14.0863C22.75 15.4532 22.75 16.5563 22.634 17.4233C22.512 18.3232 22.254 19.0813 21.652 19.6833C21.034 20.3013 20.252 20.5572 19.319 20.6742C19.164 21.0472 18.95 21.3843 18.652 21.6833C18.05 22.2852 17.292 22.5433 16.392 22.6653C15.525 22.7812 14.422 22.7812 13.055 22.7812H10.945C9.578 22.7812 8.475 22.7812 7.608 22.6653C6.708 22.5433 5.95 22.2852 5.348 21.6833C5.06066 21.3947 4.83389 21.0517 4.681 20.6742C3.749 20.5572 2.966 20.3013 2.348 19.6833C1.746 19.0813 1.488 18.3232 1.367 17.4233C1.25 16.5563 1.25 15.4532 1.25 14.0863V9.97625C1.25 8.60925 1.25 7.50625 1.367 6.63925C1.487 5.73925 1.747 4.98125 2.348 4.37925C2.966 3.76125 3.748 3.50525 4.681 3.38925C4.83411 3.01166 5.06085 2.66832 5.348 2.37925C5.95 1.77725 6.708 1.51925 7.608 1.39825C8.475 1.28125 9.578 1.28125 10.945 1.28125ZM4.328 4.97125C3.891 5.07725 3.618 5.23125 3.409 5.44125C3.132 5.71725 2.952 6.10525 2.853 6.83925C2.752 7.59525 2.75 8.59625 2.75 10.0312V14.0312C2.75 15.4662 2.752 16.4682 2.853 17.2232C2.952 17.9572 3.133 18.3452 3.409 18.6222C3.618 18.8312 3.891 18.9852 4.329 19.0912C4.25 18.2792 4.25 17.2852 4.25 16.0863V7.97625C4.25 6.77825 4.25 5.78325 4.328 4.97125ZM19.672 19.0912C20.109 18.9852 20.382 18.8312 20.591 18.6222C20.868 18.3452 21.048 17.9573 21.147 17.2222C21.248 16.4683 21.25 15.4673 21.25 14.0323V10.0323C21.25 8.59625 21.248 7.59525 21.147 6.83925C21.048 6.10525 20.867 5.71725 20.591 5.44025C20.382 5.23125 20.109 5.07725 19.671 4.97125C19.75 5.78325 19.75 6.77825 19.75 7.97625V16.0863C19.75 17.2843 19.75 18.2792 19.672 19.0912ZM7.808 2.88425C7.074 2.98325 6.686 3.16425 6.409 3.44025C6.132 3.71725 5.952 4.10525 5.853 4.84025C5.752 5.59325 5.75 6.59525 5.75 8.03125V16.0312C5.75 17.4662 5.752 18.4672 5.853 19.2232C5.952 19.9572 6.133 20.3452 6.409 20.6222C6.686 20.8993 7.074 21.0792 7.809 21.1782C8.563 21.2792 9.565 21.2812 11 21.2812H13C14.435 21.2812 15.437 21.2792 16.192 21.1782C16.926 21.0792 17.314 20.8982 17.591 20.6222C17.868 20.3452 18.048 19.9573 18.147 19.2222C18.248 18.4673 18.25 17.4662 18.25 16.0312V8.03125C18.25 6.59625 18.248 5.59425 18.147 4.83925C18.048 4.10525 17.867 3.71725 17.591 3.44025C17.314 3.16325 16.926 2.98325 16.191 2.88425C15.437 2.78325 14.435 2.78125 13 2.78125H11C9.565 2.78125 8.563 2.78325 7.808 2.88425ZM8.25 9.03125C8.25 8.83234 8.32902 8.64157 8.46967 8.50092C8.61032 8.36027 8.80109 8.28125 9 8.28125H15C15.1989 8.28125 15.3897 8.36027 15.5303 8.50092C15.671 8.64157 15.75 8.83234 15.75 9.03125C15.75 9.23016 15.671 9.42093 15.5303 9.56158C15.3897 9.70223 15.1989 9.78125 15 9.78125H9C8.80109 9.78125 8.61032 9.70223 8.46967 9.56158C8.32902 9.42093 8.25 9.23016 8.25 9.03125ZM8.25 13.0312C8.25 12.8323 8.32902 12.6416 8.46967 12.5009C8.61032 12.3603 8.80109 12.2812 9 12.2812H15C15.1989 12.2812 15.3897 12.3603 15.5303 12.5009C15.671 12.6416 15.75 12.8323 15.75 13.0312C15.75 13.2302 15.671 13.4209 15.5303 13.5616C15.3897 13.7022 15.1989 13.7812 15 13.7812H9C8.80109 13.7812 8.61032 13.7022 8.46967 13.5616C8.32902 13.4209 8.25 13.2302 8.25 13.0312ZM8.25 17.0312C8.25 16.8323 8.32902 16.6416 8.46967 16.5009C8.61032 16.3603 8.80109 16.2812 9 16.2812H12C12.1989 16.2812 12.3897 16.3603 12.5303 16.5009C12.671 16.6416 12.75 16.8323 12.75 17.0312C12.75 17.2302 12.671 17.4209 12.5303 17.5616C12.3897 17.7022 12.1989 17.7812 12 17.7812H9C8.80109 17.7812 8.61032 17.7022 8.46967 17.5616C8.32902 17.4209 8.25 17.2302 8.25 17.0312Z"
            fill="#3F4753"
          />
        </svg>
      </div>
      <div class="sidebar-link-text-holder">
        <p class="sidebar-link-text">Orders</p>
      </div>
    </a>
    <div
      :class="{
        'sidebar-link-item-submenu-holder': true,
        'd-block': paths.includes($route.path) || active,
      }"
    >
      <nuxt-link
        to="/orders/all-orders"
        :class="{ active: $route.path === '/orders/all-orders' }"
        class="sidebar-sublink"
        >All Orders</nuxt-link
      >
      <nuxt-link
        to="/orders/pending-orders"
        :class="{ active: $route.path === '/orders/pending-orders' }"
        class="sidebar-sublink"
        >Pending</nuxt-link
      >
      <nuxt-link
        to="/orders/in-progress-orders"
        :class="{ active: $route.path === '/orders/in-progress-orders' }"
        class="sidebar-sublink"
        >In-progress</nuxt-link
      >
      <nuxt-link
        to="/orders/delivered-orders"
        :class="{ active: $route.path === '/orders/delivered-orders' }"
        class="sidebar-sublink"
        >Delivered</nuxt-link
      >
      <nuxt-link
        to="/orders/cancelled-orders"
        :class="{ active: $route.path === '/orders/cancelled-orders' }"
        class="sidebar-sublink"
        >Cancelled</nuxt-link
      >
      <nuxt-link
        to="/orders/rescheduling-requests"
        :class="{ active: $route.path === '/orders/rescheduling-requests' }"
        class="sidebar-sublink"
        >Reschedule</nuxt-link
      >
      <nuxt-link
        to="/orders/collection"
        :class="{ active: $route.path === '/orders/collection' }"
        class="sidebar-sublink"
        >Collection</nuxt-link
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
        "/orders/cancelled-orders",
        "/orders/delivered-orders",
        "/orders/all-orders",
        "/orders/pending-orders",
        "/orders/in-progress-orders",
        "/orders/rescheduling-requests",
        "/orders/collection",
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
