<template>
  <div class="header-right-side">
    <enable-push-notification />
    <div class="header-noti-link-item">
      <a href="javascript:" class="header-link-1">
        <img
          src="/images/bell-icon-1.webp"
          width="20"
          height="21"
          alt="🔔"
          class="d-block mw-100 h-auto"
        />
        <span class="header-noti-counter">99</span>
      </a>
    </div>

    <div class="header-user-item dropdown">
      <a
        href="javascript:"
        class="header-user-dropdown dropdown-toggle"
        title="Username"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <div class="header-user-dp-holder">
          <img
            src="/images/dp-1.webp"
            width="34"
            height="34"
            class="object-fit-cover w-100 h-100"
            alt="username"
          />
        </div>
        <div class="header-user-info-holder">
          <p class="header-username">User Name</p>
          <p class="header-userrole">Admin</p>
        </div>
        <div class="header-user-arrow-holder">
          <i class="fas fa-chevron-down"></i>
        </div>
      </a>
      <ul class="dropdown-menu">
        <li><a class="dropdown-item" href="/profile">My Profile</a></li>
        <li><a class="dropdown-item" @click="logout">Log Out</a></li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    async logout() {
      await this.$auth.logout();
      this.$router.push("/");
      this.$root.Notification.success("LogOut successfully");
    },
  },
};
</script>

<style></style>
