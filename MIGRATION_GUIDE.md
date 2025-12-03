# Migration Guide: Vue 2/Nuxt 2 to Vue 3/Nuxt 3

This document outlines the major changes made during the upgrade from Vue 2/Nuxt 2 to Vue 3/Nuxt 3.

## Overview

- **Vue**: 2.7.10 → 3.5.10
- **Nuxt**: 2.15.8 → 3.13.0
- **Vuetify**: 2.6.10 → 3.7.0
- **State Management**: Vuex → Pinia
- **Build Tool**: Webpack → Vite (Nuxt 3 default)

## Major Changes

### 1. Package Updates

#### Core Framework
- `vue`: `^2.7.10` → `^3.5.10`
- `nuxt`: `^2.15.8` → `^3.13.0`
- `vuetify`: `^2.6.10` → `^3.7.0`
- `ant-design-vue`: `^1.7.8` → `^4.2.3`

#### State Management
- **Removed**: Vuex (built-in with Nuxt 2)
- **Added**: Pinia (`@pinia/nuxt`, `pinia`)

#### Removed Packages
- `vue-template-compiler` (not needed in Vue 3)
- `vue-server-renderer` (handled by Nuxt 3)
- `@nuxtjs/auth-next` (replaced with custom auth)
- `@nuxtjs/axios` (replaced with custom axios plugin)
- `nuxt-socket-io` (replaced with custom socket plugin)
- `vue-apexcharts` → `vue3-apexcharts`
- `vuedraggable`: `^2.24.3` → `^4.1.0`
- `vee-validate`: `^2.2.15` → `^4.12.4`

### 2. Configuration Changes

#### nuxt.config.js

**Before (Nuxt 2):**
```js
export default {
  ssr: false,
  target: "static",
  // ...
}
```

**After (Nuxt 3):**
```js
export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: "2024-01-01",
  // ...
})
```

**Key Changes:**
- Uses `defineNuxtConfig()` helper
- `head` moved to `app.head`
- `publicRuntimeConfig` → `runtimeConfig.public`
- `buildModules` → `modules` (no distinction in Nuxt 3)
- Router middleware configured differently

### 3. Store Migration (Vuex → Pinia)

**Before (Vuex):**
```js
// store/auth/index.js
export const state = () => ({
  user: null,
  loggedIn: false,
})

export const mutations = {
  setUser(state, user) {
    state.user = user;
  },
}

export const actions = {
  async login({ commit }, credentials) {
    // ...
  },
}
```

**After (Pinia):**
```js
// stores/auth.js
import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    loggedIn: false,
  }),

  actions: {
    async login(credentials) {
      // Use `this` instead of context
      // ...
    },
  },
})
```

**Usage in Components:**
```js
// Before
this.$store.dispatch('auth/login', credentials)

// After
const authStore = useAuthStore()
await authStore.login(credentials)
```

### 4. Plugin Changes

**Before (Nuxt 2):**
```js
export default ({ app }, inject) => {
  inject('myPlugin', myPlugin)
}
```

**After (Nuxt 3):**
```js
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.provide('myPlugin', myPlugin)
  nuxtApp.vueApp.config.globalProperties.$myPlugin = myPlugin
})
```

**Client-only plugins:**
- Rename to `.client.js` (e.g., `main.client.js`)

### 5. Authentication Changes

**Removed:** `@nuxtjs/auth-next`

**New Implementation:**
- Custom auth store (`stores/auth.js`)
- Custom middleware (`middleware/auth.js`)
- Custom axios plugin with token refresh

**Usage:**
```js
// Before
this.$auth.loginWith('local', { data: credentials })

// After
const authStore = useAuthStore()
await authStore.login(credentials)
```

### 6. Axios Changes

**Removed:** `@nuxtjs/axios`

**New Implementation:**
- Custom axios plugin (`plugins/axios.client.js`)
- Available via `useNuxtApp().$axios` or `this.$axios`

### 7. Component Changes

#### v-model Changes
Vue 3 uses different v-model syntax for components:

**Before:**
```vue
<MyComponent v-model="value" />
```

**After (if custom component):**
```vue
<MyComponent v-model:modelValue="value" />
```

#### Filters Removed
Vue 3 removed filters. Use computed properties or methods instead:

**Before:**
```vue
{{ price | currency }}
```

**After:**
```vue
{{ formatCurrency(price) }}
```

#### Event Handling
**Before:**
```vue
<button @click="$emit('update', value)">Click</button>
```

**After:**
```vue
<button @click="$emit('update', value)">Click</button>
<!-- Same, but ensure parent uses @update instead of @update:value -->
```

### 8. Router Changes

**Middleware:**
- Middleware files in `middleware/` directory
- Use `defineNuxtRouteMiddleware()`

**Before:**
```js
// nuxt.config.js
router: {
  middleware: ["auth"],
}
```

**After:**
```js
// middleware/auth.js
export default defineNuxtRouteMiddleware((to, from) => {
  const authStore = useAuthStore()
  if (!authStore.isAuthenticated) {
    return navigateTo("/")
  }
})
```

**Navigation:**
- `this.$router.push()` → `navigateTo()`
- `this.$router.replace()` → `navigateTo(..., { replace: true })`

### 9. Composables

Nuxt 3 provides auto-imported composables:

- `useNuxtApp()` - Access app instance
- `useRouter()` - Router instance
- `useRoute()` - Current route
- `useCookie()` - Cookie management
- `useRuntimeConfig()` - Runtime config
- `navigateTo()` - Navigation helper

### 10. Vuetify 3 Changes

**Breaking Changes:**
- Component API changes (check Vuetify 3 migration guide)
- Theme configuration changes
- Some components renamed or restructured

**Key Changes:**
- `v-btn` `depressed` prop → `variant="flat"`
- Some color classes changed
- Grid system updates

### 11. File Structure Changes

**New Directories:**
- `stores/` - Pinia stores (replaces `store/`)
- `composables/` - Reusable composables

**Removed:**
- `store/` directory (migrated to `stores/`)

### 12. Breaking Changes to Address

#### Components Using Vuex
Update all components using `this.$store` to use Pinia stores:

```js
// Before
computed: {
  user() {
    return this.$store.state.auth.user
  }
}

// After
import { useAuthStore } from '~/stores/auth'
const authStore = useAuthStore()
const user = computed(() => authStore.user)
```

#### Components Using $auth
Update authentication calls:

```js
// Before
this.$auth.loginWith('local', { data: credentials })

// After
const authStore = useAuthStore()
await authStore.login(credentials)
```

#### Components Using Filters
Replace all filters with methods or computed properties.

#### Socket.IO Usage
Socket is now available via:
- `useNuxtApp().$socket`
- `this.$socket` (in Options API)

### 13. Testing Checklist

- [ ] All pages load correctly
- [ ] Authentication flow works
- [ ] API calls include auth tokens
- [ ] Socket connections work
- [ ] Vuetify components render correctly
- [ ] Forms submit correctly
- [ ] Navigation works
- [ ] State management works
- [ ] No console errors
- [ ] Build completes successfully

### 14. Next Steps

1. **Update Components:**
   - Replace `this.$store` with Pinia stores
   - Replace `this.$auth` with auth store
   - Update v-model usage if needed
   - Replace filters with methods

2. **Test Thoroughly:**
   - Test all user flows
   - Check API integrations
   - Verify authentication
   - Test socket connections

3. **Update Dependencies:**
   - Review and update any remaining Vue 2 packages
   - Check for Vue 3 compatible alternatives

4. **Performance:**
   - Nuxt 3 uses Vite by default (faster builds)
   - Take advantage of new performance features

### 15. Resources

- [Nuxt 3 Migration Guide](https://nuxt.com/docs/getting-started/upgrade)
- [Vue 3 Migration Guide](https://v3-migration.vuejs.org/)
- [Vuetify 3 Migration Guide](https://vuetifyjs.com/en/getting-started/upgrade-guide/)
- [Pinia Documentation](https://pinia.vuejs.org/)

## Notes

- Some components may need manual updates
- Test each feature after migration
- Keep old `store/` directory as backup until migration is complete
- Update CI/CD pipelines if needed

