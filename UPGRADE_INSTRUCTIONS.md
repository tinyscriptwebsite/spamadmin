# Upgrade Instructions: Vue 2/Nuxt 2 → Vue 3/Nuxt 3

## Quick Start

1. **Backup your project**
   ```bash
   git commit -am "Backup before Vue 3/Nuxt 3 upgrade"
   ```

2. **Remove old dependencies**
   ```bash
   rm -rf node_modules package-lock.json yarn.lock pnpm-lock.yaml
   ```

3. **Install new dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## What Has Changed

### ✅ Completed Migrations

1. **Package.json** - Updated to Vue 3/Nuxt 3 compatible versions
2. **Nuxt Config** - Migrated to Nuxt 3 format
3. **Plugins** - Converted to Nuxt 3 plugin format
4. **Stores** - Migrated from Vuex to Pinia
5. **Middleware** - Created authentication middleware
6. **Axios Plugin** - Custom axios plugin with auth interceptors

### ⚠️ Manual Updates Required

You'll need to update components that use:

1. **Vuex Store** (`this.$store`) → Use Pinia stores
2. **Auth Module** (`this.$auth`) → Use `useAuthStore()`
3. **Axios** (`this.$axios`) → Use `useNuxtApp().$axios` or `this.$axios` (still works)
4. **Filters** → Replace with methods/computed properties
5. **Vuetify Components** → Update to Vuetify 3 API

## Component Update Examples

### Example 1: Using Pinia Store

**Before:**
```vue
<script>
export default {
  computed: {
    user() {
      return this.$store.state.auth.user
    }
  },
  methods: {
    async login() {
      await this.$store.dispatch('auth/login', credentials)
    }
  }
}
</script>
```

**After:**
```vue
<script setup>
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.user)

async function login() {
  await authStore.login(credentials)
}
</script>
```

### Example 2: Authentication

**Before:**
```vue
<script>
export default {
  methods: {
    async login() {
      await this.$auth.loginWith('local', {
        data: { userName: this.userName, password: this.password }
      })
    }
  }
}
</script>
```

**After:**
```vue
<script setup>
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()
const userName = ref('')
const password = ref('')

async function login() {
  const result = await authStore.login({
    userName: userName.value,
    password: password.value
  })
  if (result.success) {
    await navigateTo('/dashboard')
  }
}
</script>
```

### Example 3: Filters

**Before:**
```vue
<template>
  <div>{{ price | currency }}</div>
</template>

<script>
export default {
  filters: {
    currency(value) {
      return `$${value.toFixed(2)}`
    }
  }
}
</script>
```

**After:**
```vue
<template>
  <div>{{ formatCurrency(price) }}</div>
</template>

<script setup>
function formatCurrency(value) {
  return `$${value.toFixed(2)}`
}
</script>
```

## Testing Checklist

After installation, test these areas:

- [ ] Login/Logout functionality
- [ ] API calls with authentication
- [ ] Socket.IO connections
- [ ] Vuetify components rendering
- [ ] Form submissions
- [ ] Navigation between pages
- [ ] State management (Pinia stores)
- [ ] Build process (`npm run build`)

## Common Issues & Solutions

### Issue: "Cannot find module 'vue'"
**Solution:** Make sure you've run `npm install` after updating package.json

### Issue: "defineNuxtConfig is not defined"
**Solution:** This is auto-imported in Nuxt 3. If error persists, restart dev server.

### Issue: Components not rendering
**Solution:** Check browser console for errors. Common issues:
- Vuetify 3 API changes
- Missing component imports
- Store access patterns

### Issue: Authentication not working
**Solution:** 
- Check that auth store is initialized
- Verify axios plugin is loading
- Check browser console for errors

## Next Steps

1. **Update Components Gradually**
   - Start with most-used components
   - Test after each update
   - Use git commits to track progress

2. **Update Vuetify Components**
   - Check [Vuetify 3 Migration Guide](https://vuetifyjs.com/en/getting-started/upgrade-guide/)
   - Update component props and classes

3. **Test Thoroughly**
   - Test all user flows
   - Check mobile responsiveness
   - Verify API integrations

4. **Performance Optimization**
   - Take advantage of Nuxt 3's performance improvements
   - Use new composables and features

## Getting Help

- Check `MIGRATION_GUIDE.md` for detailed migration information
- Review [Nuxt 3 Docs](https://nuxt.com/docs)
- Check [Vue 3 Migration Guide](https://v3-migration.vuejs.org/)
- Review [Vuetify 3 Migration Guide](https://vuetifyjs.com/en/getting-started/upgrade-guide/)

## Rollback Plan

If you need to rollback:

```bash
git checkout <previous-commit>
rm -rf node_modules
npm install
```

Make sure to backup your work before attempting the upgrade!

